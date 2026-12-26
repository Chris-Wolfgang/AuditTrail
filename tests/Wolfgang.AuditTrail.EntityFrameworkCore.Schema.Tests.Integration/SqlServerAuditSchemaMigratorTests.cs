using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.EntityFrameworkCore.Schema.Tests.Integration.TestSupport;
using Wolfgang.AuditTrail.Schema;
using Xunit;

namespace Wolfgang.AuditTrail.EntityFrameworkCore.Schema.Tests.Integration;



public sealed class SqlServerAuditSchemaMigratorTests
    : AuditSchemaMigratorIntegrationTestsBase, IClassFixture<SqlServerSchemaFixture>
{
    private readonly SqlServerSchemaFixture _fixture;



    public SqlServerAuditSchemaMigratorTests(SqlServerSchemaFixture fixture)
        : base(fixture)
    {
        _fixture = fixture;
    }



    /// <summary>
    /// A login whose language is not English gets error 208 ("Invalid object name") in
    /// that language. The fresh-install check must not depend on the English text (#595).
    /// </summary>
    [Fact]
    public async Task RunAsync_installs_a_fresh_database_for_a_login_whose_language_is_German()
    {
        string connectionString;
        await using (var probe = await _fixture.CreateContextAsync(BuildOptions()))
        {
            connectionString = probe.Database.GetConnectionString()!;
        }

        var german = new SqlConnectionStringBuilder(connectionString) { CurrentLanguage = "Deutsch" };
        var options = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseSqlServer(german.ConnectionString)
            .Options;

        await using var context = new AuditMigrationsDbContext(options, BuildOptions());

        await AuditSchemaMigrator.RunAsync(context);

        var version = await context.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync();
        Assert.Equal(AuditSchemaConstants.LatestSchemaVersion, version.Version);
    }



    [Fact]
    public async Task A_sparse_install_creates_OccurredAtUtc_as_a_sparse_column()
    {
        await using var context = await CreateSparseContextAsync(sparse: true);

        await AuditSchemaMigrator.RunAsync(context);

        Assert.True(await IsOccurredAtUtcSparseAsync(context));
    }



    [Fact]
    public async Task A_default_install_leaves_OccurredAtUtc_a_plain_nullable_column()
    {
        await using var context = await CreateSparseContextAsync(sparse: false);

        await AuditSchemaMigrator.RunAsync(context);

        Assert.False(await IsOccurredAtUtcSparseAsync(context));
    }



    /// <summary>
    /// The version 3 to 4 step adds the column as sparse too, so an upgraded database matches
    /// a fresh sparse install. A version-3 database is made by installing and then dropping
    /// the column version 4 adds.
    /// </summary>
    [Fact]
    public async Task A_sparse_upgrade_from_version_3_adds_OccurredAtUtc_as_a_sparse_column()
    {
        await using var context = await CreateSparseContextAsync(sparse: true);
        await AuditSchemaMigrator.RunAsync(context);
        await context.Database.ExecuteSqlRawAsync
        (
            "ALTER TABLE [AuditHeader] DROP COLUMN [OccurredAtUtc]; " +
            // Version 3 predates AuditSeq (version 5): its index, default and sequence go too.
            "DROP INDEX [IX_AuditHeader_AuditSeq] ON [AuditHeader]; " +
            "DECLARE @df sysname = (SELECT d.name FROM sys.default_constraints AS d JOIN sys.columns AS c " +
            "ON d.parent_object_id = c.object_id AND d.parent_column_id = c.column_id " +
            "WHERE d.parent_object_id = OBJECT_ID(N'AuditHeader') AND c.name = N'AuditSeq'); " +
            "EXEC(N'ALTER TABLE [AuditHeader] DROP CONSTRAINT [' + @df + N']'); " +
            "ALTER TABLE [AuditHeader] DROP COLUMN [AuditSeq]; " +
            "DROP SEQUENCE [AuditHeader_AuditSeq]; " +
            $"UPDATE [{AuditSchemaConstants.VersionTableName}] SET [Version] = 3;"
        );

        await AuditSchemaMigrator.RunAsync(context);

        var version = await context.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync();
        Assert.Equal(AuditSchemaConstants.LatestSchemaVersion, version.Version);
        Assert.True(await IsOccurredAtUtcSparseAsync(context));
    }



    [Theory]
    [InlineData(AuditTableCompression.Row, "ROW")]
    [InlineData(AuditTableCompression.Page, "PAGE")]
    public async Task A_compressed_install_compresses_both_audit_tables_and_their_indexes(AuditTableCompression compression, string expected)
    {
        await using var context = await CreateMigrationsContextAsync(new AuditMigrationsOptions { Compression = compression });

        await AuditSchemaMigrator.RunAsync(context);

        Assert.Equal([expected], await CompressionModesAsync(context));
    }



    /// <summary>
    /// Compression is checked on every run, so turning it on for a database whose schema is
    /// already current rebuilds its tables, and a second run leaves them as they are.
    /// </summary>
    [Fact]
    public async Task Compression_asked_for_on_a_current_schema_is_applied_and_a_second_run_keeps_it()
    {
        string connectionString;
        await using (var plain = await CreateMigrationsContextAsync(new AuditMigrationsOptions()))
        {
            await AuditSchemaMigrator.RunAsync(plain);
            Assert.Equal(["NONE"], await CompressionModesAsync(plain));
            connectionString = plain.Database.GetConnectionString()!;
        }

        for (var run = 0; run < 2; run++)
        {
            await using var compressed = CreateMigrationsContext(connectionString, new AuditMigrationsOptions { Compression = AuditTableCompression.Page });
            await AuditSchemaMigrator.RunAsync(compressed);
            Assert.Equal(["PAGE"], await CompressionModesAsync(compressed));
        }
    }



    /// <summary>
    /// The dry-run script compresses tables it creates earlier in the same batch, so it can
    /// be applied as one script.
    /// </summary>
    [Fact]
    public async Task A_compressed_dry_run_script_applied_as_one_batch_installs_compressed_tables()
    {
        await using var context = await CreateMigrationsContextAsync(new AuditMigrationsOptions { Compression = AuditTableCompression.Page });

        var script = await AuditSchemaMigrator.RunAsync(context, dryRun: true);
        await context.Database.ExecuteSqlRawAsync(script);

        Assert.Contains("DATA_COMPRESSION = PAGE", script, StringComparison.Ordinal);
        Assert.Equal(["PAGE"], await CompressionModesAsync(context));
    }



    /// <summary>
    /// The layout a fresh install has: clustered on AuditSeq, HeaderId a non-clustered primary
    /// key, and the detail table's cascading, trusted foreign key.
    /// </summary>
    private const string FreshLayout =
        "AuditSeq CLUSTERED unique=1 pk=0 fill=100 | HeaderId NONCLUSTERED unique=1 pk=1 fill=0 | fk CASCADE trusted=1";



    [Fact]
    public async Task A_fresh_install_already_has_the_layout_so_reclustering_leaves_its_indexes_alone()
    {
        await using var context = await CreateMigrationsContextAsync(new AuditMigrationsOptions { ReclusterHeader = true });

        await AuditSchemaMigrator.RunAsync(context);
        var before = await ClusteredIndexIdentityAsync(context);
        await AuditSchemaMigrator.RunAsync(context);

        Assert.Equal(FreshLayout, await HeaderLayoutAsync(context));
        Assert.Equal(before, await ClusteredIndexIdentityAsync(context));
    }



    [Fact]
    public async Task An_upgrade_without_the_option_keeps_the_table_clustered_on_HeaderId()
    {
        await using var context = await CreateVersion1ContextAsync(new AuditMigrationsOptions());

        await AuditSchemaMigrator.RunAsync(context);

        Assert.StartsWith("AuditSeq NONCLUSTERED unique=1 pk=0 fill=0 | HeaderId CLUSTERED", await HeaderLayoutAsync(context), StringComparison.Ordinal);
    }



    /// <summary>
    /// The option is checked on every run, so a database upgraded earlier can be re-clustered
    /// later. Its rows stay, a second run does nothing, and the new layout still takes saves.
    /// </summary>
    [Fact]
    public async Task Reclustering_a_current_upgraded_table_gives_it_the_fresh_layout_and_keeps_its_rows()
    {
        string connectionString;
        await using (var plain = await CreateVersion1ContextAsync(new AuditMigrationsOptions { Compression = AuditTableCompression.Page }))
        {
            await AuditSchemaMigrator.RunAsync(plain);
            connectionString = plain.Database.GetConnectionString()!;
            await AddHeaderAsync(plain);
        }

        await using var context = CreateMigrationsContext(connectionString, new AuditMigrationsOptions { ReclusterHeader = true });
        await AuditSchemaMigrator.RunAsync(context);
        var identity = await ClusteredIndexIdentityAsync(context);
        await AuditSchemaMigrator.RunAsync(context);
        await AddHeaderAsync(context);

        Assert.Equal(FreshLayout, await HeaderLayoutAsync(context));
        Assert.Equal(identity, await ClusteredIndexIdentityAsync(context));
        Assert.Equal(["PAGE"], await CompressionModesAsync(context));
        Assert.Equal
        (
            [1L, 2L],
            await context.Set<Entities.AuditHeader>().Where(h => h.Details.Count == 1).OrderBy(h => h.AuditSeq).Select(h => h.AuditSeq).ToListAsync()
        );
    }



    [Fact]
    public async Task A_recluster_dry_run_script_applied_as_one_batch_upgrades_and_reclusters()
    {
        await using var context = await CreateVersion1ContextAsync(new AuditMigrationsOptions { ReclusterHeader = true });

        var script = await AuditSchemaMigrator.RunAsync(context, dryRun: true);
        await context.Database.ExecuteSqlRawAsync(script.Replace("{", "{{", StringComparison.Ordinal).Replace("}", "}}", StringComparison.Ordinal));

        Assert.Equal(FreshLayout, await HeaderLayoutAsync(context));
    }



    /// <summary>
    /// A detail row without its header (possible once the foreign key was disabled) stops the
    /// foreign key from coming back, after the keys were already moved. Everything rolls back.
    /// </summary>
    [Fact]
    public async Task A_recluster_that_fails_part_way_leaves_the_table_as_it_was()
    {
        await using var context = await CreateVersion1ContextAsync(new AuditMigrationsOptions());
        await AuditSchemaMigrator.RunAsync(context);
        await context.Database.ExecuteSqlRawAsync
        (
            "ALTER TABLE [AuditDetail] NOCHECK CONSTRAINT ALL; " +
            "INSERT INTO [AuditDetail] ([HeaderId], [ColumnName], [ValueType]) VALUES (NEWID(), N'C', N'T'); " +
            "ALTER TABLE [AuditDetail] CHECK CONSTRAINT ALL;"
        );
        var before = await HeaderLayoutAsync(context);

        await using var recluster = CreateMigrationsContext(context.Database.GetConnectionString()!, new AuditMigrationsOptions { ReclusterHeader = true });
        await Assert.ThrowsAsync<SqlException>(() => AuditSchemaMigrator.RunAsync(recluster));

        Assert.Equal(before, await HeaderLayoutAsync(context));
        Assert.Contains("HeaderId CLUSTERED", before, StringComparison.Ordinal);
    }



    [Fact]
    public Task Concurrent_runs_against_an_empty_database_all_succeed()
    {
        return AssertConcurrentRunsAllSucceedAsync
        (
            connectionString => new DbContextOptionsBuilder<AuditMigrationsDbContext>()
                .UseSqlServer(connectionString)
                .Options
        );
    }



    private Task<AuditMigrationsDbContext> CreateSparseContextAsync(bool sparse)
    {
        return CreateMigrationsContextAsync(new AuditMigrationsOptions { SparseOccurredAtUtc = sparse });
    }



    private async Task<AuditMigrationsDbContext> CreateMigrationsContextAsync(AuditMigrationsOptions migrationsOptions)
    {
        string connectionString;
        await using (var probe = await _fixture.CreateContextAsync(BuildOptions()))
        {
            connectionString = probe.Database.GetConnectionString()!;
        }

        return CreateMigrationsContext(connectionString, migrationsOptions);
    }



    private static AuditMigrationsDbContext CreateMigrationsContext(string connectionString, AuditMigrationsOptions migrationsOptions)
    {
        var options = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseSqlServer(connectionString)
            .Options;

        return new AuditMigrationsDbContext(options, BuildOptions(), migrationsOptions);
    }



    // An empty database with the tables version 1 installed, so a run upgrades them.
    private async Task<AuditMigrationsDbContext> CreateVersion1ContextAsync(AuditMigrationsOptions migrationsOptions)
    {
        var context = await CreateMigrationsContextAsync(migrationsOptions);
        await FrozenInstallScripts.ReplayAsync(context, version: 1, _fixture.ProviderName);
        return context;
    }



    private static async Task AddHeaderAsync(AuditMigrationsDbContext context)
    {
        context.Add
        (
            new Entities.AuditHeader
            {
                HeaderId      = Guid.NewGuid(),
                TransactionId = Guid.NewGuid(),
                AuditedAtUtc  = new DateTime(2026, 12, 20, 12, 0, 0, DateTimeKind.Utc),
                UserId        = "u",
                EntityType    = "T",
                EntityTable   = "T",
                EntityKey     = "1",
                Operation     = AuditOperation.Insert,
                Details       = { new Entities.AuditDetail { ColumnName = "C", ValueText = "v", ValueType = "System.String" } },
            }
        );
        await context.SaveChangesAsync();
        context.ChangeTracker.Clear();
    }



    // The AuditSeq and HeaderId indexes of the header table, and the detail table's foreign key.
    private static async Task<string> HeaderLayoutAsync(AuditMigrationsDbContext context)
    {
        var parts = await context.Database
            .SqlQueryRaw<string>
            (
                "SELECT CONCAT(COL_NAME(i.object_id, c.column_id), ' ', i.type_desc, ' unique=', i.is_unique, ' pk=', i.is_primary_key, ' fill=', i.fill_factor) AS [Value] " +
                "FROM sys.indexes i JOIN sys.index_columns c ON c.object_id = i.object_id AND c.index_id = i.index_id AND c.key_ordinal = 1 " +
                "WHERE i.object_id = OBJECT_ID(N'dbo.AuditHeader') AND COL_NAME(i.object_id, c.column_id) IN (N'AuditSeq', N'HeaderId') " +
                "UNION ALL " +
                "SELECT CONCAT('fk ', delete_referential_action_desc, ' trusted=', 1 - is_not_trusted) FROM sys.foreign_keys " +
                "WHERE parent_object_id = OBJECT_ID(N'dbo.AuditDetail') AND referenced_object_id = OBJECT_ID(N'dbo.AuditHeader')"
            )
            .ToListAsync();

        return string.Join(" | ", parts.Order(StringComparer.Ordinal));
    }



    // The storage id of the clustered index: a rebuild changes it.
    private static async Task<long> ClusteredIndexIdentityAsync(AuditMigrationsDbContext context)
    {
        var ids = await context.Database
            .SqlQueryRaw<long>("SELECT hobt_id AS [Value] FROM sys.partitions WHERE object_id = OBJECT_ID(N'dbo.AuditHeader') AND index_id = 1")
            .ToListAsync();

        return Assert.Single(ids);
    }



    // The distinct compression modes of every partition of the header and detail tables
    // (their heaps or clustered indexes and every other index).
    private static async Task<List<string>> CompressionModesAsync(AuditMigrationsDbContext context)
    {
        return await context.Database
            .SqlQueryRaw<string>
            (
                "SELECT DISTINCT p.data_compression_desc AS [Value] FROM sys.partitions p " +
                "WHERE p.object_id IN (OBJECT_ID(N'dbo.AuditHeader'), OBJECT_ID(N'dbo.AuditDetail'))"
            )
            .ToListAsync();
    }



    private static async Task<bool> IsOccurredAtUtcSparseAsync(AuditMigrationsDbContext context)
    {
        var flags = await context.Database
            .SqlQueryRaw<bool>
            (
                "SELECT c.is_sparse AS [Value] FROM sys.columns c " +
                "WHERE c.object_id = OBJECT_ID(N'dbo.AuditHeader') AND c.name = N'OccurredAtUtc'"
            )
            .ToListAsync();

        return Assert.Single(flags);
    }
}
