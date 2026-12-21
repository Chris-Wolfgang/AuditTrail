using Microsoft.EntityFrameworkCore;
using Npgsql;
using Wolfgang.AuditTrail.EntityFrameworkCore.Schema.Tests.Integration.TestSupport;
using Wolfgang.AuditTrail.Schema;
using Xunit;

namespace Wolfgang.AuditTrail.EntityFrameworkCore.Schema.Tests.Integration;



public sealed class PostgresAuditSchemaMigratorTests
    : AuditSchemaMigratorIntegrationTestsBase, IClassFixture<PostgresSchemaFixture>
{
    private readonly PostgresSchemaFixture _fixture;



    public PostgresAuditSchemaMigratorTests(PostgresSchemaFixture fixture)
        : base(fixture)
    {
        _fixture = fixture;
    }



    /// <summary>
    /// PostgreSQL reports a missing database as "database ... does not exist". That is a
    /// connection failure, not a missing version table, so it must surface instead of
    /// producing an install script (#595).
    /// </summary>
    [Fact]
    public async Task RunAsync_against_a_database_that_does_not_exist_throws_instead_of_installing()
    {
        string connectionString;
        await using (var probe = await _fixture.CreateContextAsync(BuildOptions()))
        {
            connectionString = probe.Database.GetConnectionString()!;
        }

        var missing = new NpgsqlConnectionStringBuilder(connectionString) { Database = "no_such_database_595" };
        var options = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseNpgsql(missing.ConnectionString)
            .Options;

        await using var context = new AuditMigrationsDbContext(options, BuildOptions());

        var ex = await Assert.ThrowsAsync<PostgresException>(() => AuditSchemaMigrator.RunAsync(context, dryRun: true));

        Assert.Equal(PostgresErrorCodes.InvalidCatalogName, ex.SqlState);
    }



    [Fact]
    public Task Concurrent_runs_against_an_empty_database_all_succeed()
    {
        return AssertConcurrentRunsAllSucceedAsync
        (
            connectionString => new DbContextOptionsBuilder<AuditMigrationsDbContext>()
                .UseNpgsql(connectionString)
                .Options
        );
    }
}
