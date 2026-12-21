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
    public Task Concurrent_runs_against_an_empty_database_all_succeed()
    {
        return AssertConcurrentRunsAllSucceedAsync
        (
            connectionString => new DbContextOptionsBuilder<AuditMigrationsDbContext>()
                .UseSqlServer(connectionString)
                .Options
        );
    }
}
