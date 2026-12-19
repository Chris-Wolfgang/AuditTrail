using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Schema;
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
