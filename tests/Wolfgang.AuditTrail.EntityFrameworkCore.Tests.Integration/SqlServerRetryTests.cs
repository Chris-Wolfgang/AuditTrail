using System;
using System.Data.Common;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Integration.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Integration;



/// <summary>
/// SQL Server's retrying strategy (<c>EnableRetryOnFailure</c>) re-runs an audited save
/// after a transient failure in the audit pass or the commit. The retry must insert the
/// business row again, with a key the database generates (an explicit value for an
/// IDENTITY column would fail), and write exactly one audit set (#585).
/// </summary>
public sealed class SqlServerRetryTests : IClassFixture<SqlServerFixture>
{
    private readonly SqlServerFixture _fixture;



    public SqlServerRetryTests(SqlServerFixture fixture)
    {
        _fixture = fixture;
    }



    [SkippableFact]
    public async Task A_retry_after_a_failed_audit_pass_inserts_the_row_once_with_one_audit_header()
    {
        Skip.IfNot(_fixture.Available, _fixture.UnavailableReason);

        await AssertRetryWritesOnceAsync(static fault => fault.FailAuditPass = true);
    }



    [SkippableFact]
    public async Task A_retry_after_a_failed_commit_inserts_the_row_once_with_one_audit_header()
    {
        Skip.IfNot(_fixture.Available, _fixture.UnavailableReason);

        await AssertRetryWritesOnceAsync(static fault => fault.FailCommit = true);
    }



    private async Task AssertRetryWritesOnceAsync(Action<FaultInjector> arm)
    {
        var fault = new FaultInjector();
        int customerId;
        await using (var context = NewContext(fault))
        {
            await context.Database.EnsureDeletedAsync();
            await context.Database.EnsureCreatedAsync();
            arm(fault);

            var alice = new Customer { Name = "Alice" };
            context.Customers.Add(alice);
            await context.SaveChangesAsync();
            customerId = alice.CustomerId;
        }

        Assert.Equal(1, fault.Failures);

        await using var verify = NewContext(fault);
        var customer = await verify.Customers.AsNoTracking().SingleAsync();
        var header = await verify.Set<AuditHeader>().AsNoTracking().SingleAsync();

        Assert.Equal(customerId, customer.CustomerId);
        Assert.Equal(customerId.ToString(System.Globalization.CultureInfo.InvariantCulture), header.EntityKey);
    }



    private TestDbContext NewContext(FaultInjector fault)
    {
        var options = new DbContextOptionsBuilder<TestDbContext>(_fixture.CreateContextOptions(sql => sql.ExecutionStrategy(d => new RetryOnTestFailureStrategy(d))))
            .AddInterceptors(fault.Saving, fault.Committing)
            .Options;

        return new TestDbContext
        (
            options,
            new StaticAuditUserProvider("retry-user"),
            new AuditOptions
            {
                ValueSerializer = new StringAuditValueSerializer(),
                EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
            }
        );
    }



    private sealed class TransientTestException : Exception
    {
        public TransientTestException()
            : base("Injected transient failure.")
        {
        }
    }



    /// <summary>
    /// The strategy <c>EnableRetryOnFailure</c> installs, also treating the injected
    /// exception as transient, with no delay between attempts.
    /// </summary>
    private sealed class RetryOnTestFailureStrategy : SqlServerRetryingExecutionStrategy
    {
        public RetryOnTestFailureStrategy(ExecutionStrategyDependencies dependencies)
            : base(dependencies, maxRetryCount: 1, maxRetryDelay: TimeSpan.Zero, errorNumbersToAdd: Array.Empty<int>())
        {
        }



        protected override bool ShouldRetryOn(Exception exception)
            => exception is TransientTestException || base.ShouldRetryOn(exception);



        protected override TimeSpan? GetNextDelay(Exception lastException)
            => base.GetNextDelay(lastException) is null ? null : TimeSpan.Zero;
    }



    private sealed class FaultInjector
    {
        public FaultInjector()
        {
            Saving = new SavingHook(this);
            Committing = new CommitHook(this);
        }



        public bool FailAuditPass { get; set; }

        public bool FailCommit { get; set; }

        public int Failures { get; private set; }

        public SaveChangesInterceptor Saving { get; }

        public DbTransactionInterceptor Committing { get; }



        public void OnSaving(DbContext context)
        {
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
