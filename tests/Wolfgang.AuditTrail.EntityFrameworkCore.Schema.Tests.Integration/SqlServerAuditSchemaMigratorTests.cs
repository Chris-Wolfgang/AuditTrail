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
