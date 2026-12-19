#if NET8_0_OR_GREATER
using System;
using System.IO;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Schema;
using Wolfgang.AuditTrail.Serializers;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// The version table's existence is asked of the database catalog rather than read from
/// the (localized, ambiguous) error a query of the missing table raises (#595).
/// </summary>
public sealed class VersionTableProbeTests : IDisposable
{
    private readonly SqliteConnection _connection = new("DataSource=:memory:");

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };



    public VersionTableProbeTests()
    {
        _connection.Open();
    }



    public void Dispose() => _connection.Dispose();



    [Theory]
    [InlineData("Microsoft.EntityFrameworkCore.SqlServer", "sys.tables", "SCHEMA_NAME()", true)]
    [InlineData("Npgsql.EntityFrameworkCore.PostgreSQL", "pg_catalog.pg_tables", "current_schema()", true)]
    [InlineData("Pomelo.EntityFrameworkCore.MySql", "information_schema.tables", "DATABASE()", false)]
    [InlineData("MySql.EntityFrameworkCore", "information_schema.tables", "DATABASE()", false)]
    [InlineData("Microsoft.EntityFrameworkCore.Sqlite", "sqlite_master", "type = 'table'", false)]
    [InlineData("Oracle.EntityFrameworkCore", "ALL_TABLES", "CURRENT_SCHEMA", true)]
    [InlineData("IBM.EntityFrameworkCore", "SYSCAT.TABLES", "CURRENT SCHEMA", true)]
    [InlineData("Some.Other.Provider", "information_schema.tables", "table_schema = @p1", true)]
    [InlineData(null, "information_schema.tables", "table_schema = @p1", true)]
    public void Each_provider_asks_its_own_catalog
    (
        string? providerName,
        string catalog,
        string defaultSchema,
        bool bindsSchema
    )
    {
        var query = VersionTableProbe.QueryFor(providerName);

        Assert.Contains(catalog, query.Sql, StringComparison.Ordinal);
        Assert.Contains(defaultSchema, query.Sql, StringComparison.Ordinal);
        Assert.Equal(bindsSchema, query.SchemaParameter is not null);
    }



    [Fact]
    public async Task A_missing_version_table_reads_as_null_and_an_empty_one_as_zero()
    {
        await using var context = CreateContext(_connection);

        Assert.Null(await AuditSchemaVersionStore.ReadInstalledVersionOrNullAsync(context, default));
        Assert.Null(AuditSchemaVersionStore.ReadInstalledVersionOrNull(context));

        await context.Database.EnsureCreatedAsync();

        Assert.Equal(0, await AuditSchemaVersionStore.ReadInstalledVersionOrNullAsync(context, default));
        Assert.Equal(0, AuditSchemaVersionStore.ReadInstalledVersionOrNull(context));
    }



    [Fact]
    public async Task A_database_that_cannot_be_opened_throws_instead_of_reading_as_a_fresh_install()
    {
        var path = Path.Combine(Path.GetTempPath(), $"no-such-dir-{Guid.NewGuid():N}", "audit.db");
        await using var context = CreateContext($"Data Source={path};Mode=ReadOnly");

        await Assert.ThrowsAsync<SqliteException>(() => AuditSchemaVersionStore.ReadInstalledVersionOrNullAsync(context, default));
        Assert.Throws<SqliteException>(() => AuditSchemaVersionStore.ReadInstalledVersionOrNull(context));
    }



    [Fact]
    public async Task The_probe_runs_inside_the_contexts_current_transaction()
    {
        await using var context = CreateContext(_connection);
        await context.Database.EnsureCreatedAsync();

        await using var transaction = await context.Database.BeginTransactionAsync();

        Assert.True(await VersionTableProbe.ExistsAsync(context, AuditSchemaConstants.VersionTableName, schema: null, default));
        Assert.True(VersionTableProbe.Exists(context, AuditSchemaConstants.VersionTableName, schema: null));
    }



    private AuditMigrationsDbContext CreateContext(SqliteConnection connection)
    {
        var options = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseSqlite(connection)
            .Options;

        return new AuditMigrationsDbContext(options, _options);
    }



    private AuditMigrationsDbContext CreateContext(string connectionString)
    {
        var options = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseSqlite(connectionString)
            .Options;

        return new AuditMigrationsDbContext(options, _options);
    }
}
#endif
