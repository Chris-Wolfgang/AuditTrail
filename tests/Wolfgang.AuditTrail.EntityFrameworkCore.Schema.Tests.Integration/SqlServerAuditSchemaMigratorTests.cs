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
        Assert.Equal(AuditSchemaConstants.CurrentSchemaVersion, version.Version);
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
            $"UPDATE [{AuditSchemaConstants.VersionTableName}] SET [Version] = 3;"
        );

        await AuditSchemaMigrator.RunAsync(context);

        var version = await context.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync();
        Assert.Equal(AuditSchemaConstants.CurrentSchemaVersion, version.Version);
        Assert.True(await IsOccurredAtUtcSparseAsync(context));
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



    private async Task<AuditMigrationsDbContext> CreateSparseContextAsync(bool sparse)
    {
        string connectionString;
        await using (var probe = await _fixture.CreateContextAsync(BuildOptions()))
        {
            connectionString = probe.Database.GetConnectionString()!;
        }

        var options = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseSqlServer(connectionString)
            .Options;

        return new AuditMigrationsDbContext(options, BuildOptions(), new AuditMigrationsOptions { SparseOccurredAtUtc = sparse });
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
