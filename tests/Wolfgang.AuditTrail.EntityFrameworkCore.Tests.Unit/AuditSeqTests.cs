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
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Schema;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// #571: <see cref="AuditHeader.AuditSeq"/>, the insert order the database assigns. Runs
/// against in-memory SQLite (the trigger path); the SQL Server and PostgreSQL model and
/// upgrade SQL are checked here as text, and against real databases in the schema
/// integration tests.
/// </summary>
public sealed class AuditSeqTests : IDisposable
{
    private readonly SqliteConnection _connection = new("DataSource=:memory:");



    public AuditSeqTests()
    {
        _connection.Open();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Fact]
    public async Task A_fresh_install_numbers_rows_in_insert_order_through_the_trigger()
    {
        await using (var install = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(install);
        }

        var saved = new[] { Header(day: 3), Header(day: 1), Header(day: 2) };
        await using (var context = CreateContext())
        {
            foreach (var header in saved)
            {
                context.Add(header);
                await context.SaveChangesAsync();
            }
        }

        Assert.Equal
        (
            "1,2,3 | 0,0,0",
            $"{string.Join(",", await SeqInOrderAsync(saved))} | {string.Join(",", saved.Select(h => h.AuditSeq))}"
        );
    }



    [Fact]
    public async Task Upgrading_from_version_4_numbers_existing_rows_by_time_and_new_rows_after_them()
    {
        await InstallVersion4Async();
        var old = new[] { Header(day: 3), Header(day: 1), Header(day: 2) };
        foreach (var header in old)
        {
            await ExecuteAsync
            (
                "INSERT INTO \"AuditHeader\" (\"HeaderId\", \"TransactionId\", \"Ordinal\", \"AuditedAtUtc\", \"UserId\", \"EntityType\", \"EntityTable\", \"EntityKey\", \"Operation\") VALUES " +
                $"('{header.HeaderId.ToString().ToUpperInvariant()}', '{header.TransactionId.ToString().ToUpperInvariant()}', 0, '{header.AuditedAtUtc:yyyy-MM-dd HH:mm:ss}', 'u', 'T', 'T', '1', 'I');"
            );
        }

        await using (var context = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(context);
        }

        var added = Header(day: 0);
        await using (var context = CreateContext())
        {
            context.Add(added);
            await context.SaveChangesAsync();
        }

        Assert.Equal
        (
            "3,1,2,4 | 5",
            $"{string.Join(",", await SeqInOrderAsync(old.Append(added)))} | {await InstalledVersionAsync()}"
        );
    }



    [Fact]
    public async Task Tables_created_outside_the_migrator_are_numbered_by_the_next_migrate()
    {
        await using (var create = CreateContext())
        {
            await create.Database.EnsureCreatedAsync();
            create.Add(new AuditSchemaVersion { Version = AuditSchemaConstants.LatestSchemaVersion });
            await create.SaveChangesAsync();
        }

        List<AuditHeader> rows = [Header(day: 2), Header(day: 1)];
        await using (var context = CreateContext())
        {
            context.AddRange(rows);
            await context.SaveChangesAsync();
        }

        var before = await SeqInOrderAsync(rows);
        await using (var context = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(context);
        }

        var after = await SeqInOrderAsync(rows);
        await using (var context = CreateContext())
        {
            Assert.Equal(string.Empty, await AuditSchemaMigrator.RunAsync(context, dryRun: true));
        }

        Assert.Equal("0,0 -> 2,1", $"{string.Join(",", before)} -> {string.Join(",", after)}");
    }



    [Fact]
    public void Without_a_provider_marker_the_model_gives_AuditSeq_a_zero_default_and_a_plain_index()
    {
        var header = BuildHeader(marker: null, schema: null);
        var property = header.FindProperty(nameof(AuditHeader.AuditSeq))!;

        Assert.Equal
        (
            "OnAdd 0 False",
            $"{property.ValueGenerated} {property.GetDefaultValue()} {SeqIndex(header).IsUnique}"
        );
    }



    [Fact]
    public void On_PostgreSQL_the_model_leaves_AuditSeq_to_the_identity_column_with_a_unique_index()
    {
        var header = BuildHeader(ModelBuilderExtensions.NpgsqlModelMarker, schema: null);
        var property = header.FindProperty(nameof(AuditHeader.AuditSeq))!;

        Assert.Equal
        (
            "OnAdd no-default True",
            $"{property.ValueGenerated} {(property.FindAnnotation("Relational:DefaultValue") is null ? "no-default" : "default")} {SeqIndex(header).IsUnique}"
        );
    }



