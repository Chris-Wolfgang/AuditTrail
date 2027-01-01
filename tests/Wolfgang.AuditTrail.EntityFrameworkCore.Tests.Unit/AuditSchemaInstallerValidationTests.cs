using System;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Schema;
using Wolfgang.AuditTrail.Serializers;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// Pins <see cref="AuditSchemaInstaller"/> identifier handling that mutation
/// testing left under-asserted: the exact identifier-validation error messages (triggered through
/// <c>DropTablesAsync</c>, which validates the configured names before touching
/// the database).
/// </summary>
public sealed class AuditSchemaInstallerValidationTests : IDisposable
{
    private readonly SqliteConnection _connection;

    public AuditSchemaInstallerValidationTests()
    {
        _connection = new SqliteConnection("DataSource=:memory:");
        _connection.Open();
    }

    public void Dispose() => _connection.Dispose();

    private AuditMigrationsDbContext Context(AuditOptions options)
    {
        var builder = new DbContextOptionsBuilder<AuditMigrationsDbContext>().UseSqlite(_connection);
        return new AuditMigrationsDbContext(builder.Options, options);
    }

    private static AuditOptions Options(string headerTable = "AuditHeader", string detailTable = "AuditDetail") => new()
    {
        HeaderTableName = headerTable,
        DetailTableName = detailTable,
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };



    // DropTablesAsync validates the header and the detail name in separate calls, so each
    // rule is checked through both.
    private static AuditOptions OptionsWith(bool header, string name) =>
        header ? Options(headerTable: name) : Options(detailTable: name);



    [Theory]
    [InlineData(true, "")]
    [InlineData(true, "   ")]
    [InlineData(false, "")]
    [InlineData(false, "   ")]
    public async Task DropTables_rejects_an_empty_or_whitespace_table_name(bool header, string name)
    {
        await using var ctx = Context(Options());
        var installer = new AuditSchemaInstaller(OptionsWith(header, name));
        var ex = await Assert.ThrowsAsync<ArgumentException>(() => installer.DropTablesAsync(ctx));
        Assert.Contains("cannot be null or whitespace", ex.Message, StringComparison.Ordinal);
    }



    [Theory]
    [InlineData(true)]
    [InlineData(false)]
    public async Task DropTables_rejects_identifier_starting_with_a_digit(bool header)
    {
        await using var ctx = Context(Options());
        var installer = new AuditSchemaInstaller(OptionsWith(header, "1bad"));
        var ex = await Assert.ThrowsAsync<InvalidOperationException>(() => installer.DropTablesAsync(ctx));
        Assert.Contains("cannot start with a digit", ex.Message, StringComparison.Ordinal);
    }



    // The second name is a SQL-injection-style identifier: it must be rejected before any
    // SQL is built from it.
    [Theory]
    [InlineData(true, "bad-name")]
    [InlineData(false, "bad-name")]
    [InlineData(true, "AuditHeader; DROP TABLE Foo;--")]
    [InlineData(false, "AuditDetail; DROP TABLE Foo;--")]
    public async Task DropTables_rejects_identifier_with_illegal_characters(bool header, string name)
    {
        await using var ctx = Context(Options());
        var installer = new AuditSchemaInstaller(OptionsWith(header, name));
        var ex = await Assert.ThrowsAsync<InvalidOperationException>(() => installer.DropTablesAsync(ctx));
        Assert.Contains("only letters, digits, and underscores", ex.Message, StringComparison.Ordinal);
    }
}
