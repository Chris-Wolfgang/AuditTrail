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
/// The fluent <c>NotAudited()</c> (#690): an exclusion set in the model, alone or with
/// <see cref="NotAuditedAttribute"/>, and kept in the runtime and compiled models.
/// </summary>
public sealed class NotAuditedFluentTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");



    public NotAuditedFluentTests()
    {
        _connection.Open();

        using var seed = CreateContext();
        seed.Database.EnsureCreated();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Fact]
    public async Task An_entity_type_excluded_fluently_writes_no_audit_rows()
    {
        await using (var context = CreateContext())
        {
            context.Add(new Invoice { Id = 1, Number = "INV-1" });
            await context.SaveChangesAsync();
        }

        Assert.Empty(Headers());
    }



    [Fact]
    public async Task An_entity_type_excluded_both_fluently_and_by_attribute_writes_no_audit_rows()
    {
        await using (var context = CreateContext())
        {
            context.Add(new Ledger { Id = 1, Text = "posted" });
            await context.SaveChangesAsync();
        }

        Assert.Empty(Headers());
    }



    [Fact]
    public async Task A_property_excluded_fluently_gets_no_detail_on_insert()
    {
        await AddCustomerAsync();

        Assert.Equal(new[] { "Name=Ann" }, Details(AuditOperation.Insert));
    }



    [Fact]
    public async Task An_update_of_only_fluently_excluded_properties_writes_no_audit_rows()
    {
        await AddCustomerAsync();

        await using (var context = CreateContext())
        {
            var customer = await context.Set<Customer>().SingleAsync();
            customer.ChangeSeq++;
            customer.Version = "v2";
            await context.SaveChangesAsync();
        }

        Assert.DoesNotContain(Headers(), h => h.Operation == AuditOperation.Update);
    }



    [Fact]
    public async Task An_update_records_only_the_properties_that_are_not_excluded()
    {
        await AddCustomerAsync();

        await using (var context = CreateContext())
        {
            var customer = await context.Set<Customer>().SingleAsync();
            customer.ChangeSeq++;
            customer.Version = "v2";
            customer.Name = "Bea";
            await context.SaveChangesAsync();
        }

        Assert.Equal(new[] { "Name=Bea" }, Details(AuditOperation.Update));
    }



    [Fact]
    public async Task The_non_generic_builders_exclude_too()
    {
        await using (var context = CreateContext())
        {
            context.Add(new Note { Id = 1, Body = "hello", Draft = "secret" });
            context.Add(new Memo { Id = 1, Body = "skipped" });
            await context.SaveChangesAsync();
        }

        var header = Assert.Single(Headers());
        Assert.EndsWith(nameof(Note), header.EntityType, StringComparison.Ordinal);
        Assert.Equal(new[] { "Body=hello" }, Details(AuditOperation.Insert));
    }



    [Fact]
    public async Task Excluded_entity_types_and_properties_are_still_saved()
    {
        await AddCustomerAsync();
        await using (var context = CreateContext())
        {
            context.Add(new Invoice { Id = 1, Number = "INV-1" });
            context.Add(new Ledger { Id = 1, Text = "posted" });
            context.Add(new Note { Id = 1, Body = "hello", Draft = "secret" });
            context.Add(new Memo { Id = 1, Body = "skipped" });
            await context.SaveChangesAsync();
        }

        await using var verify = CreateContext();
        var customer = await verify.Set<Customer>().SingleAsync();
        var note = await verify.Set<Note>().SingleAsync();
        var invoice = await verify.Set<Invoice>().SingleAsync();
        var ledger = await verify.Set<Ledger>().SingleAsync();
        var memo = await verify.Set<Memo>().SingleAsync();

        Assert.Equal
        (
            "1|Ann|1|v1 1|hello|secret 1|INV-1 1|posted 1|skipped",
            string.Join
            (
                " ",
                $"{customer.Id}|{customer.Name}|{customer.ChangeSeq}|{customer.Version}",
                $"{note.Id}|{note.Body}|{note.Draft}",
                $"{invoice.Id}|{invoice.Number}",
                $"{ledger.Id}|{ledger.Text}",
                $"{memo.Id}|{memo.Body}"
            )
        );
    }



    [Fact]
    public void The_runtime_model_keeps_the_exclusions()
    {
        using var context = CreateContext();

        Assert.True(NotAuditedAnnotation.IsSet(context.Model.FindEntityType(typeof(Invoice))!));
        Assert.True(NotAuditedAnnotation.IsSet(context.Model.FindEntityType(typeof(Customer))!.FindProperty(nameof(Customer.ChangeSeq))!));
        Assert.False(NotAuditedAnnotation.IsSet(context.Model.FindEntityType(typeof(Customer))!.FindProperty(nameof(Customer.Name))!));
    }



    [Fact]
    public void A_null_builder_throws_ArgumentNullException()
    {
        Assert.Throws<ArgumentNullException>(() => ((EntityTypeBuilder<Invoice>)null!).NotAudited());
        Assert.Throws<ArgumentNullException>(() => ((EntityTypeBuilder)null!).NotAudited());
        Assert.Throws<ArgumentNullException>(() => ((PropertyBuilder<int>)null!).NotAudited());
        Assert.Throws<ArgumentNullException>(() => ((PropertyBuilder)null!).NotAudited());
    }



