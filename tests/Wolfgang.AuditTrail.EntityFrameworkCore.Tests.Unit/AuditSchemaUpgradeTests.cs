#if NET8_0_OR_GREATER
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Migrations.Operations;
using Microsoft.Extensions.DependencyInjection;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Schema;
using Wolfgang.AuditTrail.Serializers;
using Xunit;
using Xunit.Sdk;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// Covers the version-to-version upgrade path in <see cref="AuditSchemaMigrator"/>.
/// </summary>
/// <remarks>
/// <para>
/// The real v1 to v2 step is covered by its own tests below. The migrator
/// tests use the migrator's internal <see cref="IAuditSchemaUpgrades"/> seam to
/// supply a synthetic version sequence, so they do not depend on what the
/// shipping steps happen to do. Everything below the seam is production code: the real
/// version store, the real transaction and execution-strategy wrapper, and the
/// provider's own <c>IMigrationsSqlGenerator</c> turning the operations into
/// DDL that is executed against a real (in-memory SQLite) database.
/// </para>
/// <para>
/// SQLite is used because it ships a migrations SQL generator, runs in-process,
/// and applies DDL inside a transaction, which is what the atomicity test needs.
/// </para>
/// </remarks>
public sealed class AuditSchemaUpgradeTests : IDisposable
{
    private const string AddedColumn       = "SequenceNumber";
    private const string SecondAddedColumn = "SequenceNumber2";

    private readonly SqliteConnection _connection;
    private readonly AuditOptions _options;



