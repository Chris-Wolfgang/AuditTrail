using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail;
using Wolfgang.AuditTrail.EntityFrameworkCore.Schema.Tests.Integration.TestSupport;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Schema;
using Wolfgang.AuditTrail.Serializers;
using Xunit;

namespace Wolfgang.AuditTrail.EntityFrameworkCore.Schema.Tests.Integration;



/// <summary>
/// Shared facts that <see cref="AuditSchemaMigrator"/> must satisfy on every
/// relational provider. Each concrete subclass binds the same body to a
/// provider-specific <see cref="ISchemaProviderFixture"/> via xunit's
/// <see cref="IClassFixture{TFixture}"/>.
/// </summary>
public abstract class AuditSchemaMigratorIntegrationTestsBase
{
    private readonly ISchemaProviderFixture _fixture;



    protected AuditSchemaMigratorIntegrationTestsBase(ISchemaProviderFixture fixture)
    {
        _fixture = fixture ?? throw new ArgumentNullException(nameof(fixture));
    }



    /// <summary>
    /// True when <paramref name="table"/> sits in the schema the custom-naming
    /// test asked for, or unconditionally on providers that have no schema
    /// namespace to place it in.
    /// </summary>
    private bool InCustomSchema(TableInfo table)
    {
        return _fixture.CustomSchema is null
            || string.Equals(table.Schema, _fixture.CustomSchema, StringComparison.Ordinal);
    }



    protected static AuditOptions BuildOptions(string? schema = null, string? header = null, string? detail = null) => new()
    {
        Schema              = schema,
        HeaderTableName     = header ?? "AuditHeader",
        DetailTableName     = detail ?? "AuditDetail",
        ValueSerializer     = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };



    /// <summary>
    /// Starts several runs at once against one empty database and asserts that every one of
    /// them succeeds and one version row is recorded (#722). Not a shared fact: it needs
    /// transactional DDL, which MySQL and MariaDB do not have.
    /// </summary>
    /// <param name="configure">Points a context at the connection string it is given.</param>
    protected async Task AssertConcurrentRunsAllSucceedAsync
    (
        Func<string, DbContextOptions<AuditMigrationsDbContext>> configure
    )
    {
        ArgumentNullException.ThrowIfNull(configure);

        // Several rounds, because one round can finish without the runs overlapping.
        for (var round = 0; round < 5; round++)
        {
            await using var context = await _fixture.CreateContextAsync(BuildOptions());
            var contextOptions = configure(context.Database.GetConnectionString()!);

            await Task.WhenAll(Enumerable.Range(0, 4).Select(_ => Task.Run(async () =>
            {
                await using var other = new AuditMigrationsDbContext(contextOptions, BuildOptions());
                await AuditSchemaMigrator.RunAsync(other);
            })));

            var version = await context.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync();
            Assert.Equal(AuditSchemaConstants.LatestSchemaVersion, version.Version);
        }
    }



    [Fact]
    public void ProviderName_when_read_names_the_provider_under_test()
    {
        Assert.False
        (
            string.IsNullOrWhiteSpace(_fixture.ProviderName)
        );
    }



    [Fact]
    public async Task RunAsync_on_fresh_database_creates_audit_tables_and_stamps_version()
    {
        var options = BuildOptions();
        await using var context = await _fixture.CreateContextAsync(options);

        await AuditSchemaMigrator.RunAsync(context);

        var tables = await _fixture.ListTablesAsync(schema: null);
        Assert.Contains(tables, t => string.Equals(t.Name, "AuditHeader", StringComparison.Ordinal));
        Assert.Contains(tables, t => string.Equals(t.Name, "AuditDetail", StringComparison.Ordinal));
        Assert.Contains(tables, t => string.Equals(t.Name, AuditSchemaConstants.VersionTableName, StringComparison.Ordinal));

        var version = await context.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync();
        Assert.Equal(AuditSchemaConstants.LatestSchemaVersion, version.Version);
    }



