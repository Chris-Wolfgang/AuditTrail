using System;
using System.Collections.Generic;
using System.Data.Common;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;
using static Wolfgang.AuditTrail.Tests.Unit.TestSupport.SaveModeModel;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// #806: a model may map the <see cref="AuditDetail"/> to <see cref="AuditHeader"/> relationship
/// with a restricting delete behaviour. Putting the tracker back after a failed audit pass must
/// still detach the failed attempt's audit rows without EF's delete fix-up throwing, so the
/// retry saves the change.
/// </summary>
public sealed class RestrictedAuditDetailRestoreTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };



    public RestrictedAuditDetailRestoreTests()
    {
        _connection.Open();

        using var seed = new RestrictedPlainContext(new DbContextOptionsBuilder<RestrictedPlainContext>().UseSqlite(_connection).Options, _options);
        seed.Database.EnsureCreated();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Theory]
    [InlineData(false, false)]
    [InlineData(true, false)]
    [InlineData(false, true)]
    [InlineData(true, true)]
    public async Task A_strategy_retry_after_a_failed_audit_pass_saves_the_change_when_audit_details_restrict_deletes(bool useAsync, bool auditingContext)
    {
        var failure = new FailingAuditInsert { FailuresLeft = 1, CreateException = static () => new TransientTestException() };

        await using (var context = CreateContext(failure, Array.Empty<IAuditRowsWrittenHook>(), auditingContext, retrying: true))
        {
            context.Add(new Note { NoteId = Guid.NewGuid(), Text = "kept" });

            // AuditingDbContext runs the strategy itself; the interceptor path needs the caller to.
            if (auditingContext)
            {
                await SaveAsync(context, useAsync);
            }
            else
            {
                var strategy = context.Database.CreateExecutionStrategy();

                _ = useAsync
                    ? await strategy.ExecuteInTransactionAsync(context, (c, ct) => c.SaveChangesAsync(ct), (_, _) => Task.FromResult(false))
                    : strategy.ExecuteInTransaction(context, c => c.SaveChanges(), _ => false);
            }

            Assert.Equal(0, failure.FailuresLeft);
        }

        await AssertSavedOnceAsync(expectedOutbox: 0);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_failed_commit_after_the_hooks_puts_the_entries_back_when_audit_details_restrict_deletes(bool useAsync)
    {
        var commit = new FailingCommit { FailuresLeft = 1 };
        var hook = new OutboxHook();

        await using (var context = CreateContext(commit, new IAuditRowsWrittenHook[] { hook }, auditingContext: false, retrying: false))
        {
            var note = context.Add(new Note { NoteId = Guid.NewGuid(), Text = "kept" }).Entity;

            var thrown = await Assert.ThrowsAsync<InvalidOperationException>(() => SaveAsync(context, useAsync));

            Assert.Equal
            (
                ("commit failed", EntityState.Added, 0),
                (
                    thrown.Message,
                    context.Entry(note).State,
                    context.ChangeTracker.Entries().Count(e => e.Entity is Outbox or AuditHeader or AuditDetail)
                )
            );

            await SaveAsync(context, useAsync);
        }

        await AssertSavedOnceAsync(expectedOutbox: 1);
    }



    private async Task AssertSavedOnceAsync(int expectedOutbox)
    {
        await using var read = new RestrictedPlainContext(new DbContextOptionsBuilder<RestrictedPlainContext>().UseSqlite(_connection).Options, _options);

        Assert.Equal
        (
            ("kept", expectedOutbox, 1, true),
            (
                string.Join(",", await read.Set<Note>().Select(n => n.Text).ToListAsync()),
                await read.Set<Outbox>().CountAsync(),
                await read.Set<AuditHeader>().CountAsync(),
                await read.Set<AuditDetail>().AnyAsync()
            )
        );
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



    private DbContext CreateContext(IInterceptor failure, IEnumerable<IAuditRowsWrittenHook> hooks, bool auditingContext, bool retrying)
    {
        if (auditingContext)
        {
            var audited = new DbContextOptionsBuilder<RestrictedAuditedContext>()
                .UseSqlite(_connection)
                .AddInterceptors(failure)
                .ReplaceService<IExecutionStrategyFactory, RetryOnceStrategyFactory>();

            return new RestrictedAuditedContext(audited.Options, _options, hooks);
        }

        var interceptor = new AuditSaveChangesInterceptor
        (
            new StaticAuditUserProvider("restrict-user"),
            _options,
            bulkWriter: null,
            rowsWrittenHooks: hooks
        );

        var plain = new DbContextOptionsBuilder<RestrictedPlainContext>()
            .UseSqlite(_connection)
            .AddInterceptors(interceptor, failure);

        if (retrying)
        {
            plain.ReplaceService<IExecutionStrategyFactory, RetryOnceStrategyFactory>();
        }

        return new RestrictedPlainContext(plain.Options, _options);
    }



    private static void RestrictAuditDetails(ModelBuilder modelBuilder)
    {
        modelBuilder
            .Entity<AuditDetail>()
            .HasOne(detail => detail.Header)
            .WithMany(header => header.Details)
            .HasForeignKey(detail => detail.HeaderId)
            .OnDelete(DeleteBehavior.Restrict);
    }



    private sealed class RestrictedPlainContext : PlainContext
    {
        public RestrictedPlainContext(DbContextOptions options, AuditOptions auditOptions)
            : base(options, auditOptions)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            RestrictAuditDetails(modelBuilder);
        }
    }



    private sealed class RestrictedAuditedContext : AuditedContext
    {
        public RestrictedAuditedContext(DbContextOptions options, AuditOptions auditOptions, IEnumerable<IAuditRowsWrittenHook> hooks)
            : base(options, auditOptions, bulkWriter: null, hooks)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            RestrictAuditDetails(modelBuilder);
        }
    }



    private sealed class OutboxHook : IAuditRowsWrittenHook
    {
        public void OnAuditRowsWritten(AuditRowsWrittenEventData eventData)
        {
            eventData.DbContext.Add(new Outbox { Payload = eventData.TransactionId.ToString() });
        }



        public Task OnAuditRowsWrittenAsync(AuditRowsWrittenEventData eventData, CancellationToken cancellationToken)
        {
            OnAuditRowsWritten(eventData);
            return Task.CompletedTask;
        }
    }



    /// <summary>Throws while committing, as often as asked.</summary>
    private sealed class FailingCommit : DbTransactionInterceptor
    {
        public int FailuresLeft { get; set; }



        public override InterceptionResult TransactionCommitting(DbTransaction transaction, TransactionEventData eventData, InterceptionResult result)
        {
            Check();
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
            Check();
            return ValueTask.FromResult(result);
        }



        private void Check()
        {
            if (FailuresLeft > 0)
            {
                FailuresLeft--;
                throw new InvalidOperationException("commit failed");
            }
        }
    }
}
