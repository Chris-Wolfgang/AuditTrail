using System;
using System.Reflection;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Schema;
using Wolfgang.AuditTrail.Serializers;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// The version read names the table through the provider's delimiter, and falls back to
/// SQL-standard double quotes for a provider that leaves identifiers bare, as IBM's Db2
/// provider does (#592). The helpers are SQLite's real <see cref="ISqlGenerationHelper"/>,
/// either as is or behind a proxy that changes how it delimits a single identifier.
/// </summary>
public sealed class AuditSchemaVersionStoreDelimitTests : IDisposable
{
    private readonly SqliteConnection _connection = new("DataSource=:memory:");

    private readonly AuditMigrationsDbContext _context;



    public AuditSchemaVersionStoreDelimitTests()
    {
        _connection.Open();
        var options = new AuditOptions
        {
            ValueSerializer = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };
        var builder = new DbContextOptionsBuilder<AuditMigrationsDbContext>().UseSqlite(_connection);
        _context = new AuditMigrationsDbContext(builder.Options, options);
    }



    public void Dispose()
    {
        _context.Dispose();
        _connection.Dispose();
    }



    [Fact]
    public void An_identifier_the_provider_delimits_keeps_the_providers_delimiters()
    {
        var helper = Helper(static identifier => "[" + identifier + "]");

        Assert.Equal("[__AuditSchemaVersion]", AuditSchemaVersionStore.Delimit(helper, "__AuditSchemaVersion"));
    }



    [Fact]
    public void An_identifier_the_provider_leaves_bare_is_put_in_double_quotes()
    {
        var helper = Helper(static identifier => identifier);

        Assert.Equal("\"__AuditSchemaVersion\"", AuditSchemaVersionStore.Delimit(helper, "__AuditSchemaVersion"));
    }



    [Fact]
    public void A_double_quote_inside_a_bare_identifier_is_doubled()
    {
        var helper = Helper(static identifier => identifier);

        Assert.Equal("\"odd\"\"name\"", AuditSchemaVersionStore.Delimit(helper, "odd\"name"));
    }



    [Fact]
    public void A_schema_qualified_table_the_provider_delimits_is_named_as_the_provider_names_it()
    {
        // The two-part name is SQLite's own (the proxy forwards it), and SQLite has no
        // schemas, so it leaves the schema out.
        var helper = Helper(static identifier => "[" + identifier + "]");

        Assert.Equal("\"__AuditSchemaVersion\"", AuditSchemaVersionStore.Delimit(helper, "__AuditSchemaVersion", "audit"));
    }



    [Fact]
    public void A_schema_qualified_table_the_provider_leaves_bare_puts_both_parts_in_double_quotes()
    {
        var helper = Helper(static identifier => identifier);

        Assert.Equal("\"audit\".\"__AuditSchemaVersion\"", AuditSchemaVersionStore.Delimit(helper, "__AuditSchemaVersion", "audit"));
    }



    [Fact]
    public void A_table_without_a_schema_the_provider_leaves_bare_is_put_in_double_quotes()
    {
        var helper = Helper(static identifier => identifier);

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



    /// <summary>
    /// SQLite's helper, except that a single identifier is delimited by
    /// <paramref name="delimit"/>.
    /// </summary>
    private ISqlGenerationHelper Helper(Func<string, string> delimit)
    {
        // DispatchProxy.Create runs the proxy's constructor synchronously on this
        // thread, so the settings travel through thread-static slots rather than a
        // cast from the generated proxy back to DelimitingProxy.
        DelimitingProxy.NextInner   = _context.GetService<ISqlGenerationHelper>();
        DelimitingProxy.NextDelimit = delimit;
        try
        {
            return DispatchProxy.Create<ISqlGenerationHelper, DelimitingProxy>();
        }
        finally
        {
            DelimitingProxy.NextInner   = null;
            DelimitingProxy.NextDelimit = null;
        }
    }



    /// <summary>
    /// Forwards every call to <see cref="Inner"/> but
    /// <see cref="ISqlGenerationHelper.DelimitIdentifier(string)"/>, which it answers with
    /// <see cref="Delimit"/>. A proxy, because the members of the public interface differ
    /// between EF Core versions.
    /// </summary>
    public class DelimitingProxy : DispatchProxy
    {
        [ThreadStatic]
        internal static ISqlGenerationHelper? NextInner;

        [ThreadStatic]
        internal static Func<string, string>? NextDelimit;



        public DelimitingProxy()
        {
            Inner   = NextInner!;
            Delimit = NextDelimit!;
        }



        internal ISqlGenerationHelper Inner { get; }

        internal Func<string, string> Delimit { get; }



        protected override object? Invoke(MethodInfo? targetMethod, object?[]? args)
        {
            ArgumentNullException.ThrowIfNull(targetMethod);

            return string.Equals(targetMethod.Name, nameof(ISqlGenerationHelper.DelimitIdentifier), StringComparison.Ordinal)
                   && args is [string identifier]
                ? Delimit(identifier)
                : targetMethod.Invoke(Inner, args);
        }
    }
}