    /// <summary>
    /// Asserts the audit tables land under the names the consumer configured.
    /// On providers with no schema namespace of their own (MySQL, where the
    /// schema is the database) <see cref="ISchemaProviderFixture.CustomSchema"/>
    /// is <c>null</c> and only the table names are asserted.
    /// </summary>
    [Fact]
    public async Task RunAsync_honors_custom_schema_and_table_names()
    {
        var options = BuildOptions(
            schema: _fixture.CustomSchema,
            header: "CustomHeader",
            detail: "CustomDetail");

        await using var context = await _fixture.CreateContextAsync(options);

        await AuditSchemaMigrator.RunAsync(context);

        var tables = await _fixture.ListTablesAsync(_fixture.CustomSchema);
        Assert.Contains(tables, t => InCustomSchema(t) && string.Equals(t.Name, "CustomHeader", StringComparison.Ordinal));
        Assert.Contains(tables, t => InCustomSchema(t) && string.Equals(t.Name, "CustomDetail", StringComparison.Ordinal));
        Assert.Contains(tables, t => InCustomSchema(t) && string.Equals(t.Name, AuditSchemaConstants.VersionTableName, StringComparison.Ordinal));

        // And no spurious AuditHeader/AuditDetail under any schema.
        Assert.DoesNotContain(tables, t => string.Equals(t.Name, "AuditHeader", StringComparison.Ordinal));
        Assert.DoesNotContain(tables, t => string.Equals(t.Name, "AuditDetail", StringComparison.Ordinal));
    }



    [Fact]
    public async Task RunAsync_is_idempotent_when_called_twice()
    {
        var options = BuildOptions();
        await using var context = await _fixture.CreateContextAsync(options);

        await AuditSchemaMigrator.RunAsync(context);
        // If the migrator tried to re-run the CREATE TABLEs it would throw
        // (object already exists). A clean no-op proves the version-check
        // early-out works on the real provider.
        await AuditSchemaMigrator.RunAsync(context);

        var version = await context.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync();
        Assert.Equal(AuditSchemaConstants.LatestSchemaVersion, version.Version);
    }



    [Fact]
    public async Task RunAsync_dryRun_returns_script_without_creating_tables()
    {
        var options = BuildOptions();
        await using var context = await _fixture.CreateContextAsync(options);

        var script = await AuditSchemaMigrator.RunAsync(context, dryRun: true);

        Assert.False(string.IsNullOrWhiteSpace(script));
        Assert.Contains("AuditHeader", script, StringComparison.Ordinal);
        Assert.Contains("AuditDetail", script, StringComparison.Ordinal);

        var tables = await _fixture.ListTablesAsync(schema: null);
        Assert.DoesNotContain(tables, t => string.Equals(t.Name, "AuditHeader", StringComparison.Ordinal));
        Assert.DoesNotContain(tables, t => string.Equals(t.Name, "AuditDetail", StringComparison.Ordinal));
        Assert.DoesNotContain(tables, t => string.Equals(t.Name, AuditSchemaConstants.VersionTableName, StringComparison.Ordinal));
    }



    /// <summary>
    /// The script a dry run prints, applied by hand to an empty database, leaves it at the
    /// current schema version.
    /// </summary>
    [Fact]
    public async Task Applying_the_dry_run_install_script_leaves_the_schema_current()
    {
        await using var context = await _fixture.CreateContextAsync(BuildOptions());

        var script = await AuditSchemaMigrator.RunAsync(context, dryRun: true);
        await ExecuteWholeScriptAsync(context, script);

        var version = await context.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync();
        Assert.Equal(AuditSchemaConstants.LatestSchemaVersion, version.Version);
        Assert.Equal(string.Empty, await AuditSchemaMigrator.RunAsync(context, dryRun: true));
    }



