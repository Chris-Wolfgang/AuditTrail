#if NET8_0_OR_GREATER
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.EntityFrameworkCore.Storage;

namespace Wolfgang.AuditTrail.Schema;

/// <summary>
/// The provider SQL that applies <see cref="AuditMigrationsOptions.Compression"/> (#568).
/// EF Core's model differ has no notion of table compression, so the migrator runs these
/// statements after the schema commands.
/// </summary>
internal static class AuditTableCompressor
{
    /// <summary>
    /// The statements that compress the audit tables not yet compressed as asked. Empty when
    /// no compression is asked for or the provider has none.
    /// </summary>
    public static async Task<IReadOnlyList<string>> GenerateAsync
    (
        AuditMigrationsDbContext context,
        CancellationToken cancellationToken
    )
    {
        var compression = context.MigrationsOptions.Compression;
        if (compression == AuditTableCompression.None)
        {
            return Array.Empty<string>();
        }

        var names = AuditSchemaUpgradeContext.FromModel(context.GetService<IDesignTimeModel>().Model);
        var tables = new[] { names.HeaderTable, names.DetailTable };
        var sql = context.GetService<ISqlGenerationHelper>();
        var provider = context.Database.ProviderName ?? string.Empty;

        if (string.Equals(provider, AuditMigrationsOptions.SqlServerProviderName, StringComparison.Ordinal))
        {
            return tables
                .Select(table => SqlServerStatement(sql.DelimitIdentifier(table, names.Schema), compression))
                .ToList();
        }

        if (provider.Contains("MySql", StringComparison.OrdinalIgnoreCase))
        {
            var statements = new List<string>();
            foreach (var table in tables)
            {
                if (!await IsMySqlCompressedAsync(context, names.Schema, table, cancellationToken).ConfigureAwait(false))
                {
                    statements.Add($"ALTER TABLE {sql.DelimitIdentifier(table, names.Schema)} ROW_FORMAT=COMPRESSED;");
                }
            }

            return statements;
        }

        return Array.Empty<string>();
    }



    /// <summary>
    /// Runs each statement on its own, outside any transaction: a rebuild is long, and MySQL
    /// commits its ALTER TABLE anyway. Each statement is safe to run again, so the execution
    /// strategy may retry it.
    /// </summary>
    public static async Task ApplyAsync
    (
        AuditMigrationsDbContext context,
        IReadOnlyList<string> statements,
        CancellationToken cancellationToken
    )
    {
        var strategy = context.Database.CreateExecutionStrategy();
        foreach (var statement in statements)
        {
            await strategy
                .ExecuteAsync
                (
                    (Context: context, Statement: statement),
                    static async (_, state, ct) =>
                    {
#pragma warning disable EF1002 // Built from delimited model identifiers and fixed keywords; not user input.
                        return await state.Context.Database
                            .ExecuteSqlRawAsync(RawSqlText.EscapeBraces(state.Statement), ct)
                            .ConfigureAwait(false);
#pragma warning restore EF1002
                    },
                    verifySucceeded: null,
                    cancellationToken: cancellationToken
                )
                .ConfigureAwait(false);
        }
    }



    // Self-checking, so the same text is safe in a dry-run script and on a second run: it
    // rebuilds only when some partition of the table is not compressed as asked, and ONLINE
    // only on the editions that support it (3 Enterprise/Developer, 5 Azure SQL Database,
    // 8 Azure SQL Managed Instance). EXEC defers compiling the rebuild until the table exists,
    // which in an install script is earlier in the same batch.
    private static string SqlServerStatement(string delimitedTable, AuditTableCompression compression)
    {
        var mode = compression == AuditTableCompression.Page ? "PAGE" : "ROW";
        var quotedName = delimitedTable.Replace("'", "''", StringComparison.Ordinal);
        var rebuild = $"ALTER INDEX ALL ON {quotedName} REBUILD WITH (DATA_COMPRESSION = {mode}";

        return
            $"IF EXISTS (SELECT 1 FROM sys.partitions WHERE object_id = OBJECT_ID(N'{quotedName}') AND data_compression_desc <> N'{mode}')\n" +
            "BEGIN\n" +
            "    IF CAST(SERVERPROPERTY('EngineEdition') AS int) IN (3, 5, 8)\n" +
            $"        EXEC(N'{rebuild}, ONLINE = ON)');\n" +
            "    ELSE\n" +
            $"        EXEC(N'{rebuild})');\n" +
            "END;";
    }



    private static async Task<bool> IsMySqlCompressedAsync
    (
        AuditMigrationsDbContext context,
        string? schema,
        string table,
        CancellationToken cancellationToken
    )
    {
        // A MySQL schema is a database; no schema means the connection's own database.
        var formats = schema is null
            ? context.Database.SqlQuery<string>($"SELECT ROW_FORMAT AS Value FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = {table}")
            : context.Database.SqlQuery<string>($"SELECT ROW_FORMAT AS Value FROM information_schema.TABLES WHERE TABLE_SCHEMA = {schema} AND TABLE_NAME = {table}");

        var format = await formats.FirstOrDefaultAsync(cancellationToken).ConfigureAwait(false);
        return string.Equals(format, "Compressed", StringComparison.OrdinalIgnoreCase);
    }
}
#endif