    public AuditSchemaUpgradeTests()
    {
        _connection = new SqliteConnection("DataSource=:memory:");
        _connection.Open();

        _options = new AuditOptions
        {
            ValueSerializer     = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    private AuditMigrationsDbContext CreateContext()
    {
        var builder = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseSqlite(_connection);
        return new AuditMigrationsDbContext(builder.Options, _options);
    }



    /// <summary>
    /// Brings the database to schema version 1 through the real migrator, real
    /// version store and real SQLite DDL, with the version pinned at 1 by a stub.
    /// The shipping migrator can no longer be used for this: it installs the
    /// current version, which is past 1. The tables carry the current model's
    /// shape; these tests only need a version-1 row and the audit tables to
    /// alter, because the steps they apply are synthetic.
    /// </summary>
    private async Task InstallVersion1Async()
    {
        var versionOne = new StubUpgrades
        (
            currentVersion: 1,
            step: (_, _) => throw new InvalidOperationException("A fresh install requests no step.")
        );

        await using var context = CreateContext();
        await AuditSchemaMigrator.RunAsync(context, versionOne, dryRun: false, CancellationToken.None);
    }



    private static MigrationOperation AddNullableLongColumn(string table, string? schema, string name)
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



    private async Task<IReadOnlyList<string>> GetColumnNamesAsync(string table)
    {
        var columns = new List<string>();
        await using var command = _connection.CreateCommand();
        command.CommandText = $"PRAGMA table_info(\"{table}\")";
        await using var reader = await command.ExecuteReaderAsync();
        while (await reader.ReadAsync())
        {
            columns.Add(reader.GetString(1));
        }
        return columns;
    }



    private async Task<int> ReadVersionAsync()
    {
        await using var context = CreateContext();
        var row = await context.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync();
        return row.Version;
    }



    /// <summary>
    /// Stand-in for the shipping <see cref="AuditSchemaUpgrades"/>. Supplies a
    /// synthetic <c>CurrentVersion</c> and step body, and records which versions
    /// the migrator asked for so ordering can be asserted.
    /// </summary>
    private sealed class StubUpgrades : IAuditSchemaUpgrades
    {
        private readonly Func<int, AuditSchemaUpgradeContext, IReadOnlyList<MigrationOperation>> _step;



        public StubUpgrades
        (
            int currentVersion,
            Func<int, AuditSchemaUpgradeContext, IReadOnlyList<MigrationOperation>> step
        )
        {
            CurrentVersion = currentVersion;
            _step          = step;
        }



        public int CurrentVersion { get; }



        public List<int> RequestedVersions { get; } = new();



        public IReadOnlyList<MigrationOperation> StepFrom(int fromVersion, AuditSchemaUpgradeContext context)
        {
            RequestedVersions.Add(fromVersion);
            return _step(fromVersion, context);
        }
    }



    [Fact]
    public async Task RunAsync_when_the_database_is_behind_the_current_version_applies_the_upgrade_step()
    {
        await InstallVersion1Async();

        var upgrades = new StubUpgrades(
            currentVersion: 2,
            step: (_, ctx) => new[] { AddNullableLongColumn(ctx.HeaderTable, ctx.Schema, AddedColumn) });

        await using (var context = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(context, upgrades, dryRun: false, CancellationToken.None);
        }

        var columns = await GetColumnNamesAsync("AuditHeader");
        Assert.Contains(AddedColumn, columns, StringComparer.Ordinal);

        Assert.Equal
        (
            2,
            await ReadVersionAsync()
        );
    }



    [Fact]
    public async Task RunAsync_when_upgrading_preserves_the_rows_already_in_the_audit_tables()
    {
        await InstallVersion1Async();

        var headerId = Guid.NewGuid();

        await using (var seed = CreateContext())
        {
            seed.Set<AuditHeader>().Add(new AuditHeader
            {
                HeaderId      = headerId,
                TransactionId = Guid.NewGuid(),
                AuditedAtUtc  = new DateTime(2026, 9, 24, 12, 0, 0, DateTimeKind.Utc),
                UserId        = "tester",
                EntityType    = "Order",
                EntityTable   = "Orders",
                EntityKey     = "1",
                Operation     = AuditOperation.Insert,
                Details =
                {
                    new AuditDetail
                    {
                        ColumnName = "Total",
                        ValueText  = "9.99",
                        ValueType  = "System.Decimal",
                    },
                },
            });
            await seed.SaveChangesAsync();
        }

        var upgrades = new StubUpgrades(
            currentVersion: 2,
            step: (_, ctx) => new[] { AddNullableLongColumn(ctx.HeaderTable, ctx.Schema, AddedColumn) });

        await using (var context = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(context, upgrades, dryRun: false, CancellationToken.None);
        }

        await using var verify = CreateContext();

        var header = await verify.Set<AuditHeader>().AsNoTracking().SingleAsync();
        Assert.Equal(headerId, header.HeaderId);
        Assert.Equal("tester", header.UserId);

        var detail = await verify.Set<AuditDetail>().AsNoTracking().SingleAsync();
        Assert.Equal("Total", detail.ColumnName);
        Assert.Equal(headerId, detail.HeaderId);
    }



    [Fact]
    public async Task RunAsync_when_several_versions_behind_applies_every_step_in_version_order()
    {
        await InstallVersion1Async();

        var upgrades = new StubUpgrades(
            currentVersion: 3,
            step: (from, ctx) => new[]
            {
                AddNullableLongColumn(
                    ctx.HeaderTable,
                    ctx.Schema,
                    from == 1 ? AddedColumn : SecondAddedColumn),
            });

        await using (var context = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(context, upgrades, dryRun: false, CancellationToken.None);
        }

        Assert.Equal(new[] { 1, 2 }, upgrades.RequestedVersions);

        var columns = await GetColumnNamesAsync("AuditHeader");
        Assert.Contains(AddedColumn, columns, StringComparer.Ordinal);
        Assert.Contains(SecondAddedColumn, columns, StringComparer.Ordinal);

        Assert.Equal
        (
            3,
            await ReadVersionAsync()
        );
    }



    [Fact]
    public async Task RunAsync_when_upgrading_with_dryRun_returns_the_sql_without_applying_it()
    {
        await InstallVersion1Async();

        var upgrades = new StubUpgrades(
            currentVersion: 2,
            step: (_, ctx) => new[] { AddNullableLongColumn(ctx.HeaderTable, ctx.Schema, AddedColumn) });

        string script;
        await using (var context = CreateContext())
        {
            script = await AuditSchemaMigrator.RunAsync(context, upgrades, dryRun: true, CancellationToken.None);
        }

        Assert.Contains("ALTER TABLE", script, StringComparison.OrdinalIgnoreCase);
        Assert.Contains(AddedColumn, script, StringComparison.Ordinal);

        var columns = await GetColumnNamesAsync("AuditHeader");
        Assert.DoesNotContain(AddedColumn, columns, StringComparer.Ordinal);

        Assert.Equal
        (
            1,
            await ReadVersionAsync()
        );
    }



    [Fact]
    public async Task Applying_the_dry_run_install_script_leaves_the_schema_current()
    {
        string script;
        await using (var context = CreateContext())
        {
            script = await AuditSchemaMigrator.RunAsync(context, dryRun: true);
        }

        await ExecuteScriptAsync(script);

        Assert.Equal
        (
            AuditSchemaConstants.LatestSchemaVersion,
            await ReadVersionAsync()
        );

        await using (var context = CreateContext())
        {
            Assert.Equal
            (
                string.Empty,
                await AuditSchemaMigrator.RunAsync(context, dryRun: true)
            );
        }
    }



    [Fact]
    public async Task Applying_the_dry_run_upgrade_script_records_the_new_version()
    {
        await InstallVersion1Async();

        var upgrades = new StubUpgrades(
            currentVersion: 2,
            step: (_, ctx) => new[] { AddNullableLongColumn(ctx.HeaderTable, ctx.Schema, AddedColumn) });

        string script;
        await using (var context = CreateContext())
        {
            script = await AuditSchemaMigrator.RunAsync(context, upgrades, dryRun: true, CancellationToken.None);
        }

        await ExecuteScriptAsync(script);

        Assert.Equal
        (
            2,
            await ReadVersionAsync()
        );
        Assert.Contains(AddedColumn, await GetColumnNamesAsync("AuditHeader"), StringComparer.Ordinal);

        await using (var context = CreateContext())
        {
            Assert.Equal
            (
                string.Empty,
                await AuditSchemaMigrator.RunAsync(context, upgrades, dryRun: true, CancellationToken.None)
            );
        }
    }



    /// <summary>Runs a dry-run script as a DBA would: the whole file, in one go.</summary>
    private async Task ExecuteScriptAsync(string script)
    {
        await using var command = _connection.CreateCommand();
        command.CommandText = script;
        await command.ExecuteNonQueryAsync();
    }



    [Fact]
    public async Task RunAsync_when_the_database_is_ahead_of_this_build_throws()
    {
        // Install straight to a version this build does not know about, then
        // ask the shipping migrator to run against it.
        var future = new StubUpgrades(
            currentVersion: AuditSchemaConstants.LatestSchemaVersion + 1,
            step: (_, _) => Array.Empty<MigrationOperation>());

        await using (var install = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(install, future, dryRun: false, CancellationToken.None);
        }

        await using var context = CreateContext();

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            async () => await AuditSchemaMigrator.RunAsync(context));

        Assert.Contains($"version {AuditSchemaConstants.LatestSchemaVersion + 1}", exception.Message, StringComparison.Ordinal);
        Assert.Contains("Downgrading", exception.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task RunAsync_when_an_upgrade_step_fails_leaves_the_recorded_version_unchanged()
    {
        await InstallVersion1Async();

        // Targets a table that does not exist, so the ALTER fails when it is
        // executed rather than when it is generated.
        var upgrades = new StubUpgrades(
            currentVersion: 2,
            step: (_, ctx) => new[]
            {
                AddNullableLongColumn(ctx.HeaderTable, ctx.Schema, AddedColumn),
                AddNullableLongColumn("NoSuchTable", ctx.Schema, AddedColumn),
            });

        await using (var context = CreateContext())
        {
            await Assert.ThrowsAsync<SqliteException>(
                async () => await AuditSchemaMigrator.RunAsync(context, upgrades, dryRun: false, CancellationToken.None));
        }

        Assert.Equal
        (
            1,
            await ReadVersionAsync()
        );

        // The first, valid operation must have been rolled back with the second.
        var columns = await GetColumnNamesAsync("AuditHeader");
        Assert.DoesNotContain(AddedColumn, columns, StringComparer.Ordinal);
    }



    [Fact]
    public async Task RunAsync_when_upgrading_targets_the_table_names_the_consumer_configured()
    {
        _options.HeaderTableName = "MyHeader";
        _options.DetailTableName = "MyDetail";

        await InstallVersion1Async();

        var upgrades = new StubUpgrades(
            currentVersion: 2,
            step: (_, ctx) => new[] { AddNullableLongColumn(ctx.HeaderTable, ctx.Schema, AddedColumn) });

        await using (var context = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(context, upgrades, dryRun: false, CancellationToken.None);
        }

        var columns = await GetColumnNamesAsync("MyHeader");
        Assert.Contains(AddedColumn, columns, StringComparer.Ordinal);
    }



    [Fact]
    public async Task RunAsync_when_the_schema_is_already_current_does_nothing()
    {
        await InstallVersion1Async();

        var upgrades = new StubUpgrades(
            currentVersion: 1,
            step: (_, _) => throw new InvalidOperationException("No step should be requested."));

        await using var context = CreateContext();

        Assert.Equal
        (
            string.Empty,
            await AuditSchemaMigrator.RunAsync(context, upgrades, dryRun: false, CancellationToken.None)
        );

        Assert.Empty(upgrades.RequestedVersions);
    }



    [Fact]
    public async Task RunAsync_when_upgrades_is_null_throws()
    {
        await using var context = CreateContext();

        await Assert.ThrowsAsync<ArgumentNullException>(
            async () => await AuditSchemaMigrator.RunAsync(context, upgrades: null!, dryRun: false, CancellationToken.None));
    }



    [Fact]
    public void StepFrom_when_no_step_is_defined_for_the_version_throws_NotSupportedException()
    {
        using var context = CreateContext();
        var upgradeContext = AuditSchemaUpgradeContext.FromModel(DesignTimeModel(context));

        var exception = Assert.Throws<NotSupportedException>(
            () => AuditSchemaUpgrades.Instance.StepFrom(int.MaxValue, upgradeContext));

        Assert.Contains("No upgrade step is defined", exception.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void StepFrom_when_upgrading_from_version_1_adds_the_ordinal_column_and_its_index()
    {
        _options.HeaderTableName = "MyHeader";

        using var context = CreateContext();
        var upgradeContext = AuditSchemaUpgradeContext.FromModel(DesignTimeModel(context));

        var operations = AuditSchemaUpgrades.Instance.StepFrom(1, upgradeContext);

        Assert.Equal(2, operations.Count);

        var column = Assert.IsType<AddColumnOperation>(operations[0]);
        Assert.Equal("MyHeader", column.Table);
        Assert.Equal(nameof(AuditHeader.Ordinal), column.Name);
        Assert.False(column.IsNullable);
        Assert.Equal(0, column.DefaultValue);

        var index = Assert.IsType<CreateIndexOperation>(operations[1]);
        Assert.Equal("MyHeader", index.Table);
        Assert.Equal("IX_MyHeader_TransactionId_Ordinal", index.Name);
        Assert.Equal
        (
            new[] { nameof(AuditHeader.TransactionId), nameof(AuditHeader.Ordinal) },
            index.Columns
        );
    }



    [Fact]
    public void StepFrom_when_upgrading_from_version_2_widens_ValueType_to_1024()
    {
        _options.DetailTableName = "MyDetail";

        using var context = CreateContext();
        var upgradeContext = AuditSchemaUpgradeContext.FromModel(DesignTimeModel(context));

        var operations = AuditSchemaUpgrades.Instance.StepFrom(2, upgradeContext);

        var alter = Assert.IsType<AlterColumnOperation>(Assert.Single(operations));
        Assert.Equal("MyDetail", alter.Table);
        Assert.Equal(nameof(AuditDetail.ValueType), alter.Name);
        Assert.Equal(1024, alter.MaxLength);
        Assert.False(alter.IsNullable);
        Assert.Equal(256, alter.OldColumn.MaxLength);
        Assert.False(alter.OldColumn.IsNullable);
    }



    [Fact]
    public void StepFrom_when_upgrading_from_version_3_adds_the_nullable_OccurredAtUtc_column()
    {
        _options.HeaderTableName = "MyHeader";
        _options.Schema = "audit";

        using var context = CreateContext();
        var upgradeContext = AuditSchemaUpgradeContext.FromModel(DesignTimeModel(context));

        var add = Assert.IsType<AddColumnOperation>(Assert.Single(AuditSchemaUpgrades.Instance.StepFrom(3, upgradeContext)));

        Assert.Equal
        (
            "audit.MyHeader.OccurredAtUtc DateTime nullable=True precision=6 default=",
            $"{add.Schema}.{add.Table}.{add.Name} {add.ClrType.Name} nullable={add.IsNullable} precision={add.Precision} default={add.DefaultValue}"
        );
    }



    [Fact]
    public void StepFrom_when_upgrading_from_version_3_carries_a_sparse_OccurredAtUtc_onto_the_column()
    {
        using var context = new SparseHeaderContext(_connection, _options);
        var upgradeContext = AuditSchemaUpgradeContext.FromModel(context.GetService<IDesignTimeModel>().Model);

        var add = Assert.IsType<AddColumnOperation>(Assert.Single(AuditSchemaUpgrades.Instance.StepFrom(3, upgradeContext)));

        Assert.True(Assert.IsType<bool>(add[AuditMigrationsOptions.SqlServerSparseAnnotation]));
    }



    [Fact]
    public void StepFrom_when_upgrading_from_version_3_without_sparse_sets_no_sparse_annotation()
    {
        using var context = CreateContext();
        var upgradeContext = AuditSchemaUpgradeContext.FromModel(DesignTimeModel(context));

        var add = Assert.IsType<AddColumnOperation>(Assert.Single(AuditSchemaUpgrades.Instance.StepFrom(3, upgradeContext)));

        Assert.Null(add[AuditMigrationsOptions.SqlServerSparseAnnotation]);
    }



    [Fact]
    public void A_sparse_request_on_a_provider_other_than_SQL_Server_leaves_the_model_without_the_annotation()
    {
        var options = new DbContextOptionsBuilder<AuditMigrationsDbContext>().UseSqlite(_connection).Options;
        using var context = new AuditMigrationsDbContext(options, _options, new AuditMigrationsOptions { SparseOccurredAtUtc = true });

        var property = DesignTimeModel(context).FindEntityType(typeof(AuditHeader))!.FindProperty(nameof(AuditHeader.OccurredAtUtc))!;

        Assert.Null(property.FindAnnotation(AuditMigrationsOptions.SqlServerSparseAnnotation));
    }



    [Fact]
    public void AuditMigrationsDbContext_rejects_null_migrations_options()
    {
        var options = new DbContextOptionsBuilder<AuditMigrationsDbContext>().UseSqlite(_connection).Options;

        var error = Assert.Throws<ArgumentNullException>(() => new AuditMigrationsDbContext(options, _options, null!));

        Assert.Equal("migrationsOptions", error.ParamName);
    }



    /// <summary>
    /// The shipping 3 -> 4 step on a real SQLite database. A version-3 header table is
    /// made by installing and then dropping the column version 4 adds. The rows already
    /// there read <see langword="null"/>, and a new row keeps the value it is given.
    /// </summary>
    [Fact]
    public async Task Upgrading_a_version_3_database_adds_OccurredAtUtc_and_keeps_the_header_rows()
    {
        var versionThree = new StubUpgrades
        (
            currentVersion: 3,
            step: (_, _) => throw new InvalidOperationException("A fresh install requests no step.")
        );
        await using (var install = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(install, versionThree, dryRun: false, CancellationToken.None);
        }

        var oldHeader = Guid.NewGuid();
        await ExecuteScriptAsync
        (
            "ALTER TABLE \"AuditHeader\" DROP COLUMN \"OccurredAtUtc\";" +
            // Version 3 predates AuditSeq (version 5) too.
            "DROP TRIGGER \"AuditHeader_AuditSeq\";" +
            "DROP INDEX \"IX_AuditHeader_AuditSeq\";" +
            "ALTER TABLE \"AuditHeader\" DROP COLUMN \"AuditSeq\";" +
            "INSERT INTO \"AuditHeader\" (\"HeaderId\", \"TransactionId\", \"Ordinal\", \"AuditedAtUtc\", \"UserId\", " +
            "\"EntityType\", \"EntityTable\", \"EntityKey\", \"Operation\") VALUES " +
            $"('{oldHeader.ToString().ToUpperInvariant()}', '{Guid.NewGuid().ToString().ToUpperInvariant()}', 0, '2026-12-20 12:00:00', 'tester', 'Order', 'Orders', '1', 'I');"
        );
        Assert.DoesNotContain(nameof(AuditHeader.OccurredAtUtc), await GetColumnNamesAsync("AuditHeader"));

        await using (var context = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(context, AuditSchemaUpgrades.Instance, dryRun: false, CancellationToken.None);
        }

        var occurred = new DateTime(2026, 12, 1, 8, 30, 0, DateTimeKind.Utc);
        await using (var seed = CreateContext())
        {
            seed.Set<AuditHeader>().Add(new AuditHeader
            {
                HeaderId      = Guid.NewGuid(),
                TransactionId = Guid.NewGuid(),
                AuditedAtUtc  = new DateTime(2026, 12, 21, 12, 0, 0, DateTimeKind.Utc),
                OccurredAtUtc = occurred,
                UserId        = "importer",
                EntityType    = "Order",
                EntityTable   = "Orders",
                EntityKey     = "2",
                Operation     = AuditOperation.Update,
            });
            await seed.SaveChangesAsync();
        }

        await using var verify = CreateContext();
        var times = await verify.Set<AuditHeader>().AsNoTracking().OrderBy(h => h.EntityKey).Select(h => h.OccurredAtUtc).ToListAsync();
        Assert.Equal(AuditSchemaConstants.LatestSchemaVersion, await ReadVersionAsync());
        Assert.Equal(new DateTime?[] { null, occurred }, times);
    }



    /// <summary>
    /// The shipping 2 -> 3 step on a real SQLite database. SQLite cannot alter a
    /// column, so EF rebuilds the detail table from the current model; the rows
    /// already there must survive the rebuild and keep their link to the header.
    /// </summary>
    [Fact]
    public async Task Upgrading_a_version_2_database_records_version_3_and_keeps_the_detail_rows()
    {
        var versionTwo = new StubUpgrades
        (
            currentVersion: 2,
            step: (_, _) => throw new InvalidOperationException("A fresh install requests no step.")
        );

        await using (var install = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(install, versionTwo, dryRun: false, CancellationToken.None);
        }

        var headerId = Guid.NewGuid();
        await using (var seed = CreateContext())
        {
            seed.Set<AuditHeader>().Add(new AuditHeader
            {
                HeaderId      = headerId,
                TransactionId = Guid.NewGuid(),
                AuditedAtUtc  = new DateTime(2026, 12, 20, 12, 0, 0, DateTimeKind.Utc),
                UserId        = "tester",
                EntityType    = "Order",
                EntityTable   = "Orders",
                EntityKey     = "1",
                Operation     = AuditOperation.Insert,
                Details =
                {
                    new AuditDetail
                    {
                        ColumnName = "Status",
                        ValueText  = "Open",
                        ValueType  = "Enum:Shop.OrderStatus, Shop",
                    },
                },
            });
            await seed.SaveChangesAsync();
        }

        // Stops at 3: the install above used today's model, which already has version 4's
        // column, so the shipping 3 -> 4 step would add it a second time.
        var upToThree = new StubUpgrades(currentVersion: 3, step: AuditSchemaUpgrades.Instance.StepFrom);
        await using (var context = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(context, upToThree, dryRun: false, CancellationToken.None);
        }

        Assert.Equal(3, await ReadVersionAsync());

        await using var verify = CreateContext();
        var detail = await verify.Set<AuditDetail>().AsNoTracking().SingleAsync();
        Assert.Equal(headerId, detail.HeaderId);
        Assert.Equal("Enum:Shop.OrderStatus, Shop", detail.ValueType);
    }



    /// <summary>
    /// EF truncates an index name longer than the provider's identifier limit
    /// (64 on MySQL), so a step that rebuilt the conventional name would ask for
    /// a name the database rejects. A 40-character header table gives a
    /// 65-character conventional name; the step must use the model's name.
    /// </summary>
    [Fact]
    public void StepFrom_when_the_conventional_index_name_exceeds_the_identifier_limit_uses_the_model_name()
    {
        var header = new string('H', 40);
        using var context = new IdentifierLimitContext(_connection, _options, header, maxIdentifierLength: 64);
        var model = context.GetService<IDesignTimeModel>().Model;

        var operations = AuditSchemaUpgrades.Instance.StepFrom(1, AuditSchemaUpgradeContext.FromModel(model));

        var index = Assert.IsType<CreateIndexOperation>(operations[1]);
        var expected = model.FindEntityType(typeof(AuditHeader))!
            .GetIndexes()
            .Single(i => i.Properties.Any(p => string.Equals(p.Name, nameof(AuditHeader.Ordinal), StringComparison.Ordinal)))
            .GetDatabaseName();

        Assert.Equal(expected, index.Name);
        Assert.True
        (
            index.Name.Length <= 64,
            $"Index name '{index.Name}' is {index.Name.Length} characters."
        );
    }



    [Fact]
    public void StepFrom_when_the_model_has_no_ordinal_index_throws()
    {
        using var context = new NoOrdinalIndexContext(_connection, _options);
        var upgradeContext = AuditSchemaUpgradeContext.FromModel(context.GetService<IDesignTimeModel>().Model);

        var exception = Assert.Throws<InvalidOperationException>(
            () => AuditSchemaUpgrades.Instance.StepFrom(1, upgradeContext));

        Assert.Contains("(TransactionId, Ordinal)", exception.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void StepFrom_when_context_is_null_throws()
    {
        Assert.Throws<ArgumentNullException>(
            () => AuditSchemaUpgrades.Instance.StepFrom(1, context: null!));
    }



    /// <summary>
    /// Fails the moment <see cref="AuditSchemaConstants.LatestSchemaVersion"/>
    /// is raised without the matching arm being added to
    /// <see cref="AuditSchemaUpgrades.StepFrom"/>.
    /// </summary>
    [Fact]
    public void Every_version_below_current_has_an_upgrade_step()
    {
        using var context = CreateContext();
        var upgradeContext = AuditSchemaUpgradeContext.FromModel(DesignTimeModel(context));

        // Read the bound off the instance rather than the const, so the loop
        // stays honest if the version moves.
        var currentVersion = AuditSchemaUpgrades.Instance.CurrentVersion;

        Assert.Equal(AuditSchemaConstants.LatestSchemaVersion, currentVersion);

        AssertEveryVersionBelowCurrentHasAStep(AuditSchemaUpgrades.Instance, upgradeContext);
    }



    /// <summary>
    /// The guard above only proves the shipping steps are complete. This runs the
    /// same check against a stub that claims three versions and supplies a step
    /// for each, which exercises the loop and proves it accepts a complete set.
    /// </summary>
    [Fact]
    public void The_version_coverage_guard_accepts_a_complete_set_of_steps()
    {
        using var context = CreateContext();
        var upgradeContext = AuditSchemaUpgradeContext.FromModel(DesignTimeModel(context));

        var upgrades = new StubUpgrades(
            currentVersion: 3,
            step: (_, ctx) => new[] { AddNullableLongColumn(ctx.HeaderTable, ctx.Schema, AddedColumn) });

        AssertEveryVersionBelowCurrentHasAStep(upgrades, upgradeContext);

        // Both intermediate versions were asked for, so the loop really ran
        // rather than passing by being skipped.
        Assert.Equal(new[] { 1, 2 }, upgrades.RequestedVersions);
    }



    /// <summary>
    /// The other half: the guard must fail when a version in range has no step.
    /// Without this, a vacuous loop and a broken loop look identical.
    /// </summary>
    [Fact]
    public void The_version_coverage_guard_rejects_a_version_with_no_step()
    {
        using var context = CreateContext();
        var upgradeContext = AuditSchemaUpgradeContext.FromModel(DesignTimeModel(context));

        var upgrades = new StubUpgrades(
            currentVersion: 3,
            step: (fromVersion, ctx) => fromVersion == 1
                ? new[] { AddNullableLongColumn(ctx.HeaderTable, ctx.Schema, AddedColumn) }
                : Array.Empty<MigrationOperation>());

        Assert.ThrowsAny<XunitException>
        (
            () => AssertEveryVersionBelowCurrentHasAStep(upgrades, upgradeContext)
        );
    }



    /// <summary>
    /// Every version below <paramref name="upgrades"/>'s current version must
    /// return at least one operation. Extracted so the same check can be run
    /// against both the shipping steps and a stub.
    /// </summary>
    private static void AssertEveryVersionBelowCurrentHasAStep
    (
        IAuditSchemaUpgrades upgrades,
        AuditSchemaUpgradeContext context
    )
    {
        for (var version = 1; version < upgrades.CurrentVersion; version++)
        {
            var operations = upgrades.StepFrom(version, context);

            Assert.NotEmpty(operations);
        }
    }



    [Fact]
    public void FromModel_reads_the_table_and_schema_names_out_of_the_model()
    {
        _options.Schema          = "audit";
        _options.HeaderTableName = "MyHeader";
        _options.DetailTableName = "MyDetail";

        using var context = CreateContext();

        var upgradeContext = AuditSchemaUpgradeContext.FromModel(DesignTimeModel(context));

        Assert.Equal("MyHeader", upgradeContext.HeaderTable);
        Assert.Equal("MyDetail", upgradeContext.DetailTable);
        Assert.Equal("audit", upgradeContext.Schema);
    }



    [Fact]
    public void FromModel_when_model_is_null_throws()
    {
        Assert.Throws<ArgumentNullException>(() => AuditSchemaUpgradeContext.FromModel(model: null!));
    }



    [Fact]
    public void FromModel_when_the_model_has_no_audit_entities_throws()
    {
        using var context = new NoAuditEntitiesContext(_connection);

        var exception = Assert.Throws<InvalidOperationException>(
            () => AuditSchemaUpgradeContext.FromModel(context.GetService<IDesignTimeModel>().Model));

        Assert.Contains("ApplyAuditing", exception.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void FromModel_when_the_audit_entities_map_to_no_table_throws()
    {
        using var context = new UnmappedAuditEntitiesContext(_connection, _options);

        var exception = Assert.Throws<InvalidOperationException>(
            () => AuditSchemaUpgradeContext.FromModel(context.GetService<IDesignTimeModel>().Model));

        Assert.Contains("no table", exception.Message, StringComparison.Ordinal);
    }



    /// <summary>A model that was never run through <c>ApplyAuditing</c>.</summary>
    private sealed class NoAuditEntitiesContext : DbContext
    {
        private readonly SqliteConnection _connection;



        public NoAuditEntitiesContext(SqliteConnection connection)
        {
            _connection = connection;
        }



        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseSqlite(_connection);
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<AuditSchemaVersion>().HasKey(v => v.Id);
        }
    }



    /// <summary>Audit entities present but mapped to no table.</summary>
    private sealed class UnmappedAuditEntitiesContext : DbContext
    {
        private readonly SqliteConnection _connection;
        private readonly AuditOptions _options;



        public UnmappedAuditEntitiesContext(SqliteConnection connection, AuditOptions options)
        {
            _connection = connection;
            _options    = options;
        }



        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseSqlite(_connection);
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyAuditing(_options);
            modelBuilder.Entity<AuditHeader>().ToTable((string?)null);
            modelBuilder.Entity<AuditDetail>().ToTable((string?)null);
        }
    }



    /// <summary>The audit model with a provider identifier limit and a custom header table.</summary>
    private sealed class IdentifierLimitContext : DbContext
    {
        private readonly SqliteConnection _connection;
        private readonly AuditOptions _options;
        private readonly int _maxIdentifierLength;



        public IdentifierLimitContext(SqliteConnection connection, AuditOptions options, string headerTable, int maxIdentifierLength)
        {
            _connection          = connection;
            _options             = new AuditOptions
            {
                HeaderTableName     = headerTable,
                ValueSerializer     = options.ValueSerializer,
                EntityKeySerializer = options.EntityKeySerializer,
            };
            _maxIdentifierLength = maxIdentifierLength;
        }



        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseSqlite(_connection);
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyAuditing(_options);
            modelBuilder.Model.SetMaxIdentifierLength(_maxIdentifierLength);
        }
    }



    /// <summary>The audit model with its (TransactionId, Ordinal) index removed.</summary>
    private sealed class NoOrdinalIndexContext : DbContext
    {
        private readonly SqliteConnection _connection;
        private readonly AuditOptions _options;



        public NoOrdinalIndexContext(SqliteConnection connection, AuditOptions options)
        {
            _connection = connection;
            _options    = options;
        }



        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseSqlite(_connection);
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyAuditing(_options);

            var header = modelBuilder.Entity<AuditHeader>().Metadata;
            header.RemoveIndex(header.GetIndexes().Single(i => i.Properties.Any(p => string.Equals(p.Name, nameof(AuditHeader.Ordinal), StringComparison.Ordinal))));
        }
    }



    /// <summary>
    /// The audit model with <c>OccurredAtUtc</c> marked sparse, as
    /// <see cref="AuditMigrationsDbContext"/> marks it on SQL Server (#567).
    /// </summary>
    private sealed class SparseHeaderContext : DbContext
    {
        private readonly SqliteConnection _connection;
        private readonly AuditOptions _options;



        public SparseHeaderContext(SqliteConnection connection, AuditOptions options)
        {
            _connection = connection;
            _options    = options;
        }



        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseSqlite(_connection);
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyAuditing(_options);
            modelBuilder
                .Entity<AuditHeader>()
                .Property(h => h.OccurredAtUtc)
                .HasAnnotation(AuditMigrationsOptions.SqlServerSparseAnnotation, value: true);
        }
    }



    private static IModel DesignTimeModel(AuditMigrationsDbContext context)
    {
        return context.GetService<IDesignTimeModel>().Model;
    }
}
#endif