    [Fact]
    public async Task Applying_the_dry_run_upgrade_script_records_the_current_version()
    {
        await using var context = await _fixture.CreateContextAsync(BuildOptions());
        await FrozenInstallScripts.ReplayAsync(context, version: 1, _fixture.ProviderName);

        var script = await AuditSchemaMigrator.RunAsync(context, dryRun: true);
        await ExecuteWholeScriptAsync(context, script);

        var version = await context.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync();
        Assert.Equal(AuditSchemaConstants.LatestSchemaVersion, version.Version);
        Assert.Equal(string.Empty, await AuditSchemaMigrator.RunAsync(context, dryRun: true));
    }



    /// <summary>
    /// Runs a dry-run script the way a DBA applies the file: the whole text as one
    /// batch, not split into statements.
    /// </summary>
    private static async Task ExecuteWholeScriptAsync(AuditMigrationsDbContext context, string script)
    {
#pragma warning disable EF1002 // The SQL is the migrator's own dry-run output, not user input.
        await context.Database.ExecuteSqlRawAsync(script);
#pragma warning restore EF1002
    }



    /// <summary>
    /// The convergence guarantee: a database that was installed at version 1
    /// and upgraded step by step must end up with exactly the schema a fresh
    /// install of the current version produces.
    /// </summary>
    /// <remarks>
    /// <para>
    /// This is what keeps the explicit upgrade steps in
    /// <see cref="AuditSchemaUpgrades"/> honest. Install is a model diff, so the
    /// model defines the current shape; an upgrade step is hand-written, so
    /// nothing else checks that its column type, default, or index name agrees
    /// with what the model would have produced. Here both paths are run against
    /// a real database on this provider and their schemas are compared after
    /// scaffolding, so a step that drifts from the model -- on any provider, in
    /// any facet the DDL carries -- fails this fact.
    /// </para>
    /// <para>
    /// The version-1 database comes from <see cref="FrozenInstallScripts"/>,
    /// the DDL the version-1 build actually emitted, not from a reconstruction.
    /// The library installs its latest version, so the fact proves the whole
    /// upgrade chain from version 1 converges on a fresh install; the replay itself is also
    /// what validates the frozen script in the first place.
    /// </para>
    /// </remarks>
    [Fact]
    public async Task RunAsync_on_a_replayed_v1_database_converges_on_a_fresh_install()
    {
        var options = BuildOptions();

        await using var fresh = await _fixture.CreateContextAsync(options);
        await AuditSchemaMigrator.RunAsync(fresh);
        var freshSchema = DatabaseSchemaText.Describe(fresh, _fixture.DesignTimeServices);

        await using var upgraded = await _fixture.CreateContextAsync(options);
        await FrozenInstallScripts.ReplayAsync(upgraded, version: 1, _fixture.ProviderName);
        await AuditSchemaMigrator.RunAsync(upgraded);
        var upgradedSchema = DatabaseSchemaText.Describe(upgraded, _fixture.DesignTimeServices);

        Assert.Contains("table AuditHeader", freshSchema, StringComparison.Ordinal);
        Assert.Equal(freshSchema, upgradedSchema);

        var version = await upgraded.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync();
        Assert.Equal(AuditSchemaConstants.LatestSchemaVersion, version.Version);
    }



