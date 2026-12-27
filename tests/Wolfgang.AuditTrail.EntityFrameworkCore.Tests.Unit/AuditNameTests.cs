using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Internal;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;
#if NET10_0_OR_GREATER
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.EntityFrameworkCore.Design.Internal;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Scaffolding;
using Microsoft.Extensions.DependencyInjection;
#endif

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// #738: <see cref="AuditNameAttribute"/> and <c>HasAuditName(...)</c> set the names written to
/// <see cref="AuditHeader.EntityType"/> and <see cref="AuditDetail.ColumnName"/>, so a history keeps
/// one name across a rename.
/// </summary>
public sealed class AuditNameTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");



    public AuditNameTests()
    {
        _connection.Open();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Fact]
    public async Task Attribute_names_replace_the_entity_type_and_column_names_but_not_the_table()
    {
        await SaveAsync(new NamesContext(Options<NamesContext>()), new Client { Id = 1, PhoneNumber = "555", Email = "a@b" });

        Assert.Equal
        (
            "Shop.Customer Clients Email=a@b Phone=555",
            Describe(Single<NamesContext>())
        );
    }



    [Fact]
    public async Task Fluent_names_work_on_their_own_with_the_generic_and_non_generic_builders()
    {
        await SaveAsync(new NamesContext(Options<NamesContext>()), new Supplier { Id = 1, Contact = "Ann", Notes = "n" });

        Assert.Equal
        (
            "Shop.Vendor Suppliers Memo=n Person=Ann",
            Describe(Single<NamesContext>())
        );
    }



    [Fact]
    public async Task A_fluent_name_wins_over_the_attribute()
    {
        await SaveAsync(new NamesContext(Options<NamesContext>()), new Courier { Id = 1, Vehicle = "van" });

        Assert.Equal
        (
            "Fluent.Courier Couriers Transport=van",
            Describe(Single<NamesContext>())
        );
    }



    [Fact]
    public async Task Rows_written_before_and_after_a_rename_share_the_names()
    {
        await SaveAsync(new BeforeRenameContext(Options<BeforeRenameContext>()), new Customer { Id = 1, Phone = "111" });
        await SaveAsync(new AfterRenameContext(Options<AfterRenameContext>()), new Client { Id = 2, PhoneNumber = "222", Email = "e" });

        await using var context = new AfterRenameContext(Options<AfterRenameContext>());
        var rows = context.Set<AuditHeader>()
            .Include(h => h.Details)
            .AsEnumerable()
            .OrderBy(h => h.EntityKey, StringComparer.Ordinal)
            .Select(h => $"{h.EntityKey}:{h.EntityType}:{h.Details.Single(d => d.ValueText is "111" or "222").ColumnName}");

        Assert.Equal
        (
            new[] { $"1:{typeof(Customer).FullName}:Phone", $"2:{typeof(Customer).FullName}:Phone" },
            rows
        );
    }



    [Fact]
    public async Task Two_entity_types_with_one_audit_name_fail_the_first_save()
    {
        await using var context = new DuplicateTypesContext(Options<DuplicateTypesContext>());
        await context.Database.EnsureCreatedAsync();
        context.Add(new Supplier { Id = 1, Contact = "x" });

        var error = await Assert.ThrowsAsync<InvalidOperationException>(() => context.SaveChangesAsync());

        Assert.Contains("2 audited entity types are recorded as 'Shop.Vendor'", error.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task Two_properties_with_one_audit_name_fail_the_first_save()
    {
        await using var context = new DuplicatePropertiesContext(Options<DuplicatePropertiesContext>());
        await context.Database.EnsureCreatedAsync();
        context.Add(new Client { Id = 1, PhoneNumber = "1", Email = "2" });

        var error = await Assert.ThrowsAsync<InvalidOperationException>(() => context.SaveChangesAsync());

        Assert.Contains("Shop.Customer has 2 audited properties recorded as 'Phone'", error.Message, StringComparison.Ordinal);
    }



#if NET8_0_OR_GREATER
    [Fact]
    public async Task A_name_on_a_complex_property_prefixes_its_members()
    {
        await SaveAsync
        (
            new NamesContext(Options<NamesContext>()),
            new Parcel { Id = 1, Size = new Dimensions { Width = 2, Height = 3 }, Weight = new Mass { Grams = 4 } }
        );

        Assert.Equal
        (
            $"{typeof(Parcel).FullName} Parcels Dim_H=3 Dim_Width=2 Kilo=4",
            Describe(Single<NamesContext>())
        );
    }
#endif



    [Fact]
    public void The_runtime_model_keeps_the_fluent_names()
    {
        using var context = new NamesContext(Options<NamesContext>());
        var supplier = context.Model.FindEntityType(typeof(Supplier))!;

        Assert.Equal
        (
            "Shop.Vendor Person Memo",
            string.Join
            (
                " ",
                AuditNameAnnotation.Find(supplier),
                AuditNameAnnotation.Find(supplier.FindProperty(nameof(Supplier.Contact))!),
                AuditNameAnnotation.Find(supplier.FindProperty(nameof(Supplier.Notes))!)
            )
        );
    }



    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public void An_empty_or_white_space_name_is_rejected(string name)
    {
        Assert.Equal
        (
            "name name name",
            string.Join
            (
                " ",
                Assert.Throws<ArgumentException>(() => new AuditNameAttribute(name)).ParamName,
                Assert.Throws<ArgumentException>(() => new ModelBuilder().Entity<Client>().HasAuditName(name)).ParamName,
                Assert.Throws<ArgumentException>(() => new ModelBuilder().Entity<Client>().Property(c => c.Email).HasAuditName(name)).ParamName
            )
        );
    }



    [Fact]
    public void A_name_longer_than_the_audit_columns_is_rejected()
    {
        var name = new string('x', AuditNameAttribute.MaxLength + 1);

        var error = Assert.Throws<ArgumentException>(() => new AuditNameAttribute(name));

        Assert.Equal("name", error.ParamName);
        Assert.Equal(256, new AuditNameAttribute(new string('x', 256)).Name.Length);
    }



    [Fact]
    public void Null_arguments_throw_ArgumentNullException()
    {
        Assert.Throws<ArgumentNullException>(() => new AuditNameAttribute(null!));
        Assert.Throws<ArgumentNullException>(() => ((EntityTypeBuilder<Client>)null!).HasAuditName("n"));
        Assert.Throws<ArgumentNullException>(() => ((EntityTypeBuilder)null!).HasAuditName("n"));
        Assert.Throws<ArgumentNullException>(() => ((PropertyBuilder<string>)null!).HasAuditName("n"));
        Assert.Throws<ArgumentNullException>(() => ((PropertyBuilder)null!).HasAuditName("n"));
    }



#if NET10_0_OR_GREATER
    /// <summary>
    /// <c>dotnet ef dbcontext optimize</c> writes the names into the compiled model: the fluent
    /// names on <c>Supplier</c> (3), <c>Courier</c> (2) and the duplicate-free <c>Client</c> (0).
    /// </summary>
    [Fact]
    public void The_compiled_model_generator_writes_the_names_into_the_generated_model()
    {
        using var context = new NamesContext(Options<NamesContext>());
        var options = new CompiledModelCodeGenerationOptions
        {
            ContextType = typeof(NamesContext),
            ModelNamespace = "Generated",
            Language = "C#",
            UseNullableReferenceTypes = true,
        };

#pragma warning disable EF1001
        var services = new DesignTimeServicesBuilder
        (
            typeof(NamesContext).Assembly,
            typeof(NamesContext).Assembly,
            new OperationReporter(handler: null),
            Array.Empty<string>()
        )
            .Build(context);
#pragma warning restore EF1001
        var code = string.Concat
        (
            services
                .GetRequiredService<ICompiledModelCodeGeneratorSelector>()
                .Select(options)
                .GenerateModel(context.GetService<IDesignTimeModel>().Model, options)
                .Select(file => file.Code)
        );

        Assert.Equal(5, code.Split("\"" + AuditNameAnnotation.Name + "\"").Length - 1);
    }
#endif



    private DbContextOptions<TContext> Options<TContext>()
        where TContext : DbContext
        => new DbContextOptionsBuilder<TContext>().UseSqlite(_connection).Options;



    private static async Task SaveAsync(DbContext context, object entity)
    {
        await using (context)
        {
            await context.Database.EnsureCreatedAsync();
            context.Add(entity);
            await context.SaveChangesAsync();
        }
    }



    private AuditHeader Single<TContext>()
        where TContext : DbContext
    {
        using var context = (TContext)Activator.CreateInstance(typeof(TContext), Options<TContext>())!;
        return context.Set<AuditHeader>().Include(h => h.Details).Single();
    }



    private static string Describe(AuditHeader header)
        => string.Join
        (
            " ",
            new[] { header.EntityType, header.EntityTable }
                .Concat(header.Details.Select(d => $"{d.ColumnName}={d.ValueText}").OrderBy(s => s, StringComparer.Ordinal))
        );



    // EF Core reads and writes these properties by reflection, so some accessors have no caller in code.
    // ReSharper disable UnusedAutoPropertyAccessor.Local
    private sealed class Customer
    {
        public int Id { get; set; }

        public string? Phone { get; set; }
    }



    [AuditName("Shop.Customer")]
    private sealed class Client
    {
        public int Id { get; set; }

        [AuditName("Phone")]
        public string? PhoneNumber { get; set; }

        public string? Email { get; set; }
    }



    private sealed class Supplier
    {
        public int Id { get; set; }

        public string? Contact { get; set; }

        public string? Notes { get; set; }
    }



    [AuditName("Attribute.Courier")]
    private sealed class Courier
    {
        public int Id { get; set; }

        [AuditName("Attribute.Vehicle")]
        public string? Vehicle { get; set; }
    }



#if NET8_0_OR_GREATER
    private sealed class Parcel
    {
        public int Id { get; set; }

        [AuditName("Dim")]
        public Dimensions Size { get; set; } = new();

        public Mass Weight { get; set; } = new();
    }



    private sealed class Dimensions
    {
        public int Width { get; set; }

        [AuditName("H")]
        public int Height { get; set; }
    }



    private sealed class Mass
    {
        [AuditName("Kilo")]
        public int Grams { get; set; }
    }
#endif
    // ReSharper restore UnusedAutoPropertyAccessor.Local



    private abstract class AuditedBase : AuditingDbContext
    {
        protected AuditedBase(DbContextOptions options)
            : base(options, new StaticAuditUserProvider("test-user"), new AuditOptions())
        {
        }
    }



    private sealed class NamesContext : AuditedBase
    {
        public NamesContext(DbContextOptions<NamesContext> options)
            : base(options)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Client>().ToTable("Clients").Property(c => c.Id).ValueGeneratedNever();
            modelBuilder.Entity<Supplier>().ToTable("Suppliers").HasAuditName("Shop.Vendor").Property(s => s.Contact).HasAuditName("Person");
            ((PropertyBuilder)modelBuilder.Entity<Supplier>().Property(s => s.Notes)).HasAuditName("Memo");
            ((EntityTypeBuilder)modelBuilder.Entity<Supplier>()).HasAuditName("Shop.Vendor");
            modelBuilder.Entity<Courier>().ToTable("Couriers").HasAuditName("Fluent.Courier").Property(c => c.Vehicle).HasAuditName("Transport");
#if NET8_0_OR_GREATER
            modelBuilder.Entity<Parcel>(b =>
            {
                b.ToTable("Parcels");
                b.ComplexProperty(p => p.Size);
                b.ComplexProperty(p => p.Weight);
            });
#endif
        }
    }



    private sealed class BeforeRenameContext : AuditedBase
    {
        public BeforeRenameContext(DbContextOptions<BeforeRenameContext> options)
            : base(options)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Customer>().ToTable("People").Property(c => c.Id).ValueGeneratedNever();
        }
    }



    private sealed class AfterRenameContext : AuditedBase
    {
        public AfterRenameContext(DbContextOptions<AfterRenameContext> options)
            : base(options)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Client>(b =>
            {
                b.ToTable("People");
                b.Property(c => c.Id).ValueGeneratedNever();
                b.Property(c => c.PhoneNumber).HasColumnName("Phone");
                b.Ignore(c => c.Email);
                b.HasAuditName(typeof(Customer).FullName!);
            });
        }
    }



    private sealed class DuplicateTypesContext : AuditedBase
    {
        public DuplicateTypesContext(DbContextOptions<DuplicateTypesContext> options)
            : base(options)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Supplier>().HasAuditName("Shop.Vendor");
            modelBuilder.Entity<Courier>().HasAuditName("Shop.Vendor");
        }
    }



    private sealed class DuplicatePropertiesContext : AuditedBase
    {
        public DuplicatePropertiesContext(DbContextOptions<DuplicatePropertiesContext> options)
            : base(options)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Client>().Property(c => c.Email).HasAuditName("Phone");
        }
    }
}
