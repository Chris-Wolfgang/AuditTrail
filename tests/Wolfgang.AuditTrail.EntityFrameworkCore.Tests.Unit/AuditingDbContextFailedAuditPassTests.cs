using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;

/// <summary>
/// A failed audit pass must not leave its audit rows tracked on the context, or a later
/// save on the same context inserts them for a change that was rolled back (#587).
/// </summary>
public sealed class AuditingDbContextFailedAuditPassTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };

    private readonly FailFirstAuditPassInterceptor _interceptor = new();



    public AuditingDbContextFailedAuditPassTests()
    {
        _connection.Open();

        using var seed = CreateContext();
        seed.Database.EnsureCreated();
    }



    [Fact]
    public async Task A_failed_async_audit_pass_leaves_no_audit_rows_for_a_later_save_to_commit()
    {
        await using (var context = CreateContext())
        {
            context.Customers.Add(new Customer { Name = "Alice" });

            await Assert.ThrowsAsync<InvalidOperationException>(() => context.SaveChangesAsync());

            Assert.Equal(0, TrackedAuditEntryCount(context));

            Assert.Equal(EntityState.Added, context.ChangeTracker.Entries<Customer>().Single().State);
        }

        await AssertAuditingStillWorksAsync();
    }



    [Fact]
    public async Task A_failed_sync_audit_pass_leaves_no_audit_rows_for_a_later_save_to_commit()
    {
        using (var context = CreateContext())
        {
            context.Customers.Add(new Customer { Name = "Alice" });

            Assert.Throws<InvalidOperationException>(() => context.SaveChanges());

            Assert.Equal(0, TrackedAuditEntryCount(context));

            Assert.Equal(EntityState.Added, context.ChangeTracker.Entries<Customer>().Single().State);
        }

        await AssertAuditingStillWorksAsync();
    }



    [Fact]
    public async Task A_save_retried_after_a_failed_async_audit_pass_writes_the_row_and_its_audit_rows()
    {
        await using (var context = CreateContext())
        {
            context.Customers.Add(new Customer { Name = "Alice" });

            await Assert.ThrowsAsync<InvalidOperationException>(() => context.SaveChangesAsync());

            var written = await context.SaveChangesAsync();

            Assert.Equal(1, written);
        }

        await AssertOneAuditedCustomerAsync("Alice");
    }



    [Fact]
    public async Task A_save_retried_after_a_failed_sync_audit_pass_writes_the_row_and_its_audit_rows()
    {
        using (var context = CreateContext())
        {
            context.Customers.Add(new Customer { Name = "Alice" });

            Assert.Throws<InvalidOperationException>(() => context.SaveChanges());

            var written = context.SaveChanges();

            Assert.Equal(1, written);
        }

        await AssertOneAuditedCustomerAsync("Alice");
    }



    [Fact]
    public async Task A_failed_audit_pass_puts_a_modified_entity_back_as_modified()
    {
        using (var seed = CreateContext())
        {
            _interceptor.LetEverythingThrough();
            seed.Customers.Add(new Customer { Name = "Alice" });
            seed.SaveChanges();
            _interceptor.FailNextAuditPass();
        }

        using (var context = CreateContext())
        {
            var customer = context.Customers.Single();
            customer.Name = "Alicia";

            Assert.Throws<InvalidOperationException>(() => context.SaveChanges());

            Assert.Equal(EntityState.Modified, context.Entry(customer).State);
            Assert.Equal(1, context.SaveChanges());
        }

        await using var after = CreateContext();
        Assert.Equal("Alicia", (await after.Customers.SingleAsync()).Name);
        Assert.Equal
        (
            1,
            await after.Set<AuditHeader>().CountAsync(static h => h.Operation == AuditOperation.Update)
        );
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    private TestDbContext CreateContext()
    {
        var builder = new DbContextOptionsBuilder<TestDbContext>()
            .UseSqlite(_connection)
            .AddInterceptors(_interceptor);

        return new TestDbContext(builder.Options, new StaticAuditUserProvider("test-user"), _options);
    }



    private static int TrackedAuditEntryCount(DbContext context)
    {
        return context.ChangeTracker
            .Entries()
            .Count(static e => e.Entity is AuditHeader or AuditDetail);
    }



    /// <summary>
    /// The failed attempt committed nothing, and the next audited save on a fresh context
    /// writes exactly its own header.
    /// </summary>
    private async Task AssertAuditingStillWorksAsync()
    {
        await using (var verify = CreateContext())
        {
            Assert.Equal(0, await verify.Set<AuditHeader>().CountAsync());
            Assert.Equal(0, await verify.Customers.CountAsync());

            verify.Customers.Add(new Customer { Name = "Bob" });
            await verify.SaveChangesAsync();
        }

        await using var after = CreateContext();
        var header = await after.Set<AuditHeader>().Include(h => h.Details).SingleAsync();

        Assert.Equal(AuditOperation.Insert, header.Operation);
        var detailsByColumn = header.Details.ToDictionary(d => d.ColumnName, StringComparer.Ordinal);
        Assert.Equal("Bob", detailsByColumn["Name"].ValueText);
    }



    /// <summary>One customer and exactly one insert header for it were committed.</summary>
    private async Task AssertOneAuditedCustomerAsync(string name)
    {
        await using var after = CreateContext();

        Assert.Equal(name, (await after.Customers.SingleAsync()).Name);

        var header = await after.Set<AuditHeader>().Include(h => h.Details).SingleAsync();
        Assert.Equal(AuditOperation.Insert, header.Operation);
        Assert.Equal(name, header.Details.Single(static d => string.Equals(d.ColumnName, "Name", StringComparison.Ordinal)).ValueText);
    }



    /// <summary>
    /// Throws from the first save that has an added <see cref="AuditHeader"/> tracked —
    /// that is, the audit pass of the first audited save — and lets every other save through.
    /// </summary>
    private sealed class FailFirstAuditPassInterceptor : SaveChangesInterceptor
    {
        private bool _thrown;



        public void LetEverythingThrough()
        {
            _thrown = true;
        }



        public void FailNextAuditPass()
        {
            _thrown = false;
        }



        public override InterceptionResult<int> SavingChanges
        (
            DbContextEventData eventData,
            InterceptionResult<int> result
        )
        {
            ThrowOnFirstAuditPass(eventData.Context!);
            return result;
        }



        public override ValueTask<InterceptionResult<int>> SavingChangesAsync
        (
            DbContextEventData eventData,
            InterceptionResult<int> result,
            CancellationToken cancellationToken = default
        )
        {
            ThrowOnFirstAuditPass(eventData.Context!);
            return ValueTask.FromResult(result);
        }



        private void ThrowOnFirstAuditPass(DbContext context)
        {
            if (!_thrown && context.ChangeTracker.Entries<AuditHeader>().Any(static e => e.State == EntityState.Added))
            {
                _thrown = true;
                throw new InvalidOperationException("Injected audit-pass failure.");
            }
        }
    }
}
