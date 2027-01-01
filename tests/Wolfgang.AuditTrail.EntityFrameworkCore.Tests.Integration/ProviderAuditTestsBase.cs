using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Integration.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Integration;

/// <summary>
/// Shared integration-test body. One concrete subclass per provider supplies the
/// fixture (SQL Server / PostgreSQL / MySQL / Oracle / Db2) via <see cref="IClassFixture{TFixture}"/>.
/// </summary>
public abstract class ProviderAuditTestsBase<TFixture> : IClassFixture<TFixture>
    where TFixture : class, IProviderFixture
{
    private readonly TFixture _fixture;

    protected ProviderAuditTestsBase(TFixture fixture)
    {
        _fixture = fixture;
    }

    private TestDbContext NewContext(bool captureDeletedValues = false)
    {
        var options = new AuditOptions
        {
            CaptureDeletedValues = captureDeletedValues,
            ValueSerializer = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };
        var userProvider = new StaticAuditUserProvider("test-user");
        return new TestDbContext(_fixture.CreateContextOptions(), userProvider, options);
    }

    [SkippableFact]
    public async Task SaveChangesAsync_when_inserting_writes_a_header_with_the_generated_primary_key()
    {
        Skip.IfNot(_fixture.Available, _fixture.UnavailableReason);

        int customerId;
        var context = NewContext();
        await using (context)
        {
            await context.Database.EnsureDeletedAsync();
            await context.Database.EnsureCreatedAsync();

            var alice = new Customer { Name = "Alice", Email = "alice@example.com" };
            context.Customers.Add(alice);
            await context.SaveChangesAsync();
            customerId = alice.CustomerId;
        }

        var verify = NewContext();
        await using (verify)
        {
            var header = await verify.Set<AuditHeader>().Include(h => h.Details).SingleAsync();
            Assert.Equal(AuditOperation.Insert, header.Operation);
            Assert.Equal(
                customerId.ToString(System.Globalization.CultureInfo.InvariantCulture),
                header.EntityKey);

            var details = header.Details.ToDictionary(d => d.ColumnName, StringComparer.Ordinal);
            Assert.Equal("Alice", details["Name"].ValueText);
            Assert.Equal("alice@example.com", details["Email"].ValueText);
        }
    }

    [SkippableFact]
    public async Task SaveChangesAsync_when_user_transaction_rolls_back_writes_no_audit_rows()
    {
        Skip.IfNot(_fixture.Available, _fixture.UnavailableReason);

        var context = NewContext();
        await using (context)
        {
            await context.Database.EnsureDeletedAsync();
            await context.Database.EnsureCreatedAsync();

            await using var tx = await context.Database.BeginTransactionAsync();
            context.Customers.Add(new Customer { Name = "Alice" });
            await context.SaveChangesAsync();
            await tx.RollbackAsync();
        }

        var verify = NewContext();
        await using (verify)
        {
            Assert.Empty(await verify.Set<AuditHeader>().ToListAsync());
        }
    }

    [SkippableFact]
    public async Task SaveChangesAsync_when_inserting_multiple_entities_shares_one_TransactionId()
    {
        Skip.IfNot(_fixture.Available, _fixture.UnavailableReason);

        var context = NewContext();
        await using (context)
        {
            await context.Database.EnsureDeletedAsync();
            await context.Database.EnsureCreatedAsync();

            context.Customers.Add(new Customer { Name = "Alice" });
            context.Customers.Add(new Customer { Name = "Bob" });
            await context.SaveChangesAsync();
        }

        var verify = NewContext();
        await using (verify)
        {
            var headers = await verify.Set<AuditHeader>().ToListAsync();
            Assert.Equal(2, headers.Count);
            Assert.Single(headers.Select(h => h.TransactionId).Distinct());
        }
    }

    [SkippableFact]
    public async Task SaveChangesAsync_when_updating_writes_one_detail_per_changed_column()
    {
        Skip.IfNot(_fixture.Available, _fixture.UnavailableReason);

        var customerId = await RecreateWithOneCustomerAsync();

        var context = NewContext();
        await using (context)
        {
            var alice = await context.Customers.SingleAsync();
            alice.Email = "alice@example.org";
            await context.SaveChangesAsync();
        }

        var verify = NewContext();
        await using (verify)
        {
            var header = await verify.Set<AuditHeader>()
                .Include(h => h.Details)
                .SingleAsync(h => h.Operation == AuditOperation.Update);
            Assert.Equal
            (
                customerId.ToString(System.Globalization.CultureInfo.InvariantCulture),
                header.EntityKey
            );

            var detail = Assert.Single(header.Details);
            Assert.Equal("Email", detail.ColumnName);
            Assert.Equal("alice@example.org", detail.ValueText);
        }
    }

    [SkippableFact]
    public async Task SaveChangesAsync_when_deleting_with_CaptureDeletedValues_writes_the_last_values()
    {
        Skip.IfNot(_fixture.Available, _fixture.UnavailableReason);

        var customerId = await RecreateWithOneCustomerAsync();

        var context = NewContext(captureDeletedValues: true);
        await using (context)
        {
            context.Customers.Remove(await context.Customers.SingleAsync());
            await context.SaveChangesAsync();
        }

        var verify = NewContext();
        await using (verify)
        {
            Assert.Empty(await verify.Customers.ToListAsync());

            var header = await verify.Set<AuditHeader>()
                .Include(h => h.Details)
                .SingleAsync(h => h.Operation == AuditOperation.Delete);
            Assert.Equal
            (
                customerId.ToString(System.Globalization.CultureInfo.InvariantCulture),
                header.EntityKey
            );

            var details = header.Details.ToDictionary(d => d.ColumnName, d => d.ValueText, StringComparer.Ordinal);
            Assert.Equal("Alice", details["Name"]);
            Assert.Equal("alice@example.com", details["Email"]);
        }
    }

    [SkippableFact]
    public async Task SaveChangesAsync_when_saving_several_entities_numbers_the_headers_from_zero()
    {
        Skip.IfNot(_fixture.Available, _fixture.UnavailableReason);

        await RecreateWithOneCustomerAsync();

        var context = NewContext(captureDeletedValues: true);
        await using (context)
        {
            var alice = await context.Customers.SingleAsync();
            alice.Name = "Alice B";
            context.Customers.Add(new Customer { Name = "Bob" });
            context.Customers.Add(new Customer { Name = "Carol" });
            await context.SaveChangesAsync();
        }

        var verify = NewContext();
        await using (verify)
        {
            // The update is in the second save only, so its header names that save.
            var transactionId = (await verify.Set<AuditHeader>().SingleAsync(h => h.Operation == AuditOperation.Update)).TransactionId;

            var ordered = await verify.Set<AuditHeader>()
                .Where(h => h.TransactionId == transactionId)
                .OrderBy(h => h.Ordinal)
                .ToListAsync();
            Assert.Equal(new[] { 0, 1, 2 }, ordered.Select(h => h.Ordinal));
            // Ordinals follow the change tracker's order, which is EF Core's to choose.
            Assert.Equal
            (
                new[] { AuditOperation.Insert, AuditOperation.Insert, AuditOperation.Update },
                ordered.Select(h => h.Operation).OrderBy(o => o)
            );
        }
    }

    /// <summary>Drops and recreates the database with one audited customer, Alice; returns her key.</summary>
    private async Task<int> RecreateWithOneCustomerAsync()
    {
        var context = NewContext();
        await using (context)
        {
            await context.Database.EnsureDeletedAsync();
            await context.Database.EnsureCreatedAsync();

            var alice = new Customer { Name = "Alice", Email = "alice@example.com" };
            context.Customers.Add(alice);
            await context.SaveChangesAsync();
            return alice.CustomerId;
        }
    }
}
