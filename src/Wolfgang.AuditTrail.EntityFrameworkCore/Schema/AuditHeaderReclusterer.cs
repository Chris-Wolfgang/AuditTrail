#if NET8_0_OR_GREATER
using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;

namespace Wolfgang.AuditTrail.Schema;

/// <summary>
/// The SQL that applies <see cref="AuditMigrationsOptions.ReclusterHeader"/> (#742): it moves
/// an upgraded SQL Server header table's clustered index from <c>HeaderId</c> to
/// <c>AuditSeq</c>, the layout a fresh install has.
/// </summary>
internal static class AuditHeaderReclusterer
{
    /// <summary>
    /// The statement that re-clusters the header table. Empty when it is not asked for or the
    /// provider is not SQL Server.
    /// </summary>
    public static IReadOnlyList<string> Generate(AuditMigrationsDbContext context)
    {
        if (!context.MigrationsOptions.ReclusterHeader
            || !string.Equals(context.Database.ProviderName, AuditMigrationsOptions.SqlServerProviderName, StringComparison.Ordinal))
        {
            return Array.Empty<string>();
        }

        var names = AuditSchemaUpgradeContext.FromModel(context.GetService<IDesignTimeModel>().Model);
        return new[] { SqlServerStatement(names, context.GetService<ISqlGenerationHelper>()) };
    }



    /// <summary>
    /// Self-checking, so the same text is safe in a dry-run script and on a second run: it does
    /// something only while the primary key is the clustered index and is not on AuditSeq.
    /// </summary>
    /// <remarks>
    /// <para>
    /// Everything happens in one transaction with XACT_ABORT on, so a failure or a lost
    /// connection leaves the table as it was rather than without its key or foreign key. That
    /// rules out ONLINE: the transaction holds its schema locks until it commits.
    /// </para>
    /// <para>
    /// The constraint names come from the catalog, because a table may have been created by
    /// hand, and the new indexes keep the old clustered index's compression.
    /// </para>
    /// </remarks>
    internal static string SqlServerStatement(AuditSchemaUpgradeContext names, ISqlGenerationHelper sql)
    {
        var header = Escape(sql.DelimitIdentifier(names.HeaderTable, names.Schema));
        var detail = Escape(sql.DelimitIdentifier(names.DetailTable, names.Schema));
        var index  = Escape(sql.DelimitIdentifier(AuditSchemaUpgrades.AuditSeqIndexName(names)));
        var seq    = sql.DelimitIdentifier(nameof(AuditHeader.AuditSeq));
        var id     = sql.DelimitIdentifier(nameof(AuditHeader.HeaderId));

        var script =
            "SET XACT_ABORT ON;\n" +
            $"DECLARE @header int = OBJECT_ID(N'{header}'), @detail int = OBJECT_ID(N'{detail}');\n" +
            "DECLARE @pk sysname, @fk sysname, @mode nvarchar(60), @sql nvarchar(max);\n" +
            "SELECT @pk = i.name, @mode = p.data_compression_desc\n" +
            "FROM sys.indexes AS i\n" +
            "JOIN sys.partitions AS p ON p.object_id = i.object_id AND p.index_id = i.index_id AND p.partition_number = 1\n" +
            "WHERE i.object_id = @header AND i.type = 1 AND i.is_primary_key = 1\n" +
            "  AND NOT EXISTS (SELECT 1 FROM sys.index_columns AS c WHERE c.object_id = i.object_id AND c.index_id = i.index_id\n" +
            $"                  AND c.key_ordinal > 0 AND COL_NAME(c.object_id, c.column_id) = N'{nameof(AuditHeader.AuditSeq)}');\n" +
            "IF @pk IS NOT NULL\n" +
            "BEGIN\n" +
            "    SELECT @fk = name FROM sys.foreign_keys WHERE parent_object_id = @detail AND referenced_object_id = @header;\n" +
            "    SET @sql =\n" +
            $"        CASE WHEN @fk IS NULL THEN N'' ELSE N'ALTER TABLE {detail} DROP CONSTRAINT ' + QUOTENAME(@fk) + N'; ' END\n" +
            $"        + N'ALTER TABLE {header} DROP CONSTRAINT ' + QUOTENAME(@pk) + N'; '\n" +
            $"        + N'DROP INDEX IF EXISTS {index} ON {header}; '\n" +
            $"        + N'CREATE UNIQUE CLUSTERED INDEX {index} ON {header} ({seq}) WITH (FILLFACTOR = 100, DATA_COMPRESSION = ' + @mode + N'); '\n" +
            $"        + N'ALTER TABLE {header} ADD CONSTRAINT ' + QUOTENAME(@pk) + N' PRIMARY KEY NONCLUSTERED ({id}) WITH (DATA_COMPRESSION = ' + @mode + N'); '\n" +
            "        + CASE WHEN @fk IS NULL THEN N'' ELSE\n" +
            $"            N'ALTER TABLE {detail} WITH CHECK ADD CONSTRAINT ' + QUOTENAME(@fk) + N' FOREIGN KEY ({id}) REFERENCES {header} ({id}) ON DELETE CASCADE;' END;\n" +
            "    BEGIN TRANSACTION;\n" +
            "    EXEC sys.sp_executesql @sql;\n" +
            "    COMMIT TRANSACTION;\n" +
            "END;";

        // Its own EXEC scope keeps the variables and XACT_ABORT out of the rest of a dry-run
        // script, and compiles it only once the tables exist.
        return $"EXEC(N'{Escape(script)}');";
    }



    private static string Escape(string text) => text.Replace("'", "''", StringComparison.Ordinal);
}
#endif
