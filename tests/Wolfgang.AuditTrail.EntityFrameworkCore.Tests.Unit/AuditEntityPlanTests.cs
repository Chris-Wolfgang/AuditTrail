using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Internal;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// The per-entity-type audit plan (#688): built once per entity type of a model and shared by
/// every context and save that uses that model.
/// </summary>
public sealed class AuditEntityPlanTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };



    public AuditEntityPlanTests()
    {
        _connection.Open();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Fact]
    public async Task Contexts_of_the_same_model_share_one_plan_per_entity_type()
    {
        // A model cache of its own: EF Core's shared one has a size limit, and once the other
        // tests' models fill it, it may not keep this model, so the two contexts would each build one.
        using var modelCache = new MemoryCache(new MemoryCacheOptions());
        var options = new DbContextOptionsBuilder<TestDbContext>()
            .UseSqlite(_connection)
            .UseMemoryCache(modelCache)
            .Options;
        await using var first = new TestDbContext(options, new StaticAuditUserProvider("test-user"), _options);
        await using var second = new TestDbContext(options, new StaticAuditUserProvider("test-user"), _options);

        Assert.Same(first.Model, second.Model);
        Assert.Same
        (
            AuditEntityPlan.For(first.Model.FindEntityType(typeof(Customer))!),
            AuditEntityPlan.For(second.Model.FindEntityType(typeof(Customer))!)
        );
    }



    [Fact]
    public async Task A_plan_lists_the_audited_columns_without_the_key_or_NotAudited_properties()
    {
        await using var context = CreateTestContext();

        var plan = AuditEntityPlan.For(context.Model.FindEntityType(typeof(Customer))!);

        Assert.Equal
        (
            (true, typeof(Customer).FullName, "Customers", "Email,Name", nameof(Customer.CustomerId)),
            (plan.IsAudited, plan.EntityTypeName, plan.EntityTable, string.Join(",", plan.Properties.Select(p => p.ColumnName).OrderBy(n => n, StringComparer.Ordinal)), string.Join(",", plan.KeyProperties!.Select(p => p.Name)))
        );
    }



    [Theory]
    [InlineData(typeof(CacheEntry))]
    [InlineData(typeof(AuditHeader))]
    [InlineData(typeof(AuditDetail))]
    public async Task The_audit_tables_and_NotAudited_types_have_a_plan_that_is_not_audited(Type clrType)
    {
        await using var context = CreateTestContext();

        var plan = AuditEntityPlan.For(context.Model.FindEntityType(clrType)!);

        Assert.Equal((false, 0), (plan.IsAudited, plan.Properties.Count));
    }



    /// <summary>
    /// Under TPT a base-class property is a column of the base table, so its name is resolved
    /// there, not against the derived type's table.
    /// </summary>
    [Fact]
    public async Task A_derived_insert_under_TPT_records_base_columns_under_their_base_table_names()
    {
        await using (var seed = new InheritanceContext(Options<InheritanceContext>(), _options))
        {
            await seed.Database.EnsureCreatedAsync();
        }

        var dog = new Dog { Id = 7, Name = "Rex", Breed = "Collie" };
        await using (var context = new InheritanceContext(Options<InheritanceContext>(), _options))
        {
            context.Add(dog);
            await context.SaveChangesAsync();
        }

        await using var verify = new InheritanceContext(Options<InheritanceContext>(), _options);
        var header = await verify.Set<AuditHeader>().Include(h => h.Details).SingleAsync();
        Assert.Equal
        (
            (dog.Id.ToString(System.Globalization.CultureInfo.InvariantCulture), "Breed,animal_name"),
            (header.EntityKey, string.Join(",", header.Details.Select(d => d.ColumnName).OrderBy(c => c, StringComparer.Ordinal)))
        );
        Assert.Equal("Collie", (await verify.Set<Dog>().SingleAsync()).Breed);
    }



#if NET10_0_OR_GREATER
    /// <summary>
    /// A complex collection is one JSON column with no per-member columns, so it is not part of
    /// the plan; the rest of the entity is audited as usual.
    /// </summary>
    [Fact]
    public async Task A_complex_collection_is_left_out_and_the_other_columns_are_audited()
    {
        await using (var seed = new BasketContext(Options<BasketContext>(), _options))
        {
            await seed.Database.EnsureCreatedAsync();
        }

        var basket = new Basket { Label = "weekly", Items = [new BasketItem { Sku = "A1" }] };
        await using (var context = new BasketContext(Options<BasketContext>(), _options))
        {
            context.Add(basket);
            await context.SaveChangesAsync();
        }

        await using var verify = new BasketContext(Options<BasketContext>(), _options);
        var header = await verify.Set<AuditHeader>().Include(h => h.Details).SingleAsync();
        Assert.Equal
        (
            (basket.Id.ToString(System.Globalization.CultureInfo.InvariantCulture), "Label"),
            (header.EntityKey, string.Join(",", header.Details.Select(d => d.ColumnName)))
        );
        Assert.Equal("A1", Assert.Single((await verify.Set<Basket>().SingleAsync()).Items).Sku);
    }
#endif



    private TestDbContext CreateTestContext()
    {
        var options = new DbContextOptionsBuilder<TestDbContext>().UseSqlite(_connection).Options;
        return new TestDbContext(options, new StaticAuditUserProvider("test-user"), _options);
    }



    private DbContextOptions<TContext> Options<TContext>()
        where TContext : DbContext
        => new DbContextOptionsBuilder<TContext>().UseSqlite(_connection).Options;



    private sealed class InheritanceContext : AuditingDbContext
    {
        public InheritanceContext(DbContextOptions<InheritanceContext> options, AuditOptions auditOptions)
            : base(options, new StaticAuditUserProvider("test-user"), auditOptions)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Animal>(animal =>
            {
                // A table per type in the hierarchy is TPT; EF Core 6 has no UseTptMappingStrategy.
                animal.ToTable("Animals");
                animal.Property(a => a.Name).HasColumnName("animal_name");
            });
            modelBuilder.Entity<Dog>().ToTable("Dogs");
        }
    }



    private class Animal
    {
        public int Id { get; set; }

        public string Name { get; set; } = string.Empty;
    }



    private sealed class Dog : Animal
    {
        public string Breed { get; set; } = string.Empty;
    }



#if NET10_0_OR_GREATER
    private sealed class BasketContext : AuditingDbContext
    {
        public BasketContext(DbContextOptions<BasketContext> options, AuditOptions auditOptions)
            : base(options, new StaticAuditUserProvider("test-user"), auditOptions)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Basket>().ComplexCollection(b => b.Items, items => items.ToJson());
        }
    }



    private sealed class Basket
    {
        public int Id { get; set; }

        public string Label { get; set; } = string.Empty;

        public List<BasketItem> Items { get; set; } = [];
    }



    private sealed class BasketItem
    {
        public string Sku { get; set; } = string.Empty;
    }
#endif
}
