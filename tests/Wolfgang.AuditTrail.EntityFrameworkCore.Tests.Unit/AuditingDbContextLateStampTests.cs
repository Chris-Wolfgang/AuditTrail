using System;
using System.Collections.Generic;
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
/// A column that a <c>SavingChanges</c> interceptor or event handler sets during the save
/// (a ModifiedAt / ModifiedBy stamp) gets its detail row on the update audit (#600).
/// </summary>
public sealed class AuditingDbContextLateStampTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };

    private readonly NameStampInterceptor _stamp = new();



    public AuditingDbContextLateStampTests()
    {
        _connection.Open();

        using var seed = CreateContext(withInterceptor: false);
        seed.Database.EnsureCreated();
        seed.Database.ExecuteSqlRaw("INSERT INTO Customers (Name, Email) VALUES ('Alice', 'a@example.com')");
    }



    [Fact]
    public async Task A_column_a_saving_interceptor_stamps_is_in_the_async_update_audit()
    {
        await using (var context = CreateContext(withInterceptor: true))
        {
            var alice = await context.Customers.SingleAsync();
            alice.Email = "b@example.com";

            await context.SaveChangesAsync();
        }

        AssertUpdateAudited(new Dictionary<string, string?> { ["Email"] = "b@example.com", ["Name"] = "stamped" });
    }



    [Fact]
    public void A_column_a_saving_interceptor_stamps_is_in_the_sync_update_audit()
    {
        using (var context = CreateContext(withInterceptor: true))
        {
            var alice = context.Customers.Single();
            alice.Email = "b@example.com";

            context.SaveChanges();
        }

        AssertUpdateAudited(new Dictionary<string, string?> { ["Email"] = "b@example.com", ["Name"] = "stamped" });
    }



    [Fact]
    public async Task A_column_a_SavingChanges_event_handler_stamps_is_in_the_update_audit()
    {
        await using (var context = CreateContext(withInterceptor: false))
        {
            context.SavingChanges += static (sender, _) =>
            {
                foreach (var entry in ((DbContext)sender!).ChangeTracker.Entries<Customer>().Where(static e => e.State == EntityState.Modified))
                {
                    entry.Entity.Name = "stamped by event";
                }
            };

            var alice = await context.Customers.SingleAsync();
            alice.Email = "b@example.com";

            await context.SaveChangesAsync();
        }

        AssertUpdateAudited(new Dictionary<string, string?> { ["Email"] = "b@example.com", ["Name"] = "stamped by event" });
    }



    [Fact]
    public async Task An_update_of_only_not_audited_columns_still_writes_no_audit_header()
    {
        await using (var context = CreateContext(withInterceptor: false))
        {
            var alice = await context.Customers.SingleAsync();
            alice.Notes = "internal";

            await context.SaveChangesAsync();
        }

        using var verify = CreateContext(withInterceptor: false);
        Assert.Empty(verify.Set<AuditHeader>().AsNoTracking().ToList());
        Assert.Equal("internal", verify.Customers.AsNoTracking().Single().Notes);
    }



    [Fact]
    public async Task An_update_of_only_not_audited_columns_saved_with_an_insert_gets_no_header_of_its_own()
    {
        await using (var context = CreateContext(withInterceptor: false))
        {
            var alice = await context.Customers.SingleAsync();
            alice.Notes = "internal";
            context.Customers.Add(new Customer { Name = "Bob" });

            await context.SaveChangesAsync();
        }

        using var verify = CreateContext(withInterceptor: false);
        var header = verify.Set<AuditHeader>().AsNoTracking().Single();
        Assert.Equal(AuditOperation.Insert, header.Operation);
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    private TestDbContext CreateContext(bool withInterceptor)
    {
        var builder = new DbContextOptionsBuilder<TestDbContext>()
            .UseSqlite(_connection);

        if (withInterceptor)
        {
            builder.AddInterceptors(_stamp);
        }

        return new TestDbContext(builder.Options, new StaticAuditUserProvider("stamp-user"), _options);
    }



    private void AssertUpdateAudited(Dictionary<string, string?> expected)
    {
        using var verify = CreateContext(withInterceptor: false);

        var header = verify.Set<AuditHeader>()
            .AsNoTracking()
            .Include(h => h.Details)
            .Single();

        Assert.Equal(AuditOperation.Update, header.Operation);
        Assert.Equal
        (
            expected.OrderBy(p => p.Key, StringComparer.Ordinal),
            header.Details
                .Select(d => new KeyValuePair<string, string?>(d.ColumnName, d.ValueText))
                .OrderBy(p => p.Key, StringComparer.Ordinal)
        );
    }



    /// <summary>Sets <see cref="Customer.Name"/> on every modified customer, as a ModifiedBy stamp would.</summary>
    private sealed class NameStampInterceptor : SaveChangesInterceptor
    {
        public override InterceptionResult<int> SavingChanges
        (
            DbContextEventData eventData,
            InterceptionResult<int> result
        )
        {
            Stamp(eventData.Context!);
            return result;
        }



        public override ValueTask<InterceptionResult<int>> SavingChangesAsync
        (
            DbContextEventData eventData,
            InterceptionResult<int> result,
            CancellationToken cancellationToken = default
        )
        {
            Stamp(eventData.Context!);
            return ValueTask.FromResult(result);
        }



        private static void Stamp(DbContext context)
        {
            foreach (var entry in context.ChangeTracker.Entries<Customer>().Where(static e => e.State == EntityState.Modified))
            {
                entry.Entity.Name = "stamped";
            }
        }
    }
}
