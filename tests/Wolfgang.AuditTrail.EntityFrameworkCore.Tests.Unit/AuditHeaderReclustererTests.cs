#if NET8_0_OR_GREATER
using System;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Schema;
using Wolfgang.AuditTrail.Serializers;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// <see cref="AuditMigrationsOptions.ReclusterHeader"/> (#742) without a SQL Server: other
/// providers ignore it, and the statement names the configured tables. What the statement does
/// is checked against a real server in the schema integration suite.
/// </summary>
public sealed class AuditHeaderReclustererTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");



    public AuditHeaderReclustererTests()
    {
        _connection.Open();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Fact]
    public void Reclustering_is_off_by_default()
    {
        Assert.False(new AuditMigrationsOptions().ReclusterHeader);
    }



    [Fact]
    public async Task Another_provider_ignores_the_option()
    {
        await using var context = CreateContext("AuditHeader");

        var installScript = await AuditSchemaMigrator.RunAsync(context, dryRun: true);
        await AuditSchemaMigrator.RunAsync(context);

        Assert.DoesNotContain("CLUSTERED", installScript, StringComparison.OrdinalIgnoreCase);
        Assert.Equal(string.Empty, await AuditSchemaMigrator.RunAsync(context, dryRun: true));
    }



    /// <summary>
    /// The script is a literal inside EXEC, and the names are literals inside that script, so
    /// a quote in a table name is doubled at each level.
    /// </summary>
    [Fact]
    public void A_quote_in_a_table_name_is_escaped_at_every_level()
    {
        using var context = CreateContext("O'Header");
        var names = AuditSchemaUpgradeContext.FromModel(context.GetService<IDesignTimeModel>().Model);

        var statement = AuditHeaderReclusterer.SqlServerStatement(names, context.GetService<ISqlGenerationHelper>());

        Assert.StartsWith("EXEC(N'", statement, StringComparison.Ordinal);
        Assert.Contains("OBJECT_ID(N''\"O''''Header\"'')", statement, StringComparison.Ordinal);
    }



    private AuditMigrationsDbContext CreateContext(string headerTable)
    {
        var dbOptions = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseSqlite(_connection)
            .Options;
        var options = new AuditOptions
        {
            HeaderTableName     = headerTable,
            ValueSerializer     = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };

        return new AuditMigrationsDbContext(dbOptions, options, new AuditMigrationsOptions { ReclusterHeader = true });
    }
}
#endif
