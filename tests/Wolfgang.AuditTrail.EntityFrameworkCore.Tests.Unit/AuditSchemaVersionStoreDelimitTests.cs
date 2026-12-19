using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Schema;
using Wolfgang.AuditTrail.Serializers;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// The version read names the table through the provider's delimiter, and falls back to
/// SQL-standard double quotes for a provider that leaves identifiers bare, as IBM's Db2
/// provider does (#592).
/// </summary>
public sealed class AuditSchemaVersionStoreDelimitTests
{
    [Fact]
    public void An_identifier_the_provider_delimits_keeps_the_providers_delimiters()
    {
        var helper = new BracketHelper();

        Assert.Equal("[__AuditSchemaVersion]", AuditSchemaVersionStore.Delimit(helper, "__AuditSchemaVersion"));
    }



    [Fact]
    public void An_identifier_the_provider_leaves_bare_is_put_in_double_quotes()
    {
        var helper = new BareHelper();

        Assert.Equal("\"__AuditSchemaVersion\"", AuditSchemaVersionStore.Delimit(helper, "__AuditSchemaVersion"));
    }



    [Fact]
    public void A_double_quote_inside_a_bare_identifier_is_doubled()
    {
        var helper = new BareHelper();

        Assert.Equal("\"odd\"\"name\"", AuditSchemaVersionStore.Delimit(helper, "odd\"name"));
    }



    [Fact]
    public void A_schema_qualified_table_the_provider_delimits_uses_the_providers_two_part_name()
    {
        var helper = new BracketHelper();

        Assert.Equal("[audit].[__AuditSchemaVersion]", AuditSchemaVersionStore.Delimit(helper, "__AuditSchemaVersion", "audit"));
    }



    [Fact]
    public void A_schema_qualified_table_the_provider_leaves_bare_puts_both_parts_in_double_quotes()
    {
        var helper = new BareHelper();

        Assert.Equal("\"audit\".\"__AuditSchemaVersion\"", AuditSchemaVersionStore.Delimit(helper, "__AuditSchemaVersion", "audit"));
    }



    [Fact]
    public void A_table_without_a_schema_the_provider_leaves_bare_is_put_in_double_quotes()
    {
        var helper = new BareHelper();

        Assert.Equal("\"__AuditSchemaVersion\"", AuditSchemaVersionStore.Delimit(helper, "__AuditSchemaVersion", schema: null));
    }



    [Fact]
    public async Task The_version_is_read_on_SQLite_when_the_audit_schema_is_configured()
    {
        // SQLite has no schemas: the table is created without one, so the read must
        // leave the configured schema out of the table name as well.
        using var connection = new SqliteConnection("DataSource=:memory:");
        await connection.OpenAsync();
        var options = new AuditOptions
        {
            Schema = "delimit_tests_schema",
            ValueSerializer = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };
        var builder = new DbContextOptionsBuilder<AuditMigrationsDbContext>().UseSqlite(connection);
        await using var context = new AuditMigrationsDbContext(builder.Options, options);
        await context.Database.EnsureCreatedAsync();
        await AuditSchemaVersionStore.UpsertInstalledVersionAsync(context, 7, default);

        Assert.Equal(7, await AuditSchemaVersionStore.ReadInstalledVersionAsync(context, default));
    }



    private sealed class BareHelper : RelationalSqlGenerationHelper
    {
        public BareHelper()
            : base(new RelationalSqlGenerationHelperDependencies())
        {
        }



        public override string DelimitIdentifier(string identifier) => identifier;
    }



    private sealed class BracketHelper : RelationalSqlGenerationHelper
    {
        public BracketHelper()
            : base(new RelationalSqlGenerationHelperDependencies())
        {
        }



        public override string DelimitIdentifier(string identifier) => "[" + identifier + "]";
    }
}