    [Theory]
    [InlineData(null, "NEXT VALUE FOR [AuditHeader_AuditSeq]")]
    [InlineData("au]dit", "NEXT VALUE FOR [au]]dit].[AuditHeader_AuditSeq]")]
    public void On_SQL_Server_the_model_numbers_AuditSeq_from_a_sequence_and_clusters_on_it(string? schema, string defaultSql)
    {
        var header = BuildHeader(ModelBuilderExtensions.SqlServerModelMarker, schema);
        var index = SeqIndex(header);

        Assert.Equal
        (
            $"{defaultSql} True True 100 False AuditHeader_AuditSeq",
            string.Join
            (
                " ",
                header.FindProperty(nameof(AuditHeader.AuditSeq))!.GetDefaultValueSql(),
                index.IsUnique,
                index["SqlServer:Clustered"],
                index["SqlServer:FillFactor"],
                header.FindPrimaryKey()!["SqlServer:Clustered"],
                header.Model.GetSequences().Single().Name
            )
        );
    }



    [Fact]
    public void The_SQL_Server_upgrade_numbers_rows_then_adds_a_sequence_default_and_a_unique_index()
    {
        var sql = Statements("Microsoft.EntityFrameworkCore.SqlServer");

        Assert.Collection
        (
            sql,
            s => Assert.StartsWith("ALTER TABLE \"AuditHeader\" ADD \"AuditSeq\" bigint NULL", s, StringComparison.Ordinal),
            s => Assert.StartsWith("EXEC(N'WITH numbered AS (SELECT \"AuditSeq\", ROW_NUMBER() OVER (ORDER BY \"AuditedAtUtc\", \"TransactionId\", \"Ordinal\")", s, StringComparison.Ordinal),
            s => Assert.Contains("N''CREATE SEQUENCE [AuditHeader_AuditSeq] AS bigint START WITH '' + CAST(@start AS nvarchar(20)) + N'';''; EXEC(@create);');", s, StringComparison.Ordinal),
            s => Assert.EndsWith("DEFAULT (NEXT VALUE FOR [AuditHeader_AuditSeq]) FOR \"AuditSeq\";');", s, StringComparison.Ordinal),
            s => Assert.EndsWith("ALTER COLUMN \"AuditSeq\" bigint NOT NULL;');", s, StringComparison.Ordinal),
            s => Assert.StartsWith("EXEC(N'CREATE UNIQUE NONCLUSTERED INDEX \"IX_AuditHeader_AuditSeq\"", s, StringComparison.Ordinal)
        );
    }



    [Fact]
    public void The_PostgreSQL_upgrade_numbers_rows_then_turns_the_column_into_an_identity()
    {
        var sql = Statements("Npgsql.EntityFrameworkCore.PostgreSQL");

        Assert.Collection
        (
            sql,
            s => Assert.StartsWith("ALTER TABLE \"AuditHeader\" ADD COLUMN \"AuditSeq\" bigint;", s, StringComparison.Ordinal),
            s => Assert.Contains("ROW_NUMBER() OVER (ORDER BY \"AuditedAtUtc\", \"TransactionId\", \"Ordinal\")", s, StringComparison.Ordinal),
            s => Assert.EndsWith("SET NOT NULL;", s, StringComparison.Ordinal),
            s => Assert.EndsWith("ADD GENERATED BY DEFAULT AS IDENTITY;", s, StringComparison.Ordinal),
            s => Assert.StartsWith("SELECT setval(pg_get_serial_sequence('\"AuditHeader\"', 'AuditSeq')", s, StringComparison.Ordinal),
            s => Assert.StartsWith("CREATE UNIQUE INDEX \"IX_AuditHeader_AuditSeq\"", s, StringComparison.Ordinal)
        );
    }