#if NET10_0_OR_GREATER
    /// <summary>
    /// <c>dotnet ef dbcontext optimize</c> writes the annotations into the compiled model it
    /// generates: three entity types (<c>Invoice</c>, <c>Memo</c>, <c>Ledger</c>) and three
    /// properties (<c>ChangeSeq</c>, <c>Version</c>, <c>Draft</c>) carry it.
    /// </summary>
    [Fact]
    public void The_compiled_model_generator_writes_the_exclusions_into_the_generated_model()
    {
        using var context = CreateContext();
        var options = new CompiledModelCodeGenerationOptions
        {
            ContextType = typeof(NotAuditedContext),
            ModelNamespace = "Generated",
            Language = "C#",
            UseNullableReferenceTypes = true,
        };

        var code = string.Concat
        (
            CompiledModelGenerator()
                .Select(options)
                .GenerateModel(context.GetService<IDesignTimeModel>().Model, options)
                .Select(file => file.Code)
        );

        Assert.Equal(6, CountOccurrences(code, "\"" + NotAuditedAnnotation.Name + "\""));
    }



    // DesignTimeServicesBuilder is what `dotnet ef` itself uses to find the provider's
    // design-time services; it is marked internal API, so EF1001 is expected here.
    private ICompiledModelCodeGeneratorSelector CompiledModelGenerator()
    {
        using var context = CreateContext();
#pragma warning disable EF1001
        var services = new DesignTimeServicesBuilder
        (
            typeof(NotAuditedContext).Assembly,
            typeof(NotAuditedContext).Assembly,
            new OperationReporter(handler: null),
            Array.Empty<string>()
        )
            .Build(context);
#pragma warning restore EF1001
        return services.GetRequiredService<ICompiledModelCodeGeneratorSelector>();
    }



    private static int CountOccurrences(string text, string value)
    {
        var count = 0;
        for (var i = text.IndexOf(value, StringComparison.Ordinal); i >= 0; i = text.IndexOf(value, i + value.Length, StringComparison.Ordinal))
        {
            count++;
        }

        return count;
    }
#endif



    private async Task AddCustomerAsync()
    {
        await using var context = CreateContext();
        context.Add(new Customer { Id = 1, Name = "Ann", ChangeSeq = 1, Version = "v1" });
        await context.SaveChangesAsync();
    }



    private List<AuditHeader> Headers()
    {
        using var context = CreateContext();
        return context.Set<AuditHeader>().ToList();
    }



    private string[] Details(AuditOperation operation)
    {
        using var context = CreateContext();
        var details = context.Set<AuditHeader>()
            .Include(h => h.Details)
            .Where(h => h.Operation == operation)
            .AsEnumerable()
            .SelectMany(h => h.Details)
            .Select(d => $"{d.ColumnName}={d.ValueText}")
            .ToArray();
        Array.Sort(details, StringComparer.Ordinal);
        return details;
    }



    private NotAuditedContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<NotAuditedContext>()
            .UseSqlite(_connection)
            .Options;
        return new NotAuditedContext(options, new StaticAuditUserProvider("test-user"), new AuditOptions());
    }



    private sealed class Invoice
    {
        public int Id { get; set; }

        public string Number { get; set; } = "";
    }



    [NotAudited]
    private sealed class Ledger
    {
        public int Id { get; set; }

        public string Text { get; set; } = "";
    }



    private sealed class Customer
    {
        public int Id { get; set; }

        public string Name { get; set; } = "";

        public long ChangeSeq { get; set; }

        [NotAudited]
        public string Version { get; set; } = "";
    }



    private sealed class Note
    {
        public int Id { get; set; }

        public string Body { get; set; } = "";

        public string Draft { get; set; } = "";
    }



    private sealed class Memo
    {
        public int Id { get; set; }

        public string Body { get; set; } = "";
    }



    private sealed class NotAuditedContext : AuditingDbContext
    {
        public NotAuditedContext(DbContextOptions<NotAuditedContext> options, IAuditUserProvider provider, AuditOptions auditOptions)
            : base(options, provider, auditOptions)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Invoice>().NotAudited();
            modelBuilder.Entity<Ledger>().NotAudited();
            modelBuilder.Entity<Customer>().Property(c => c.ChangeSeq).NotAudited();
            modelBuilder.Entity<Customer>().Property(c => c.Version).NotAudited();
            modelBuilder.Entity(typeof(Note)).Property(nameof(Note.Draft)).NotAudited();
            modelBuilder.Entity(typeof(Memo)).NotAudited();
        }
    }
}
