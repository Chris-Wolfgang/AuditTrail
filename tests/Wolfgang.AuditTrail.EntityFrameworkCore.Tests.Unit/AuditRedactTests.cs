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

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// #706: a redacted property (<see cref="AuditRedactAttribute"/> or <c>.AuditRedact()</c>) still
/// records that it changed, by whom and when, but never its value, in both models.
/// </summary>
public sealed class AuditRedactTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");



    public AuditRedactTests()
    {
        _connection.Open();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task An_insert_records_redacted_columns_without_their_values(bool interceptor)
    {
        await SeedAsync(interceptor);

        Assert.Equal
        (
            new[]
            {
                "CardNumber=<null>:Redacted",
                "Name=Ann:String",
                "Note=<null>:String",
                "Pin=<null>:Redacted",
                "Ssn=<null>:Redacted",
            },
            Details(interceptor, AuditOperation.Insert)
        );
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task An_update_of_only_a_redacted_column_writes_a_row_without_its_value(bool interceptor)
    {
        await SeedAsync(interceptor);

        await using (var context = CreateContext(interceptor))
        {
            var customer = await context.Set<Customer>().SingleAsync();
            customer.CardNumber = "5555444433331111";
            await context.SaveChangesAsync();
        }

        var header = Assert.Single(Headers(interceptor), h => h.Operation == AuditOperation.Update);
        Assert.Equal
        (
            "test-user CardNumber=<null>:Redacted",
            header.UserId + " " + string.Join(",", Details(interceptor, AuditOperation.Update))
        );
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task An_update_that_leaves_a_redacted_column_alone_writes_no_row_for_it(bool interceptor)
    {
        await SeedAsync(interceptor);

        await using (var context = CreateContext(interceptor))
        {
            var customer = await context.Set<Customer>().SingleAsync();
            customer.Name = "Bea";
            await context.SaveChangesAsync();
        }

        Assert.Equal(new[] { "Name=Bea:String" }, Details(interceptor, AuditOperation.Update));
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_delete_with_captured_values_records_redacted_columns_without_their_values(bool interceptor)
    {
        await SeedAsync(interceptor);

        await using (var context = CreateContext(interceptor))
        {
            context.Remove(await context.Set<Customer>().SingleAsync());
            await context.SaveChangesAsync();
        }

        Assert.Equal
        (
            new[]
            {
                "CardNumber=<null>:Redacted",
                "Name=Ann:String",
                "Note=<null>:String",
                "Pin=<null>:Redacted",
                "Ssn=<null>:Redacted",
            },
            Details(interceptor, AuditOperation.Delete)
        );
    }



    [Fact]
    public async Task Redacted_columns_and_database_set_redacted_columns_still_save_their_real_values()
    {
        await SeedAsync(interceptor: false);
        var receiptId = Guid.NewGuid();
        await using (var context = CreateContext(interceptor: false))
        {
            context.Add(new Receipt { Id = receiptId });
            await context.SaveChangesAsync();
        }

        await using var verify = CreateContext(interceptor: false);
        var customer = await verify.Set<Customer>().SingleAsync();
        var receipt = await verify.Set<Receipt>().SingleAsync();

        Assert.Equal
        (
            $"4111111111111111|123-45-6789|1234|hidden|<null> {receiptId}|issued|stamp",
            $"{customer.CardNumber}|{customer.Ssn}|{customer.Pin}|{customer.Secret}|{customer.Note ?? "<null>"} {receipt.Id}|{receipt.IssuedAt}|{receipt.Stamp}"
        );
    }



    [Fact]
    public void The_runtime_model_keeps_the_fluent_settings()
    {
        using var context = CreateContext(interceptor: false);
        var customer = context.Model.FindEntityType(typeof(Customer))!;

        Assert.Equal
        (
            "CardNumber=False Name=False Pin=True Ssn=True",
            string.Join
            (
                " ",
                new[] { nameof(Customer.CardNumber), nameof(Customer.Name), nameof(Customer.Pin), nameof(Customer.Ssn) }
                    .Select(name => $"{name}={AuditRedactAnnotation.IsSet(customer.FindProperty(name)!)}")
            )
        );
    }



    [Fact]
    public void A_redacted_column_set_by_the_database_does_not_need_its_value_read_back()
    {
        using var context = CreateContext(interceptor: false);
        var plan = AuditEntityPlan.For(context.Model.FindEntityType(typeof(Receipt))!);

        Assert.Equal
        (
            new[] { "Receipt.IssuedAt" },
            plan.StoreGeneratedMembers
        );
    }



    [Fact]
    public void A_null_builder_throws_ArgumentNullException()
    {
        Assert.Throws<ArgumentNullException>(() => ((PropertyBuilder<string>)null!).AuditRedact());
        Assert.Throws<ArgumentNullException>(() => ((PropertyBuilder)null!).AuditRedact());
    }



    private async Task SeedAsync(bool interceptor)
    {
        await using (var context = CreateContext(interceptor))
        {
            await context.Database.EnsureCreatedAsync();
        }

        await using var seed = CreateContext(interceptor);
        seed.Add
        (
            new Customer
            {
                Id = 1,
                Name = "Ann",
                CardNumber = "4111111111111111",
                Ssn = "123-45-6789",
                Pin = "1234",
                Secret = "hidden",
            }
        );
        await seed.SaveChangesAsync();
    }



    private List<AuditHeader> Headers(bool interceptor)
    {
        using var context = CreateContext(interceptor);
        return context.Set<AuditHeader>().ToList();
    }



    private string[] Details(bool interceptor, AuditOperation operation)
    {
        using var context = CreateContext(interceptor);
        var details = context.Set<AuditHeader>()
            .Include(h => h.Details)
            .Where(h => h.Operation == operation)
            .AsEnumerable()
            .SelectMany(h => h.Details)
            .Select(d => $"{d.ColumnName}={d.ValueText ?? "<null>"}:{d.ValueType}")
            .ToArray();
        Array.Sort(details, StringComparer.Ordinal);
        return details;
    }



    private DbContext CreateContext(bool interceptor)
    {
        var auditOptions = new AuditOptions { CaptureDeletedValues = true };
        var userProvider = new StaticAuditUserProvider("test-user");
        if (!interceptor)
        {
            var options = new DbContextOptionsBuilder<AuditedModel>()
                .UseSqlite(_connection)
                .Options;
            return new AuditedModel(options, userProvider, auditOptions);
        }

        var interceptorOptions = new DbContextOptionsBuilder<PlainModel>()
            .UseSqlite(_connection)
            .AddInterceptors(new AuditSaveChangesInterceptor(userProvider, auditOptions))
            .Options;
        return new PlainModel(interceptorOptions, auditOptions);
    }



    private static void ConfigureModel(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Customer>().Property(c => c.Id).ValueGeneratedNever();
        modelBuilder.Entity<Customer>().Property(c => c.Ssn).AuditRedact();
        ((PropertyBuilder)modelBuilder.Entity<Customer>().Property(c => c.Pin)).AuditRedact();
        modelBuilder.Entity<Receipt>().Property(r => r.IssuedAt).HasDefaultValueSql("'issued'");
        modelBuilder.Entity<Receipt>().Property(r => r.Stamp).HasDefaultValueSql("'stamp'").AuditRedact();
    }



    // EF Core reads and writes these properties by reflection, so some accessors have no caller in code.
    // ReSharper disable UnusedAutoPropertyAccessor.Local
    private sealed class Customer
    {
        public int Id { get; set; }

        public string Name { get; set; } = "";

        public string? Note { get; set; }

        [AuditRedact]
        public string? CardNumber { get; set; }

        public string? Ssn { get; set; }

        public string? Pin { get; set; }

        [AuditRedact]
        [NotAudited]
        public string? Secret { get; set; }
    }



    private sealed class Receipt
    {
        public Guid Id { get; set; }

        public string? IssuedAt { get; set; }

        public string? Stamp { get; set; }
    }
    // ReSharper restore UnusedAutoPropertyAccessor.Local



    private sealed class AuditedModel : AuditingDbContext
    {
        public AuditedModel(DbContextOptions<AuditedModel> options, IAuditUserProvider userProvider, AuditOptions auditOptions)
            : base(options, userProvider, auditOptions)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            ConfigureModel(modelBuilder);
        }
    }



    private sealed class PlainModel : DbContext
    {
        private readonly AuditOptions _auditOptions;



        public PlainModel(DbContextOptions<PlainModel> options, AuditOptions auditOptions)
            : base(options)
        {
            _auditOptions = auditOptions;
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyAuditing(_auditOptions);
            ConfigureModel(modelBuilder);
        }
    }
}
