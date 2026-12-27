#if NET8_0_OR_GREATER
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Migrations.Operations;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// The upgrade steps this build of the library ships.
/// </summary>
/// <remarks>
/// <para>
/// Adding a schema version is two edits: bump
/// <see cref="AuditSchemaConstants.LatestSchemaVersion"/>, and add the arm to
/// <see cref="StepFrom"/> that takes the previous version to the new one. The
/// test <c>Every_version_below_current_has_an_upgrade_step</c> fails if only the
/// first edit is made.
/// </para>
/// <para>
/// Steps are written as explicit <see cref="MigrationOperation"/>s rather than
/// derived from a model diff. A diff needs a faithful snapshot of every past
/// version to compare against, and nothing would detect a snapshot that drifted
/// from what that version actually shipped. An explicit step is readable,
/// reviewable, and testable on its own. EF Core's
/// <see cref="Microsoft.EntityFrameworkCore.Migrations.IMigrationsSqlGenerator"/>
/// still turns the operations into provider-appropriate DDL, so no
/// hand-written per-provider SQL is involved.
/// </para>
/// </remarks>
internal sealed class AuditSchemaUpgrades : IAuditSchemaUpgrades
{
    /// <summary>The instance <see cref="AuditSchemaMigrator"/> uses in production.</summary>
    public static readonly AuditSchemaUpgrades Instance = new();



    /// <inheritdoc />
    public int CurrentVersion => AuditSchemaConstants.LatestSchemaVersion;



    /// <inheritdoc />
    /// <exception cref="ArgumentNullException">If <paramref name="context"/> is <c>null</c>.</exception>
    public IReadOnlyList<MigrationOperation> StepFrom(int fromVersion, AuditSchemaUpgradeContext context)
    {
        ArgumentNullException.ThrowIfNull(context);

        return fromVersion switch
        {
            1 => AddHeaderOrdinal(context),
            2 => WidenDetailValueType(context),
            3 => AddHeaderOccurredAtUtc(context),
            4 => AddHeaderAuditSeq(context),
            _ => throw new NotSupportedException
            (
                $"No upgrade step is defined from audit schema version {fromVersion}. " +
                $"This build installs audit schema version {CurrentVersion}."),
        };
    }



    private static IReadOnlyList<MigrationOperation> AddHeaderOrdinal(AuditSchemaUpgradeContext context)
    {
        // Version 2 adds AuditHeader.Ordinal: the 0-based position of a header within
        // its transaction. Table and Schema come from the context rather than from
        // AuditOptions, because the caller may have renamed either since install.
        //
        // The column is a plain NOT NULL int with a default, not a database-generated
        // one, and both halves of that matter. The default is required at all: the
        // target is an existing, populated table, and ADD COLUMN NOT NULL without one
        // fails on every row already there. And generation must stay client-side --
        // marking the property ValueGeneratedOnAdd and letting each provider emit its
        // own identity syntax looks portable and is not. Measured against SQL Server,
        // PostgreSQL, MySQL and SQLite: MySQL rejects a non-key AUTO_INCREMENT column
        // outright, even on a fresh CREATE TABLE; SQLite has no identity concept for a
        // non-primary-key column, so EF omits it from INSERTs expecting generation that
        // never happens and the write fails at runtime; and PostgreSQL does backfill
        // existing rows, but not in insert order, so historical rows would get values
        // that misstate their order rather than merely being absent. AuditCapture
        // assigns it instead, beside HeaderId.
        //
        // Existing rows therefore read 0, which is why AuditHeader.Ordinal documents 0
        // as "unknown" as much as "first" on pre-upgrade data.
        return new MigrationOperation[]
        {
            new AddColumnOperation
            {
                Table      = context.HeaderTable,
                Schema     = context.Schema,
                Name       = nameof(AuditHeader.Ordinal),
                ClrType    = typeof(int),
                IsNullable = false,

                // Also backfills every pre-existing row.
                DefaultValue = 0,
            },

            // Matches the model's (TransactionId, Ordinal) index so an upgraded
            // database can replay a save in order without a sort, exactly as a
            // fresh install can. The name is read from the model rather than
            // rebuilt from EF's convention: EF truncates a name longer than the
            // provider's identifier limit (64 on MySQL, 63 on PostgreSQL), so a
            // long header-table name would otherwise produce a name the database
            // rejects, after the column above is already committed.
            new CreateIndexOperation
            {
                Table   = context.HeaderTable,
                Schema  = context.Schema,
                Name    = OrdinalIndexName(context),
                Columns = new[] { nameof(AuditHeader.TransactionId), nameof(AuditHeader.Ordinal) },
            },
        };
    }