    [Fact]
    public void The_provider_specific_upgrades_need_the_SQL_generation_helper()
    {
        using var context = CreateContext();
        var upgrade = AuditSchemaUpgradeContext.FromModel(context.GetService<IDesignTimeModel>().Model, "Microsoft.EntityFrameworkCore.SqlServer");

        var error = Assert.Throws<InvalidOperationException>(() => AuditSchemaUpgrades.Instance.StepFrom(4, upgrade));

        Assert.Contains("SQL generation helper", error.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void The_upgrade_needs_the_model_AuditSeq_index()
    {
        var builder = new ModelBuilder();
        builder.ApplyAuditing(new AuditOptions());
        var header = builder.Model.FindEntityType(typeof(AuditHeader))!;
        header.RemoveIndex(header.GetIndexes().Single(i => string.Equals(i.Properties[0].Name, nameof(AuditHeader.AuditSeq), StringComparison.Ordinal)));
        var upgrade = AuditSchemaUpgradeContext.FromModel((IModel)builder.Model);

        var error = Assert.Throws<InvalidOperationException>(() => AuditSchemaUpgrades.Instance.StepFrom(4, upgrade));

        Assert.Contains("no AuditSeq index", error.Message, StringComparison.Ordinal);
    }



    private AuditMigrationsDbContext CreateContext()
        => new(new DbContextOptionsBuilder<AuditMigrationsDbContext>().UseSqlite(_connection).Options, new AuditOptions());



    private string[] Statements(string provider)
    {
        using var context = CreateContext();
        var upgrade = AuditSchemaUpgradeContext.FromModel
        (
            context.GetService<IDesignTimeModel>().Model,
            provider,
            context.GetService<ISqlGenerationHelper>()
        );

        return AuditSchemaUpgrades.Instance
            .StepFrom(4, upgrade)
            .Cast<SqlOperation>()
            .Select(o => o.Sql)
            .ToArray();
    }



    private static IMutableEntityType BuildHeader(string? marker, string? schema)
    {
        var builder = new ModelBuilder();
        if (marker is not null)
        {
            builder.Model.SetAnnotation(marker, "provider default");
        }

        builder.ApplyAuditing(new AuditOptions { Schema = schema });
        return builder.Model.FindEntityType(typeof(AuditHeader))!;
    }



    private static IMutableIndex SeqIndex(IMutableEntityType header)
        => header.GetIndexes().Single(i => i.Properties.Count == 1 && string.Equals(i.Properties[0].Name, nameof(AuditHeader.AuditSeq), StringComparison.Ordinal));



    private static AuditHeader Header(int day)
        => new()
        {
            HeaderId      = Guid.NewGuid(),
            TransactionId = Guid.NewGuid(),
            AuditedAtUtc  = new DateTime(2026, 12, 10 + day, 12, 0, 0, DateTimeKind.Utc),
            UserId        = "u",
            EntityType    = "T",
            EntityTable   = "T",
            EntityKey     = "1",
            Operation     = AuditOperation.Insert,
        };



    // Version 4 as it shipped: the current model installed by a migrator pinned at 4, then
    // everything version 5 added taken away again.
    private async Task InstallVersion4Async()
    {
        var pinned = new PinnedUpgrades(4);
        await using (var install = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(install, pinned, dryRun: false, CancellationToken.None);
        }

        Assert.Empty(pinned.StepFrom(4, null!));

        await ExecuteAsync
        (
            "DROP TRIGGER \"AuditHeader_AuditSeq\";" +
            "DROP INDEX \"IX_AuditHeader_AuditSeq\";" +
            "ALTER TABLE \"AuditHeader\" DROP COLUMN \"AuditSeq\";"
        );
    }



    private async Task<List<long>> SeqInOrderAsync(IEnumerable<AuditHeader> headers)
    {
        await using var context = CreateContext();
        var stored = await context.Set<AuditHeader>().AsNoTracking().ToDictionaryAsync(h => h.HeaderId, h => h.AuditSeq);
        return headers.Select(h => stored[h.HeaderId]).ToList();
    }



    private async Task<int> InstalledVersionAsync()
    {
        await using var context = CreateContext();
        return (await context.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync()).Version;
    }



    private async Task ExecuteAsync(string sql)
    {
        await using var command = _connection.CreateCommand();
        command.CommandText = sql;
        await command.ExecuteNonQueryAsync();
    }



    private sealed class PinnedUpgrades : IAuditSchemaUpgrades
    {
        public PinnedUpgrades(int version)
        {
            CurrentVersion = version;
        }



        public int CurrentVersion { get; }



        // A fresh install requests no step; the empty list is only ever read by the assertion
        // that proves the install did not need one.
        public IReadOnlyList<MigrationOperation> StepFrom(int fromVersion, AuditSchemaUpgradeContext context)
            => Array.Empty<MigrationOperation>();
    }
}
#endif