    /// <summary>
    /// The case a fresh-database test can never cover: an existing install,
    /// with rows in it, taken forward a version. Asserts the table really was
    /// altered and that the data survived, rather than trusting the version row.
    /// </summary>
    /// <remarks>
    /// The step comes from <see cref="StubSchemaUpgrades"/>, so the test does not depend on
    /// which schema versions the library ships. Everything it drives is production
    /// code, including the provider's own migrations SQL generator.
    /// </remarks>
    [Fact]
    public async Task RunAsync_upgrades_a_populated_database_and_preserves_its_rows()
    {
        const string addedColumn = "SequenceNumber";

        var options = BuildOptions();
        await using var context = await _fixture.CreateContextAsync(options);

        await StubSchemaUpgrades.InstallVersionOneAsync(context);

        var headerId = Guid.NewGuid();
        context.Set<AuditHeader>().Add(new AuditHeader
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
        await context.SaveChangesAsync();
        context.ChangeTracker.Clear();

        var upgrades = new StubSchemaUpgrades(
            currentVersion: 2,
            step: (_, ctx) => StubSchemaUpgrades.AddHeaderColumn(ctx, addedColumn));

        await AuditSchemaMigrator.RunAsync(context, upgrades, dryRun: false, CancellationToken.None);

        var columns = await _fixture.ListColumnsAsync(schema: null, table: "AuditHeader");
        Assert.Contains(addedColumn, columns, StringComparer.Ordinal);

        context.ChangeTracker.Clear();

        var header = await context.Set<AuditHeader>().AsNoTracking().SingleAsync();
        Assert.Equal(headerId, header.HeaderId);
        Assert.Equal("tester", header.UserId);

        var detail = await context.Set<AuditDetail>().AsNoTracking().SingleAsync();
        Assert.Equal("Total", detail.ColumnName);
        Assert.Equal(headerId, detail.HeaderId);

        var version = await context.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync();
        Assert.Equal(2, version.Version);
    }



    /// <summary>
    /// The shipping version 1 to 2 step, run by the shipping migrator against a
    /// populated database in the shape version 1 installed. With custom names the
    /// header table is 40 characters, which makes EF's conventional name for the
    /// (TransactionId, Ordinal) index longer than MySQL's 64-character and
    /// PostgreSQL's 63-character identifier limits.
    /// </summary>
    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task RunAsync_upgrades_a_populated_version_1_database_to_the_current_schema(bool customNames)
    {
        var schema  = customNames ? _fixture.CustomSchema : null;
        var header  = customNames ? "AuditHeader" + new string('X', 29) : "AuditHeader";
        var detail  = customNames ? "CustomAuditDetail" : "AuditDetail";
        var options = BuildOptions(schema, header, detail);
        await using var context = await _fixture.CreateContextAsync(options);

        await StubSchemaUpgrades.InstallVersionOneAsync(context);

        var headerId = Guid.NewGuid();
        context.Set<AuditHeader>().Add(new AuditHeader
        {
            HeaderId      = headerId,
            TransactionId = Guid.NewGuid(),
            Ordinal       = 7,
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
        await context.SaveChangesAsync();
        context.ChangeTracker.Clear();

        await StubSchemaUpgrades.RevertToVersionOneShapeAsync(context);
        Assert.DoesNotContain
        (
            nameof(AuditHeader.Ordinal),
            await _fixture.ListColumnsAsync(schema, header),
            StringComparer.Ordinal
        );

        await AuditSchemaMigrator.RunAsync(context);

        Assert.Contains
        (
            nameof(AuditHeader.Ordinal),
            await _fixture.ListColumnsAsync(schema, header),
            StringComparer.Ordinal
        );

        context.ChangeTracker.Clear();

        var row = await context.Set<AuditHeader>().AsNoTracking().SingleAsync();
        Assert.Equal(headerId, row.HeaderId);
        Assert.Equal("tester", row.UserId);
        Assert.Equal(0, row.Ordinal);

        var detailRow = await context.Set<AuditDetail>().AsNoTracking().SingleAsync();
        Assert.Equal("Total", detailRow.ColumnName);
        Assert.Equal(headerId, detailRow.HeaderId);

        var version = await context.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync();
        Assert.Equal(AuditSchemaConstants.LatestSchemaVersion, version.Version);

        // Throws unless the upgrade created the index under the model's name.
        await StubSchemaUpgrades.DropOrdinalIndexAsync(context);
    }



    /// <summary>
    /// #571: the upgrade numbers the rows already there in the order they were written
    /// (AuditedAtUtc), not the order the database stores them, and new rows continue after
    /// them, numbered by the database. A detail row saved afterwards proves the header's keys
    /// still serve the foreign key (on MySQL the primary key moved to AuditSeq).
    /// </summary>
    [Fact]
    public async Task Upgrading_numbers_existing_headers_by_time_and_new_headers_after_them()
    {
        await using var context = await _fixture.CreateContextAsync(BuildOptions());
        await FrozenInstallScripts.ReplayAsync(context, version: 1, _fixture.ProviderName);

        var sqlite = string.Equals(context.Database.ProviderName, "Microsoft.EntityFrameworkCore.Sqlite", StringComparison.Ordinal);
        var sql    = context.GetService<ISqlGenerationHelper>();
        var table  = sql.DelimitIdentifier("AuditHeader");
        var columns = string.Join
        (
            ", ",
            new[] { "HeaderId", "TransactionId", "AuditedAtUtc", "UserId", "EntityType", "EntityTable", "EntityKey", "Operation" }
                .Select(c => sql.DelimitIdentifier(c))
        );

        // Inserted day 3, day 1, day 2: storage order differs from time order.
        var old = new[] { Guid.NewGuid(), Guid.NewGuid(), Guid.NewGuid() };
        var days = new[] { 3, 1, 2 };
        for (var i = 0; i < old.Length; i++)
        {
            var id = sqlite ? old[i].ToString().ToUpperInvariant() : old[i].ToString();
            var tx = sqlite ? Guid.NewGuid().ToString().ToUpperInvariant() : Guid.NewGuid().ToString();
#pragma warning disable EF1002 // Test-generated literals, not user input.
            await context.Database.ExecuteSqlRawAsync
            (
                $"INSERT INTO {table} ({columns}) VALUES ('{id}', '{tx}', '2026-12-1{days[i]} 12:00:00', 'u', 'T', 'T', '{i}', 'I')"
            );
#pragma warning restore EF1002
        }

        await AuditSchemaMigrator.RunAsync(context);
        context.ChangeTracker.Clear();

        var added = new AuditHeader
        {
            HeaderId      = Guid.NewGuid(),
            TransactionId = Guid.NewGuid(),
            AuditedAtUtc  = new DateTime(2026, 12, 20, 12, 0, 0, DateTimeKind.Utc),
            UserId        = "u",
            EntityType    = "T",
            EntityTable   = "T",
            EntityKey     = "9",
            Operation     = AuditOperation.Update,
            Details       = { new AuditDetail { ColumnName = "C", ValueText = "v", ValueType = "System.String" } },
        };
        context.Add(added);
        await context.SaveChangesAsync();
        context.ChangeTracker.Clear();

        var stored = await context.Set<AuditHeader>().AsNoTracking().ToDictionaryAsync(h => h.HeaderId, h => h.AuditSeq);
        Assert.Equal
        (
            $"3,1,2,4 saved={(sqlite ? 0 : 4)} details=1",
            $"{string.Join(",", old.Append(added.HeaderId).Select(id => stored[id]))} saved={added.AuditSeq} details={await context.Set<AuditDetail>().CountAsync()}"
        );
        Assert.Equal(string.Empty, await AuditSchemaMigrator.RunAsync(context, dryRun: true));
    }



    [Fact]
    public async Task RunAsync_when_the_database_is_ahead_of_this_build_throws()
    {
        var options = BuildOptions();
        await using var context = await _fixture.CreateContextAsync(options);

        // Install straight to a version this build does not know about.
        var future = new StubSchemaUpgrades(
            currentVersion: AuditSchemaConstants.LatestSchemaVersion + 1,
            step: (_, _) => Array.Empty<Microsoft.EntityFrameworkCore.Migrations.Operations.MigrationOperation>());

        await AuditSchemaMigrator.RunAsync(context, future, dryRun: false, CancellationToken.None);

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            async () => await AuditSchemaMigrator.RunAsync(context));

        Assert.Contains($"version {AuditSchemaConstants.LatestSchemaVersion + 1}", exception.Message, StringComparison.Ordinal);
    }
}