    private static IReadOnlyList<MigrationOperation> WidenDetailValueType(AuditSchemaUpgradeContext context)
    {
        // Version 3 widens AuditDetail.ValueType from 256 to 1024. The
        // StringAuditValueSerializer writes "Enum:" + the enum's assembly-qualified
        // name there, and an enum nested in a generic type carries the qualified name
        // of every type argument, which passes 256 and fails the save on a provider
        // that enforces the length (issue #608). Widening keeps every existing value
        // valid, so no data changes. OldColumn describes version 2's column so each
        // provider can emit its ALTER (SQLite, which does not enforce the length,
        // rebuilds the table from the current model instead).
        return new MigrationOperation[]
        {
            new AlterColumnOperation
            {
                Table      = context.DetailTable,
                Schema     = context.Schema,
                Name       = nameof(AuditDetail.ValueType),
                ClrType    = typeof(string),
                MaxLength  = AuditSchemaConstants.ValueTypeMaxLength,
                IsNullable = false,
                OldColumn  = new AddColumnOperation
                {
                    Table      = context.DetailTable,
                    Schema     = context.Schema,
                    Name       = nameof(AuditDetail.ValueType),
                    ClrType    = typeof(string),
                    MaxLength  = 256,
                    IsNullable = false,
                },
            },
        };
    }



    private static IReadOnlyList<MigrationOperation> AddHeaderOccurredAtUtc(AuditSchemaUpgradeContext context)
    {
        // Version 4 adds AuditHeader.OccurredAtUtc: when the change happened at its
        // source, for imported rows (#566). Nullable with no default, so existing rows
        // read null ("same as AuditedAtUtc") and adding it rewrites no data: a
        // metadata-only change on SQL Server, PostgreSQL, MySQL/MariaDB and SQLite.
        // Precision matches the model's HasPrecision(6), as AuditedAtUtc's does.
        var add = new AddColumnOperation
        {
            Table      = context.HeaderTable,
            Schema     = context.Schema,
            Name       = nameof(AuditHeader.OccurredAtUtc),
            ClrType    = typeof(DateTime),
            IsNullable = true,
            Precision  = 6,
        };

        // SPARSE on SQL Server when the deployment asked for it (#567): the model carries
        // it, so the upgraded column matches what a fresh install creates.
        var sparse = context.Model
            .FindEntityType(typeof(AuditHeader))
            ?.FindProperty(nameof(AuditHeader.OccurredAtUtc))
            ?.FindAnnotation(AuditMigrationsOptions.SqlServerSparseAnnotation);
        if (sparse is not null)
        {
            add.AddAnnotation(sparse.Name, sparse.Value);
        }

        return new MigrationOperation[] { add };
    }



