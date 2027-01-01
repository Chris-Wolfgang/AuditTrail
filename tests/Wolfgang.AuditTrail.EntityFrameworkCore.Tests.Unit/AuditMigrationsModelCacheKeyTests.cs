#if NET8_0_OR_GREATER
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Schema;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// Exercises the auto-generated equality of <see cref="AuditMigrationsModelCacheKey"/>.
/// EF Core's model cache uses these keys for hit/miss decisions, and the
/// cache key only distinguishes contexts when its <c>Equals</c> /
/// <c>GetHashCode</c> behave correctly.
/// </summary>
public class AuditMigrationsModelCacheKeyTests
{
    [Fact]
    public void Equal_keys_have_equal_hash_codes()
    {
        var a = new AuditMigrationsModelCacheKey(typeof(AuditMigrationsDbContext), DesignTime: false, Schema: "audit", HeaderTableName: "H", DetailTableName: "D");
        var b = new AuditMigrationsModelCacheKey(typeof(AuditMigrationsDbContext), DesignTime: false, Schema: "audit", HeaderTableName: "H", DetailTableName: "D");

        Assert.Equal(a, b);
        Assert.Equal(a.GetHashCode(), b.GetHashCode());
    }



    [Theory]
    [InlineData(null,    "H",  "D",  "audit", "H",  "D")]    // schema differs
    [InlineData("audit", "H",  "D",  "audit", "H2", "D")]    // header differs
    [InlineData("audit", "H",  "D",  "audit", "H",  "D2")]   // detail differs
    public void Keys_with_different_overrides_are_not_equal(
        string? schemaA, string headerA, string detailA,
        string? schemaB, string headerB, string detailB)
    {
        var a = new AuditMigrationsModelCacheKey(typeof(AuditMigrationsDbContext), DesignTime: false, schemaA, headerA, detailA);
        var b = new AuditMigrationsModelCacheKey(typeof(AuditMigrationsDbContext), DesignTime: false, schemaB, headerB, detailB);

        Assert.NotEqual(a, b);
    }



    [Fact]
    public void Property_getters_return_constructor_values()
    {
        var key = new AuditMigrationsModelCacheKey(typeof(AuditMigrationsDbContext), DesignTime: true, Schema: "s", HeaderTableName: "h", DetailTableName: "d", SparseOccurredAtUtc: true);

        Assert.Equal(typeof(AuditMigrationsDbContext), key.ContextType);
        Assert.True(key.DesignTime);
        Assert.Equal("s", key.Schema);
        Assert.Equal("h", key.HeaderTableName);
        Assert.Equal("d", key.DetailTableName);
        Assert.True(key.SparseOccurredAtUtc);
    }



    [Fact]
    public void Keys_that_differ_only_in_the_sparse_flag_are_not_equal()
    {
        var a = new AuditMigrationsModelCacheKey(typeof(AuditMigrationsDbContext), DesignTime: false, Schema: null, HeaderTableName: "H", DetailTableName: "D", SparseOccurredAtUtc: false);
        var b = new AuditMigrationsModelCacheKey(typeof(AuditMigrationsDbContext), DesignTime: false, Schema: null, HeaderTableName: "H", DetailTableName: "D", SparseOccurredAtUtc: true);

        Assert.NotEqual(a, b);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public void The_factory_puts_the_sparse_option_of_the_context_in_the_key(bool sparse)
    {
        var auditOptions = new AuditOptions
        {
            ValueSerializer = new Wolfgang.AuditTrail.Serializers.StringAuditValueSerializer(),
            EntityKeySerializer = new Wolfgang.AuditTrail.Serializers.PipeDelimitedEntityKeySerializer(),
        };
        var dbOptions = new Microsoft.EntityFrameworkCore.DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseSqlite("DataSource=:memory:")
            .Options;
        using var context = new AuditMigrationsDbContext
        (
            dbOptions,
            auditOptions,
            new AuditMigrationsOptions { SparseOccurredAtUtc = sparse }
        );

        var key = (AuditMigrationsModelCacheKey)new AuditMigrationsModelCacheKeyFactory().Create(context, designTime: false);

        Assert.Equal(sparse, key.SparseOccurredAtUtc);
    }



    [Fact]
    public void Keys_with_different_design_time_flag_are_not_equal()
    {
        var a = new AuditMigrationsModelCacheKey(typeof(AuditMigrationsDbContext), DesignTime: false, Schema: null, HeaderTableName: "H", DetailTableName: "D");
        var b = new AuditMigrationsModelCacheKey(typeof(AuditMigrationsDbContext), DesignTime: true,  Schema: null, HeaderTableName: "H", DetailTableName: "D");

        Assert.NotEqual(a, b);
    }
}
#endif
