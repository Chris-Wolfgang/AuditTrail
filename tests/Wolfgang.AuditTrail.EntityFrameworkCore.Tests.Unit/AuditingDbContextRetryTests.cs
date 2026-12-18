using System;
using System.Data.Common;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// A retrying execution strategy re-runs the whole save after a transient failure. The
/// retry must save the user's changes again and write exactly one set of audit rows (#585).
/// Each test saves one insert, one update and one delete, fails the first attempt once,
/// and checks the database after the strategy's retry succeeded.
/// </summary>
public sealed class AuditingDbContextRetryTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");

    private readonly AuditOptions _options = new()
    {
        CaptureDeletedValues = true,
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };

    private readonly FaultInjector _fault = new();



    public AuditingDbContextRetryTests()
    {
        _connection.Open();

        using var seed = CreateContext();
        seed.Database.EnsureCreated();
        seed.Database.ExecuteSqlRaw
        (
            "INSERT INTO Customers (Name, Email) VALUES ('Update me', 'old@example.com'), ('Delete me', NULL)"
        );
    }



    [Fact]
    public async Task A_retry_after_a_failed_async_audit_pass_saves_the_changes_with_one_audit_set()
    {
        _fault.FailAuditPass = true;

        await using (var context = CreateContext())
        {
            StageChanges(context);

            await context.SaveChangesAsync();

            AssertTrackerSettled(context);
        }

        AssertSavedOnceWithOneAuditSet();
    }



    [Fact]
    public void A_retry_after_a_failed_sync_audit_pass_saves_the_changes_with_one_audit_set()
    {
        _fault.FailAuditPass = true;

        using (var context = CreateContext())
        {
            StageChanges(context);

            context.SaveChanges();

            AssertTrackerSettled(context);
        }

        AssertSavedOnceWithOneAuditSet();
    }



    [Fact]
    public async Task A_retry_after_a_failed_async_commit_saves_the_changes_with_one_audit_set()
    {
        _fault.FailCommit = true;

        await using (var context = CreateContext())
        {
            StageChanges(context);

            await context.SaveChangesAsync();

            AssertTrackerSettled(context);
        }

        AssertSavedOnceWithOneAuditSet();
    }



    [Fact]
    public void A_retry_after_a_failed_sync_commit_saves_the_changes_with_one_audit_set()
    {
        _fault.FailCommit = true;

        using (var context = CreateContext())
        {
            StageChanges(context);

            context.SaveChanges();

            AssertTrackerSettled(context);
        }

        AssertSavedOnceWithOneAuditSet();
    }



    [Fact]
    public async Task A_retry_undoes_what_a_saving_interceptor_changed_in_the_failed_attempt()
    {
        _fault.FailAuditPass = true;
        _fault.AppendToModifiedNames = "*";

        await using (var context = CreateContext())
        {
            var updated = await context.Customers.SingleAsync(c => c.Name == "Update me");
            updated.Email = "new@example.com";

            await context.SaveChangesAsync();
        }

        await using var verify = CreateContext();
        var saved = await verify.Customers.AsNoTracking().SingleAsync(c => c.Email == "new@example.com");

        Assert.Equal("Update me*", saved.Name);
        Assert.Equal(1, _fault.Failures);
    }



    [Fact]
    public void A_retrying_save_that_succeeds_first_time_runs_once()
    {
        using (var context = CreateContext())
        {
            StageChanges(context);

            context.SaveChanges();
        }

        Assert.Equal(0, _fault.Failures);
        AssertSavedOnceWithOneAuditSet();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    private TestDbContext CreateContext()
    {
        var builder = new DbContextOptionsBuilder<TestDbContext>()
            .UseSqlite(_connection)
            .AddInterceptors(_fault.Saving, _fault.Committing)
            .ReplaceService<IExecutionStrategyFactory, RetryOnceStrategyFactory>();

        return new TestDbContext(builder.Options, new StaticAuditUserProvider("retry-user"), _options);
    }



    private static void StageChanges(TestDbContext context)
    {
        context.Customers.Add(new Customer { Name = "Inserted" });

        var updated = context.Customers.Single(c => c.Name == "Update me");
        updated.Email = "new@example.com";

        context.Customers.Remove(context.Customers.Single(c => c.Name == "Delete me"));
    }



    private static void AssertTrackerSettled(TestDbContext context)
    {
        Assert.DoesNotContain
        (
            context.ChangeTracker.Entries(),
            e => e.State is EntityState.Added or EntityState.Modified or EntityState.Deleted
        );
    }



    private void AssertSavedOnceWithOneAuditSet()
    {
        using var verify = CreateContext();

        var customers = verify.Customers
            .AsNoTracking()
            .OrderBy(c => c.CustomerId)
            .ToList();

        Assert.Equal(new[] { "Update me", "Inserted" }, customers.Select(c => c.Name));
        Assert.Equal("new@example.com", customers[0].Email);

        var headers = verify.Set<AuditHeader>()
            .AsNoTracking()
            .Include(h => h.Details)
            .ToList();

        Assert.Single(headers.Select(h => h.TransactionId).Distinct());
        Assert.Equal
        (
            new[] { AuditOperation.Delete, AuditOperation.Insert, AuditOperation.Update },
            headers.Select(h => h.Operation).OrderBy(o => o)
        );

        var insert = headers.Single(h => h.Operation == AuditOperation.Insert);
        Assert.Equal(customers[1].CustomerId.ToString(System.Globalization.CultureInfo.InvariantCulture), insert.EntityKey);

        var update = headers.Single(h => h.Operation == AuditOperation.Update);
        Assert.Equal("new@example.com", update.Details.Single().ValueText);
    }



    /// <summary>Thrown by the fault interceptor; the test strategy retries on it.</summary>
    private sealed class TransientTestException : Exception
    {
        public TransientTestException()
            : base("Injected transient failure.")
        {
        }
    }



    /// <summary>
    /// EF Core's own <see cref="ExecutionStrategy"/>, retrying on
    /// <see cref="TransientTestException"/> with no delay.
    /// </summary>
    private sealed class RetryOnceStrategy : ExecutionStrategy
    {
        public RetryOnceStrategy(DbContext context)
            : base(context, maxRetryCount: 1, maxRetryDelay: TimeSpan.Zero)
        {
        }



        protected override bool ShouldRetryOn(Exception exception) => exception is TransientTestException;



        protected override TimeSpan? GetNextDelay(Exception lastException)
        {
            return base.GetNextDelay(lastException) is null ? null : TimeSpan.Zero;
        }
    }



    private sealed class RetryOnceStrategyFactory : IExecutionStrategyFactory
    {
        private readonly ICurrentDbContext _current;



        public RetryOnceStrategyFactory(ICurrentDbContext current)
        {
            _current = current;
        }



        public IExecutionStrategy Create() => new RetryOnceStrategy(_current.Context);
    }



    /// <summary>
    /// Fails the first audit pass (a save with an added <see cref="AuditHeader"/>) or the
    /// first commit once, with an exception the strategy treats as transient.
    /// </summary>
    private sealed class FaultInjector
    {
        public bool FailAuditPass { get; set; }

        public bool FailCommit { get; set; }

        public int Failures { get; private set; }

        public string? AppendToModifiedNames { get; set; }



        public FaultInjector()
        {
            Saving = new SavingHook(this);
            Committing = new CommitHook(this);
        }



        public SavingHook Saving { get; }

        public CommitHook Committing { get; }



        public void OnSaving(DbContext context)
        {
            if (AppendToModifiedNames is not null)
            {
                foreach (var entry in context.ChangeTracker.Entries<Customer>().Where(static e => e.State == EntityState.Modified))
                {
                    entry.Entity.Name += AppendToModifiedNames;
                }
            }

            if (FailAuditPass && context.ChangeTracker.Entries<AuditHeader>().Any(static e => e.State == EntityState.Added))
            {
                FailAuditPass = false;
                Failures++;
                throw new TransientTestException();
            }
        }



        public void OnCommitting()
        {
            if (FailCommit)
            {
                FailCommit = false;
                Failures++;
                throw new TransientTestException();
            }
        }
    }



    private sealed class SavingHook : SaveChangesInterceptor
    {
        private readonly FaultInjector _fault;



        public SavingHook(FaultInjector fault)
        {
            _fault = fault;
        }



        public override InterceptionResult<int> SavingChanges
        (
            DbContextEventData eventData,
            InterceptionResult<int> result
        )
        {
            _fault.OnSaving(eventData.Context!);
            return result;
        }



        public override ValueTask<InterceptionResult<int>> SavingChangesAsync
        (
            DbContextEventData eventData,
            InterceptionResult<int> result,
            CancellationToken cancellationToken = default
        )
        {
            _fault.OnSaving(eventData.Context!);
            return ValueTask.FromResult(result);
        }
    }



    private sealed class CommitHook : DbTransactionInterceptor
    {
        private readonly FaultInjector _fault;



        public CommitHook(FaultInjector fault)
        {
            _fault = fault;
        }



        public override InterceptionResult TransactionCommitting
        (
            DbTransaction transaction,
            TransactionEventData eventData,
            InterceptionResult result
        )
        {
            _fault.OnCommitting();
            return result;
        }



        public override ValueTask<InterceptionResult> TransactionCommittingAsync
        (
            DbTransaction transaction,
            TransactionEventData eventData,
            InterceptionResult result,
            CancellationToken cancellationToken = default
        )
        {
            _fault.OnCommitting();
            return ValueTask.FromResult(result);
        }
    }
}