    private static IReadOnlyList<MigrationOperation> AddHeaderAuditSeq(AuditSchemaUpgradeContext context)
    {
        // Version 5 adds AuditHeader.AuditSeq, the insert order the database assigns (#571).
        // The rows already there are numbered in the order they were written -- (AuditedAtUtc,
        // TransactionId, Ordinal) -- in one UPDATE (the library is prerelease, so tables are
        // small), and new rows continue after them. How new rows are numbered matches what
        // ApplyAuditing gives a fresh install (see ConfigureAuditSeq):
        // - SQL Server: a sequence default starting after the existing rows. The table keeps
        //   HeaderId as its clustered key; moving the clustered key rebuilds the table, so it
        //   is not done here. The AuditSeq index is unique but not clustered.
        // - PostgreSQL: the column becomes an identity column, its counter set past the rows.
        // - Others (MySQL/MariaDB, SQLite): NOT NULL DEFAULT 0 and a plain index; the migrator's
        //   AuditSeqLayout then numbers the rows and adds AUTO_INCREMENT or the SQLite trigger,
        //   which it also does for tables created outside the migrator.
        var provider = context.ProviderName ?? string.Empty;
        if (string.Equals(provider, AuditMigrationsOptions.SqlServerProviderName, StringComparison.Ordinal))
        {
            return SqlServerAuditSeq(context);
        }

        if (provider.Contains("Npgsql", StringComparison.Ordinal))
        {
            return PostgresAuditSeq(context);
        }

        return new MigrationOperation[]
        {
            new AddColumnOperation
            {
                Table        = context.HeaderTable,
                Schema       = context.Schema,
                Name         = nameof(AuditHeader.AuditSeq),
                ClrType      = typeof(long),
                IsNullable   = false,
                DefaultValue = 0L,
            },
            new CreateIndexOperation
            {
                Table   = context.HeaderTable,
                Schema  = context.Schema,
                Name    = AuditSeqIndexName(context),
                Columns = new[] { nameof(AuditHeader.AuditSeq) },
            },
        };
    }



    private static IReadOnlyList<MigrationOperation> SqlServerAuditSeq(AuditSchemaUpgradeContext context)
    {
        var sql      = RequireSql(context);
        var table    = sql.DelimitIdentifier(context.HeaderTable, context.Schema);
        var seq      = sql.DelimitIdentifier(nameof(AuditHeader.AuditSeq));
        var sequence = ModelBuilderExtensions.SqlServerName(context.Schema, ModelBuilderExtensions.AuditSeqSequenceName(context.HeaderTable));
        var index    = sql.DelimitIdentifier(AuditSeqIndexName(context));
        var constraint = sql.DelimitIdentifier("DF_" + context.HeaderTable + "_AuditSeq");

        // SQL Server compiles a whole batch before running any of it, and a dry-run script may
        // be applied as one batch, so every statement that names AuditSeq (added by the first)
        // or Ordinal (added by version 2, possibly earlier in the same script) runs through
        // EXEC, which compiles it when it runs. CREATE SEQUENCE takes only a literal start,
        // hence the dynamic SQL built in a variable (EXEC() accepts variables and literals,
        // not a CAST).
        return Sql
        (
            $"ALTER TABLE {table} ADD {seq} bigint NULL;",
            Deferred($"WITH numbered AS (SELECT {seq}, ROW_NUMBER() OVER (ORDER BY {OrderBy(sql)}) AS n FROM {table}) UPDATE numbered SET {seq} = n;"),
            Deferred
            (
                $"DECLARE @start bigint = (SELECT COALESCE(MAX({seq}), 0) + 1 FROM {table}); " +
                $"DECLARE @create nvarchar(max) = N'CREATE SEQUENCE {sequence.Replace("'", "''", StringComparison.Ordinal)} AS bigint START WITH ' + CAST(@start AS nvarchar(20)) + N';'; " +
                "EXEC(@create);"
            ),
            Deferred($"ALTER TABLE {table} ADD CONSTRAINT {constraint} DEFAULT (NEXT VALUE FOR {sequence}) FOR {seq};"),
            Deferred($"ALTER TABLE {table} ALTER COLUMN {seq} bigint NOT NULL;"),
            Deferred($"CREATE UNIQUE NONCLUSTERED INDEX {index} ON {table} ({seq});")
        );
    }



