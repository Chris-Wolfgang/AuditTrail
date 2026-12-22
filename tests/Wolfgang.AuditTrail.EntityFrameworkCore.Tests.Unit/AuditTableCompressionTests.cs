#if NET8_0_OR_GREATER
using System;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Schema;
using Wolfgang.AuditTrail.Serializers;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// <see cref="AuditMigrationsOptions.Compression"/> (#568) on a provider with no table-level
/// compression: SQLite ignores it, so the install and its dry run are as without it. The SQL
/// Server and MySQL statements are checked against real servers in the schema integration
/// suite.
/// </summary>
public sealed class AuditTableCompressionTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");



    public AuditTableCompressionTests()
    {
        _connection.Open();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Theory]
    [InlineData(AuditTableCompression.Row)]
    [InlineData(AuditTableCompression.Page)]
    public async Task A_provider_without_table_compression_ignores_the_option(AuditTableCompression compression)
    {
        await using var context = CreateContext(compression);

        var installScript = await AuditSchemaMigrator.RunAsync(context, dryRun: true);
        await AuditSchemaMigrator.RunAsync(context);
        var currentScript = await AuditSchemaMigrator.RunAsync(context, dryRun: true);

        Assert.DoesNotContain("COMPRESS", installScript, StringComparison.OrdinalIgnoreCase);
        Assert.Equal(string.Empty, currentScript);
    }



    [Fact]
    public void Compression_defaults_to_none()
    {
        Assert.Equal(AuditTableCompression.None, new AuditMigrationsOptions().Compression);
    }



    private AuditMigrationsDbContext CreateContext(AuditTableCompression compression)
    {
        var dbOptions = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseSqlite(_connection)
            .Options;
        var options = new AuditOptions
        {
            ValueSerializer     = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };

        return new AuditMigrationsDbContext(dbOptions, options, new AuditMigrationsOptions { Compression = compression });
    }
}
#endif
