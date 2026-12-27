using System;
using System.Collections.Generic;
using System.Data.Common;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage;
using Microsoft.Extensions.DependencyInjection;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// <see cref="IAuditRowsWrittenHook"/> (#687): called after a save's audit rows are inserted
/// and before it commits, on both the <see cref="AuditingDbContext"/> and the
/// <see cref="AuditSaveChangesInterceptor"/> path, sync and async.
/// </summary>
public sealed class AuditRowsWrittenHookTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };



    public AuditRowsWrittenHookTests()
    {
        _connection.Open();

        using var seed = new PlainContext(new DbContextOptionsBuilder<PlainContext>().UseSqlite(_connection).Options, _options);
        seed.Database.EnsureCreated();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    public static TheoryData<bool, bool> Paths => new()
    {
        { false, false },
        { false, true },
        { true, false },
        { true, true },
    };



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_hook_sees_the_save_transaction_id_and_its_rows_inside_the_open_transaction(bool interceptor, bool useAsync)
    {
        var hook = new RecordingHook();

        await using (var context = CreateContext(interceptor, hook))
        {
            context.Add(new Customer { Name = "Ann" });
            await SaveAsync(context, useAsync);
        }

        var call = Assert.Single(hook.Calls);
        var header = Assert.Single(await ReadAsync(db => db.Set<AuditHeader>().Include(h => h.Details).ToListAsync()));
        Assert.Equal
        (
            (useAsync, true, header.TransactionId, header.HeaderId, typeof(Customer).FullName, header.Details.Count),
            (call.WasAsync, call.InTransaction, call.TransactionId, call.HeaderIds.Single(), call.EntityTypes.Single(), call.DetailCount)
        );
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task Entities_a_hook_adds_are_saved_with_the_save_and_get_no_audit_rows(bool interceptor, bool useAsync)
    {
        var hook = new RecordingHook
        {
            OnCall = data => data.DbContext.Add(new CacheEntry { Payload = data.TransactionId.ToString() }),
        };

        await using (var context = CreateContext(interceptor, hook))
        {
            context.Add(new Customer { Name = "Ann" });
            await SaveAsync(context, useAsync);
        }

        var header = Assert.Single(await ReadAsync(db => db.Set<AuditHeader>().ToListAsync()));
        var outbox = Assert.Single(await ReadAsync(db => db.Set<CacheEntry>().ToListAsync()));
        Assert.Equal(header.TransactionId.ToString(), outbox.Payload);
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_throwing_hook_rolls_back_the_data_the_audit_rows_and_what_it_added(bool interceptor, bool useAsync)
    {
        var hook = new RecordingHook
        {
            OnCall = data =>
            {
                data.DbContext.Add(new CacheEntry { Payload = "outbox" });
                throw new InvalidOperationException("hook failed");
            },
        };

        await using (var context = CreateContext(interceptor, hook))
        {
            context.Add(new Customer { Name = "Ann" });
            var error = await Assert.ThrowsAsync<InvalidOperationException>(() => SaveAsync(context, useAsync));
            Assert.Equal("hook failed", error.Message);
            Assert.DoesNotContain(context.ChangeTracker.Entries(), e => e.Entity is CacheEntry or AuditHeader or AuditDetail);
        }

        await AssertNothingSavedAsync();
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_hook_that_changes_an_audit_row_fails_the_save_and_rolls_it_back(bool interceptor, bool useAsync)
    {
        var hook = new RecordingHook { OnCall = data => data.Headers[0].UserId = "someone-else" };

        await using (var context = CreateContext(interceptor, hook))
        {
            context.Add(new Customer { Name = "Ann" });
            var error = await Assert.ThrowsAsync<InvalidOperationException>(() => SaveAsync(context, useAsync));
            Assert.Contains("read-only", error.Message, StringComparison.Ordinal);
        }

        await AssertNothingSavedAsync();
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_save_with_no_audited_changes_does_not_call_the_hooks(bool interceptor, bool useAsync)
    {
        var hook = new RecordingHook();

        await using (var context = CreateContext(interceptor, hook))
        {
            context.Add(new CacheEntry { Payload = "not audited" });
            await SaveAsync(context, useAsync);
        }

        Assert.Empty(hook.Calls);
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_hook_that_saves_its_own_entities_is_not_audited_and_not_called_again(bool interceptor, bool useAsync)
    {
        var hook = new RecordingHook
        {
            OnCall = data => data.DbContext.Add(new CacheEntry { Payload = "saved by the hook" }),
            SaveInHook = true,
        };

        await using (var context = CreateContext(interceptor, hook))
        {
            context.Add(new Customer { Name = "Ann" });
            await SaveAsync(context, useAsync);
        }

        Assert.Single(hook.Calls);
        Assert.Single(await ReadAsync(db => db.Set<AuditHeader>().ToListAsync()));
        Assert.Single(await ReadAsync(db => db.Set<CacheEntry>().ToListAsync()));
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task Inside_a_caller_transaction_what_the_hook_wrote_rolls_back_with_it(bool interceptor, bool useAsync)
    {
        var hook = new RecordingHook { OnCall = data => data.DbContext.Add(new CacheEntry { Payload = "outbox" }) };

        await using (var context = CreateContext(interceptor, hook))
        {
            await using var transaction = await context.Database.BeginTransactionAsync();
            context.Add(new Customer { Name = "Ann" });
            await SaveAsync(context, useAsync);

            Assert.Same(transaction.GetDbTransaction(), Assert.Single(hook.Calls).Transaction);
            await transaction.RollbackAsync();
        }

        await AssertNothingSavedAsync();
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task Hooks_run_in_registration_order(bool interceptor)
    {
        var order = new List<string>();
        var first = new RecordingHook { OnCall = _ => order.Add("first") };
        var second = new RecordingHook { OnCall = _ => order.Add("second") };

        await using (var context = CreateContext(interceptor, first, second))
        {
            context.Add(new Customer { Name = "Ann" });
            await SaveAsync(context, useAsync: false);
        }

        Assert.Equal(["first", "second"], order);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_retried_save_discards_what_the_failed_attempt_hooks_did_and_runs_them_again(bool useAsync)
    {
        await using (var seed = CreateContext(interceptor: false))
        {
            seed.AddRange(new CacheEntry { Payload = "keep me" }, new CacheEntry { Payload = "do not delete me" });
            await seed.SaveChangesAsync();
        }

        var attempts = 0;
        CacheEntry? changed = null;
        var hook = new RecordingHook
        {
            OnCall = data =>
            {
                data.DbContext.Add(new CacheEntry { Payload = "outbox" });
                if (++attempts == 1)
                {
                    var tracked = data.DbContext.Set<CacheEntry>().OrderBy(c => c.CacheEntryId).ToList();
                    changed = tracked[0];
                    changed.Payload = "changed by the failed attempt";
                    data.DbContext.Remove(tracked[1]);
                    throw new TransientTestException();
                }
            },
        };

        await using (var context = CreateContext(interceptor: false, retrying: true, hooks: hook))
        {
            context.Add(new Customer { Name = "Ann" });
            await SaveAsync(context, useAsync);

            Assert.Equal("keep me", changed!.Payload);
        }

        var payloads = await ReadAsync(db => db.Set<CacheEntry>().OrderBy(c => c.CacheEntryId).Select(c => c.Payload).ToListAsync());
        Assert.Equal(2, hook.Calls.Count);
        Assert.Single(await ReadAsync(db => db.Set<AuditHeader>().ToListAsync()));
        Assert.Equal(["keep me", "do not delete me", "outbox"], payloads);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_commit_that_fails_for_good_leaves_nothing_the_hook_added_in_the_tracker(bool useAsync)
    {
        var hook = new RecordingHook { OnCall = data => data.DbContext.Add(new CacheEntry { Payload = "outbox" }) };

        await using (var context = CreateContext(interceptor: false, failCommit: true, hooks: hook))
        {
            context.Add(new Customer { Name = "Ann" });
            await Assert.ThrowsAsync<InvalidOperationException>(() => SaveAsync(context, useAsync));

            Assert.DoesNotContain(context.ChangeTracker.Entries(), e => e.Entity is CacheEntry or AuditHeader or AuditDetail);
        }

        await AssertNothingSavedAsync();
    }



    [Fact]
    public async Task UseAuditing_passes_the_registered_hooks_to_the_interceptor()
    {
        var hook = new RecordingHook();
        var services = new ServiceCollection();
        services.AddEfCoreAuditing<DefaultCtorTestUserProvider>();
        services.AddSingleton<IAuditRowsWrittenHook>(hook);
        await using var provider = services.BuildServiceProvider();

        var builder = new DbContextOptionsBuilder<PlainContext>()
            .UseSqlite(_connection);
        builder.UseAuditing(provider);
        var options = builder.Options;
        await using (var context = new PlainContext(options, provider.GetRequiredService<AuditOptions>()))
        {
            context.Add(new Customer { Name = "Ann" });
            await context.SaveChangesAsync();
        }

        Assert.Single(hook.Calls);
    }



    [Fact]
    public void The_interceptor_rejects_a_null_hook()
    {
        var error = Assert.Throws<ArgumentException>
        (
            () => new AuditSaveChangesInterceptor(new StaticAuditUserProvider("u"), _options, bulkWriter: null, rowsWrittenHooks: [null!])
        );
        Assert.Equal("rowsWrittenHooks", error.ParamName);
    }



    [Fact]
    public void AuditingDbContext_rejects_a_null_hook()
    {
        var error = Assert.Throws<ArgumentException>(() => CreateContext(interceptor: false, hooks: (IAuditRowsWrittenHook)null!));
        Assert.Equal("rowsWrittenHooks", error.ParamName);
    }



    [Fact]
    public void The_event_data_keeps_what_it_is_given_and_rejects_nulls()
    {
        using var context = CreateContext(interceptor: true);
        var transactionId = Guid.NewGuid();
        var headers = new List<AuditHeader>();

        var data = new AuditRowsWrittenEventData(context, transactionId, headers);

        Assert.Equal((context, transactionId, (IReadOnlyList<AuditHeader>)headers), (data.DbContext, data.TransactionId, data.Headers));
        Assert.Equal("dbContext", Assert.Throws<ArgumentNullException>(() => new AuditRowsWrittenEventData(null!, transactionId, headers)).ParamName);
        Assert.Equal("headers", Assert.Throws<ArgumentNullException>(() => new AuditRowsWrittenEventData(context, transactionId, null!)).ParamName);
    }



    private DbContext CreateContext(bool interceptor, params IAuditRowsWrittenHook[] hooks)
    {
        return CreateContext(interceptor, retrying: false, failCommit: false, hooks);
    }



    private DbContext CreateContext(bool interceptor, bool retrying = false, bool failCommit = false, params IAuditRowsWrittenHook[] hooks)
    {
        var userProvider = new StaticAuditUserProvider("test-user");

        if (interceptor)
        {
            var interceptorOptions = new DbContextOptionsBuilder<PlainContext>()
                .UseSqlite(_connection)
                .AddInterceptors(new AuditSaveChangesInterceptor(userProvider, _options, bulkWriter: null, hooks))
                .Options;
            return new PlainContext(interceptorOptions, _options);
        }

        var builder = new DbContextOptionsBuilder<HookedContext>().UseSqlite(_connection);
        if (retrying)
        {
            builder.ReplaceService<IExecutionStrategyFactory, RetryOnceStrategyFactory>();
        }

        if (failCommit)
        {
            builder.AddInterceptors(new FailingCommit());
        }

        return new HookedContext(builder.Options, userProvider, _options, hooks);
    }



    private static async Task SaveAsync(DbContext context, bool useAsync)
    {
        if (useAsync)
        {
            await context.SaveChangesAsync();
        }
        else
        {
            context.SaveChanges();
        }
    }



    private async Task<T> ReadAsync<T>(Func<PlainContext, Task<T>> read)
    {
        await using var db = new PlainContext(new DbContextOptionsBuilder<PlainContext>().UseSqlite(_connection).Options, _options);
        return await read(db);
    }



    private async Task AssertNothingSavedAsync()
    {
        var counts = await ReadAsync
        (
            async db => (await db.Set<Customer>().CountAsync(), await db.Set<AuditHeader>().CountAsync(), await db.Set<CacheEntry>().CountAsync())
        );
        Assert.Equal((0, 0, 0), counts);
    }



    private sealed record Call
    (
        bool WasAsync,
        bool InTransaction,
        DbTransaction? Transaction,
        Guid TransactionId,
        IReadOnlyList<Guid> HeaderIds,
        IReadOnlyList<string> EntityTypes,
        int DetailCount
    );



    private sealed class RecordingHook : IAuditRowsWrittenHook
    {
        public List<Call> Calls { get; } = [];

        public Action<AuditRowsWrittenEventData>? OnCall { get; init; }

        public bool SaveInHook { get; init; }



        public void OnAuditRowsWritten(AuditRowsWrittenEventData eventData)
        {
            Record(eventData, wasAsync: false);
            if (SaveInHook)
            {
                eventData.DbContext.SaveChanges();
            }
        }



        public async Task OnAuditRowsWrittenAsync(AuditRowsWrittenEventData eventData, CancellationToken cancellationToken)
        {
            Record(eventData, wasAsync: true);
            if (SaveInHook)
            {
                await eventData.DbContext.SaveChangesAsync(cancellationToken);
            }
        }



        private void Record(AuditRowsWrittenEventData eventData, bool wasAsync)
        {
            var transaction = eventData.DbContext.Database.CurrentTransaction;
            Calls.Add
            (
                new Call
                (
                    wasAsync,
                    transaction is not null,
                    transaction?.GetDbTransaction(),
                    eventData.TransactionId,
                    eventData.Headers.Select(h => h.HeaderId).ToList(),
                    eventData.Headers.Select(h => h.EntityType).ToList(),
                    eventData.Headers.Sum(h => h.Details.Count)
                )
            );
            OnCall?.Invoke(eventData);
        }
    }



    private sealed class PlainContext : DbContext
    {
        private readonly AuditOptions _auditOptions;



        public PlainContext(DbContextOptions<PlainContext> options, AuditOptions auditOptions)
            : base(options)
        {
            _auditOptions = auditOptions;
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Customer>();
            modelBuilder.Entity<CacheEntry>();
            modelBuilder.ApplyAuditing(_auditOptions);
        }
    }



    private sealed class HookedContext : AuditingDbContext
    {
        public HookedContext
        (
            DbContextOptions<HookedContext> options,
            IAuditUserProvider userProvider,
            AuditOptions auditOptions,
            IEnumerable<IAuditRowsWrittenHook> hooks
        )
            : base(options, userProvider, auditOptions, bulkWriter: null, rowsWrittenHooks: hooks)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Customer>();
            modelBuilder.Entity<CacheEntry>();
            base.OnModelCreating(modelBuilder);
        }
    }



    public sealed class TransientTestException : Exception
    {
        public TransientTestException()
            : base("Injected transient failure.")
        {
        }
    }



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



    private sealed class FailingCommit : DbTransactionInterceptor
    {
        public override InterceptionResult TransactionCommitting
        (
            DbTransaction transaction,
            TransactionEventData eventData,
            InterceptionResult result
        )
        {
            throw new InvalidOperationException("commit failed");
        }



        public override ValueTask<InterceptionResult> TransactionCommittingAsync
        (
            DbTransaction transaction,
            TransactionEventData eventData,
            InterceptionResult result,
            CancellationToken cancellationToken = default
        )
        {
            throw new InvalidOperationException("commit failed");
        }
    }
}