    // Runs a statement through EXEC so SQL Server compiles it only when it runs.
    private static string Deferred(string statement) => $"EXEC(N'{statement.Replace("'", "''", StringComparison.Ordinal)}');";



    private static IReadOnlyList<MigrationOperation> PostgresAuditSeq(AuditSchemaUpgradeContext context)
    {
        var sql   = RequireSql(context);
        var table = sql.DelimitIdentifier(context.HeaderTable, context.Schema);
        var seq   = sql.DelimitIdentifier(nameof(AuditHeader.AuditSeq));
        var index = sql.DelimitIdentifier(AuditSeqIndexName(context));
        var id    = sql.DelimitIdentifier(nameof(AuditHeader.HeaderId));

        // pg_get_serial_sequence parses its first argument as a (quoted) name and takes the
        // second literally, so the table goes in delimited and the column as it is.
        return Sql
        (
            $"ALTER TABLE {table} ADD COLUMN {seq} bigint;",
            $"UPDATE {table} AS t SET {seq} = numbered.n FROM (SELECT {id}, ROW_NUMBER() OVER (ORDER BY {OrderBy(sql)}) AS n FROM {table}) AS numbered WHERE t.{id} = numbered.{id};",
            $"ALTER TABLE {table} ALTER COLUMN {seq} SET NOT NULL;",
            $"ALTER TABLE {table} ALTER COLUMN {seq} ADD GENERATED BY DEFAULT AS IDENTITY;",
            $"SELECT setval(pg_get_serial_sequence('{table.Replace("'", "''", StringComparison.Ordinal)}', '{nameof(AuditHeader.AuditSeq)}'), (SELECT COALESCE(MAX({seq}), 0) + 1 FROM {table}), false);",
            $"CREATE UNIQUE INDEX {index} ON {table} ({seq});"
        );
    }



    /// <summary>The insert order of rows written before AuditSeq existed.</summary>
    internal static string OrderBy(ISqlGenerationHelper sql)
        => string.Join
        (
            ", ",
            sql.DelimitIdentifier(nameof(AuditHeader.AuditedAtUtc)),
            sql.DelimitIdentifier(nameof(AuditHeader.TransactionId)),
            sql.DelimitIdentifier(nameof(AuditHeader.Ordinal))
        );



    /// <summary>The provider's SQL generation helper, which this upgrade can't do without.</summary>
    /// <exception cref="InvalidOperationException">If the context carries no SQL generation helper.</exception>
    private static ISqlGenerationHelper RequireSql(AuditSchemaUpgradeContext context)
        => context.Sql
            ?? throw new InvalidOperationException("The audit schema upgrade to version 5 needs the provider's SQL generation helper.");



    private static MigrationOperation[] Sql(params string[] statements)
        => statements.Select(static s => (MigrationOperation)new SqlOperation { Sql = s }).ToArray();



    /// <summary>The database name of the model's AuditSeq index: the name a fresh install gives it.</summary>
    /// <exception cref="InvalidOperationException">If the model does not declare that index.</exception>
    internal static string AuditSeqIndexName(AuditSchemaUpgradeContext context)
    {
        var index = context.Model.FindEntityType(typeof(AuditHeader))?
            .GetIndexes()
            .FirstOrDefault(i => i.Properties.Count == 1 && string.Equals(i.Properties[0].Name, nameof(AuditHeader.AuditSeq), StringComparison.Ordinal));

        return index?.GetDatabaseName()
            ?? throw new InvalidOperationException
            (
                "The audit migrations model declares no AuditSeq index on AuditHeader. " +
                "The model must be built through ApplyAuditing.");
    }



    /// <summary>
    /// The provider-normalized database name of the model's
    /// (<see cref="AuditHeader.TransactionId"/>, <see cref="AuditHeader.Ordinal"/>)
    /// index: the same name a fresh install gives it.
    /// </summary>
    /// <exception cref="InvalidOperationException">If the model does not declare that index.</exception>
    private static string OrdinalIndexName(AuditSchemaUpgradeContext context)
    {
        var columns = new[] { nameof(AuditHeader.TransactionId), nameof(AuditHeader.Ordinal) };

        var index = context.Model.FindEntityType(typeof(AuditHeader))?
            .GetIndexes()
            .FirstOrDefault(i => i.Properties.Select(p => p.Name).SequenceEqual(columns, StringComparer.Ordinal));

        return index?.GetDatabaseName()
            ?? throw new InvalidOperationException
            (
                "The audit migrations model declares no (TransactionId, Ordinal) index on AuditHeader. " +
                "The model must be built through ApplyAuditing.");
    }
}
#endif
