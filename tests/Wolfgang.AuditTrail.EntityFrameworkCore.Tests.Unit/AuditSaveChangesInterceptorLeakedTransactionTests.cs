using System;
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
/// An interceptor registered after <see cref="AuditSaveChangesInterceptor"/> that throws
/// from <c>SavingChanges</c> leaves the audit interceptor's owned transaction open, and
/// EF raises no failure hook. The next save must roll that transaction back rather than
/// join it and commit it (#598).
/// </summary>
public sealed class AuditSaveChangesInterceptorLeakedTransactionTests : IDisposable
{
    private const string OrphanInsert = "INSERT INTO \"Customers\" (\"Name\") VALUES ('Orphan')";

    private readonly SqliteConnection _connection = new("Filename=:memory:");

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };

    private readonly AuditSaveChangesInterceptor _audit;

    private readonly ThrowOnceSavingInterceptor _throwing = new();



    public AuditSaveChangesInterceptorLeakedTransactionTests()
    {
        _audit = new AuditSaveChangesInterceptor(new StaticAuditUserProvider("test-user", null), _options);
        _connection.Open();

        using var seed = CreateContext();
        seed.Database.EnsureCreated();
    }



    [Fact]
    public async Task The_next_async_save_rolls_back_a_transaction_a_later_interceptor_leaked()
    {
        await using (var context = CreateContext())
        {
            context.Customers.Add(new Customer { Name = "Failed" });
            await Assert.ThrowsAsync<InvalidOperationException>(() => context.SaveChangesAsync());

            // Work done on the context while the leaked transaction is still current.
            await context.Database.ExecuteSqlRawAsync(OrphanInsert);

            context.ChangeTracker.Clear();
            context.Customers.Add(new Customer { Name = "Next" });
            await context.SaveChangesAsync();

            Assert.Null(context.Database.CurrentTransaction);
        }

        await AssertOnlyTheNextSaveWasCommittedAsync();
    }



    [Fact]
    public async Task The_next_sync_save_rolls_back_a_transaction_a_later_interceptor_leaked()
    {
        using (var context = CreateContext())
        {
            context.Customers.Add(new Customer { Name = "Failed" });
            Assert.Throws<InvalidOperationException>(() => context.SaveChanges());

            context.Database.ExecuteSqlRaw(OrphanInsert);

            context.ChangeTracker.Clear();
            context.Customers.Add(new Customer { Name = "Next" });
            context.SaveChanges();

            Assert.Null(context.Database.CurrentTransaction);
        }

        await AssertOnlyTheNextSaveWasCommittedAsync();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    private InterceptorTestDbContext CreateContext()
    {
        var builder = new DbContextOptionsBuilder<InterceptorTestDbContext>()
            .UseSqlite(_connection)
            .AddInterceptors(_audit, _throwing);

        return new InterceptorTestDbContext(builder.Options, _options);
    }



    private async Task AssertOnlyTheNextSaveWasCommittedAsync()
    {
        await using var verify = CreateContext();

        var customer = await verify.Customers.SingleAsync();
        Assert.Equal("Next", customer.Name);

        var header = await verify.Set<AuditHeader>().SingleAsync();
        Assert.Equal(AuditOperation.Insert, header.Operation);
    }



    /// <summary>
    /// Throws from the first <c>SavingChanges</c> it sees, after the audit interceptor
    /// (registered before it) has opened its owned transaction.
    /// </summary>
    private sealed class ThrowOnceSavingInterceptor : SaveChangesInterceptor
    {
        private bool _thrown;



        public override InterceptionResult<int> SavingChanges
        (
            DbContextEventData eventData,
            InterceptionResult<int> result
        )
        {
            ThrowOnce();
            return result;
        }



        public override ValueTask<InterceptionResult<int>> SavingChangesAsync
        (
            DbContextEventData eventData,
            InterceptionResult<int> result,
            CancellationToken cancellationToken = default
        )
        {
            ThrowOnce();
            return ValueTask.FromResult(result);
        }



        private void ThrowOnce()
        {
            if (!_thrown)
            {
                _thrown = true;
                throw new InvalidOperationException("Injected failure from a later interceptor.");
            }
        }
    }
}
