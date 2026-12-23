using System.Diagnostics.CodeAnalysis;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Migrations;
using Microsoft.EntityFrameworkCore.Migrations.Operations;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Schema;

namespace Wolfgang.AuditTrail.EntityFrameworkCore.Schema.Tests.Integration.TestSupport;



/// <summary>
/// Stand-in for the shipping <c>AuditSchemaUpgrades</c>, supplying a synthetic
/// version sequence so the upgrade path can be driven against a real database
/// before a second production schema version exists. Everything below this
/// seam is production code: the real version store, the real transaction, and
/// the provider's own migrations SQL generator.
/// </summary>
[ExcludeFromCodeCoverage]
internal sealed class StubSchemaUpgrades : IAuditSchemaUpgrades
{
    private readonly Func<int, AuditSchemaUpgradeContext, IReadOnlyList<MigrationOperation>> _step;



    public StubSchemaUpgrades
    (
        int currentVersion,
        Func<int, AuditSchemaUpgradeContext, IReadOnlyList<MigrationOperation>> step
    )
    {
        CurrentVersion = currentVersion;
        _step          = step;
    }



    public int CurrentVersion { get; }



    public IReadOnlyList<MigrationOperation> StepFrom(int fromVersion, AuditSchemaUpgradeContext context)
    {
        return _step(fromVersion, context);
    }



    /// <summary>
    /// Installs the audit tables and stamps schema version 1, through the real
    /// migrator, version store and provider DDL. The shipping migrator cannot be
    /// used for this any more: a fresh install lands on the current version. The
    /// tables carry the current model's shape; the upgrade tests only need a
    /// version-1 row and the audit tables to alter, because they apply synthetic
    /// steps.
    /// </summary>
    public static Task InstallVersionOneAsync(AuditMigrationsDbContext context)
    {
        var versionOne = new StubSchemaUpgrades
        (
            currentVersion: 1,
            step: (_, _) => throw new InvalidOperationException("A fresh install requests no step.")
        );

        return AuditSchemaMigrator.RunAsync(context, versionOne, dryRun: false, CancellationToken.None);
    }



    /// <summary>
    /// Takes a database installed by <see cref="InstallVersionOneAsync"/> back to
    /// the shape schema version 1 shipped: no <c>AuditHeader.Ordinal</c> column, no
    /// (TransactionId, Ordinal) index, and no <c>AuditHeader.OccurredAtUtc</c> column
    /// (added in version 4). Rows already in the tables survive.
    /// Uses the provider's own migrations SQL generator, so SQL Server's default
    /// constraint and similar provider details are handled the way EF handles them.
    /// SQLite is the exception for the column: EF's SQLite generator drops a column
    /// by rebuilding the table from the model, and the model still has
    /// <c>Ordinal</c>, so the rebuilt table would keep it. SQLite 3.35 and later
    /// drop a column in place, so there the column goes with a direct statement.
    /// </summary>
    public static async Task RevertToVersionOneShapeAsync(AuditMigrationsDbContext context, CancellationToken cancellationToken = default)
    {
        var model = context.GetService<IDesignTimeModel>().Model;
        var names = AuditSchemaUpgradeContext.FromModel(model);

        await DropAuditSeqAsync(context, model, names, cancellationToken);

        var dropIndex = new DropIndexOperation
        {
            Name   = OrdinalIndexName(model),
            Table  = names.HeaderTable,
            Schema = names.Schema,
        };

        if (!string.Equals(context.Database.ProviderName, "Microsoft.EntityFrameworkCore.Sqlite", StringComparison.Ordinal))
        {
            await ExecuteAsync
            (
                context,
                model,
                new MigrationOperation[]
                {
                    dropIndex,
                    new DropColumnOperation
                    {
                        Name   = nameof(AuditHeader.Ordinal),
                        Table  = names.HeaderTable,
                        Schema = names.Schema,
                    },
                    new DropColumnOperation
                    {
                        Name   = nameof(AuditHeader.OccurredAtUtc),
                        Table  = names.HeaderTable,
                        Schema = names.Schema,
                    },
                },
                cancellationToken
            );
            return;
        }

        await ExecuteAsync
        (
            context,
            model,
            new MigrationOperation[] { dropIndex },
            cancellationToken
        );

        var sql = context.GetService<ISqlGenerationHelper>();
        foreach (var column in new[] { nameof(AuditHeader.Ordinal), nameof(AuditHeader.OccurredAtUtc) })
        {
            var dropColumn = "ALTER TABLE " + sql.DelimitIdentifier(names.HeaderTable, names.Schema)
                + " DROP COLUMN " + sql.DelimitIdentifier(column);

            await context.Database.ExecuteSqlRawAsync(dropColumn, cancellationToken);
        }
    }



    /// <summary>
    /// Takes away everything schema version 5 added for <c>AuditHeader.AuditSeq</c> (#571), in
    /// whatever form the provider has it after an install: the index, and on SQL Server the
    /// default and its sequence, on MySQL the AUTO_INCREMENT primary key (HeaderId becomes the
    /// primary key again), on SQLite the trigger.
    /// </summary>
    private static async Task DropAuditSeqAsync
    (
        AuditMigrationsDbContext context,
        IModel model,
        AuditSchemaUpgradeContext names,
        CancellationToken cancellationToken
    )
    {
        var sql    = context.GetService<ISqlGenerationHelper>();
        var table  = sql.DelimitIdentifier(names.HeaderTable, names.Schema);
        var seq    = sql.DelimitIdentifier(nameof(AuditHeader.AuditSeq));
        var index  = model.FindEntityType(typeof(AuditHeader))!
            .GetIndexes()
            .Single(i => i.Properties.Count == 1 && string.Equals(i.Properties[0].Name, nameof(AuditHeader.AuditSeq), StringComparison.Ordinal))
            .GetDatabaseName()!;
        var provider = context.Database.ProviderName ?? string.Empty;

        var statements = new List<string>();
        if (provider.Contains("SqlServer", StringComparison.Ordinal))
        {
            var qualified = table.Replace("'", "''", StringComparison.Ordinal);
            var sequence  = (names.Schema is null ? string.Empty : sql.DelimitIdentifier(names.Schema) + ".")
                + sql.DelimitIdentifier(names.HeaderTable + "_AuditSeq");
            statements.Add($"DROP INDEX {sql.DelimitIdentifier(index)} ON {table};");
            statements.Add
            (
                "DECLARE @df sysname = (SELECT d.name FROM sys.default_constraints AS d JOIN sys.columns AS c " +
                "ON d.parent_object_id = c.object_id AND d.parent_column_id = c.column_id " +
                $"WHERE d.parent_object_id = OBJECT_ID(N'{qualified}') AND c.name = N'AuditSeq'); " +
                $"EXEC(N'ALTER TABLE {qualified} DROP CONSTRAINT [' + @df + N']');"
            );
            statements.Add($"ALTER TABLE {table} DROP COLUMN {seq};");
            statements.Add($"DROP SEQUENCE {sequence};");
        }
        else if (provider.Contains("MySql", StringComparison.OrdinalIgnoreCase))
        {
            var id     = sql.DelimitIdentifier(nameof(AuditHeader.HeaderId));
            var unique = names.HeaderTable.Length + 12 <= 64 ? "UX_" + names.HeaderTable + "_HeaderId" : ("UX_" + names.HeaderTable + "_HeaderId").Substring(0, 64);
            statements.Add($"ALTER TABLE {table} MODIFY {seq} bigint NOT NULL, DROP PRIMARY KEY, ADD PRIMARY KEY ({id});");
            statements.Add($"ALTER TABLE {table} DROP INDEX {sql.DelimitIdentifier(unique)}, DROP INDEX {sql.DelimitIdentifier(index)}, DROP COLUMN {seq};");
        }
        else if (provider.Contains("Sqlite", StringComparison.OrdinalIgnoreCase))
        {
            statements.Add($"DROP TRIGGER {sql.DelimitIdentifier(names.HeaderTable + "_AuditSeq")};");
            statements.Add($"DROP INDEX {sql.DelimitIdentifier(index, names.Schema)};");
            statements.Add($"ALTER TABLE {table} DROP COLUMN {seq};");
        }
        else
        {
            statements.Add($"DROP INDEX {sql.DelimitIdentifier(index, names.Schema)};");
            statements.Add($"ALTER TABLE {table} DROP COLUMN {seq};");
        }

        foreach (var statement in statements)
        {
#pragma warning disable EF1002 // Built from delimited model identifiers; not user input.
            await context.Database.ExecuteSqlRawAsync(statement, cancellationToken);
#pragma warning restore EF1002
        }
    }



    /// <summary>
    /// Drops the (TransactionId, Ordinal) index under the name the model gives it.
    /// Succeeds only if the database has an index of exactly that name, so a test
    /// can use it to prove an upgrade created the index a fresh install would.
    /// </summary>
    public static Task DropOrdinalIndexAsync(AuditMigrationsDbContext context, CancellationToken cancellationToken = default)
    {
        var model = context.GetService<IDesignTimeModel>().Model;
        var names = AuditSchemaUpgradeContext.FromModel(model);

        return ExecuteAsync
        (
            context,
            model,
            new MigrationOperation[]
            {
                new DropIndexOperation
                {
                    Name   = OrdinalIndexName(model),
                    Table  = names.HeaderTable,
                    Schema = names.Schema,
                },
            },
            cancellationToken
        );
    }



    private static string OrdinalIndexName(IModel model)
    {
        return model.FindEntityType(typeof(AuditHeader))!
            .GetIndexes()
            .Single(i => i.Properties.Any(p => string.Equals(p.Name, nameof(AuditHeader.Ordinal), StringComparison.Ordinal)))
            .GetDatabaseName()!;
    }



    private static async Task ExecuteAsync
    (
        AuditMigrationsDbContext context,
        IModel model,
        IReadOnlyList<MigrationOperation> operations,
        CancellationToken cancellationToken
    )
    {
        var commands = context.GetService<IMigrationsSqlGenerator>().Generate(operations, model);

        await context.GetService<IMigrationCommandExecutor>()
            .ExecuteNonQueryAsync(commands, context.GetService<IRelationalConnection>(), cancellationToken);
    }



    /// <summary>
    /// A step shaped like the one #344 will ship: one nullable <c>bigint</c>
    /// column added to whichever table the model says holds the audit headers.
    /// </summary>
    public static IReadOnlyList<MigrationOperation> AddHeaderColumn(AuditSchemaUpgradeContext context, string name)
    {
        return new[] { AddColumn(context.HeaderTable, context.Schema, name) };
    }



    /// <summary>
    /// One nullable <c>bigint</c> column on an arbitrary table. Nullable so the
    /// operation applies to a populated table without a default.
    /// </summary>
    public static MigrationOperation AddColumn(string table, string? schema, string name)
    {
        return new AddColumnOperation
        {
            Table      = table,
            Schema     = schema,
            Name       = name,
            ClrType    = typeof(long),
            IsNullable = true,
        };
    }
}
