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
/// #586: when the interceptor's audit pass, a hook or the commit fails after EF accepted the
/// user's entries, the tracker is put back to its pre-save state, so a retry saves the same
/// changes again instead of finding nothing to save.
/// </summary>
public sealed class InterceptorFailedAuditRestoreTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };

    private readonly Note _kept = new() { NoteId = Guid.NewGuid(), Text = "before" };

    private readonly Note _removed = new() { NoteId = Guid.NewGuid(), Text = "doomed" };



    public InterceptorFailedAuditRestoreTests()
    {
        _connection.Open();

        using var seed = new PlainContext(new DbContextOptionsBuilder<PlainContext>().UseSqlite(_connection).Options, _options);
        seed.Database.EnsureCreated();
        seed.AddRange(_kept, _removed);
        seed.SaveChanges();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_strategy_retry_after_a_failed_audit_pass_saves_every_change_once(bool useAsync)
    {
        var failure = new FailingAuditInsert { FailuresLeft = 1, CreateException = static () => new TransientTestException() };

        await using (var context = CreateContext(failure, hooks: Array.Empty<IAuditRowsWrittenHook>(), retrying: true))
        {
            StageChanges(context);
            var strategy = context.Database.CreateExecutionStrategy();

            var saved = useAsync
                ? await strategy.ExecuteInTransactionAsync(context, (c, ct) => c.SaveChangesAsync(ct), (_, _) => Task.FromResult(false))
                : strategy.ExecuteInTransaction(context, c => c.SaveChanges(), _ => false);

            Assert.Equal((3, 0), (saved, failure.FailuresLeft));
        }

        await AssertSavedOnceAsync(expectedOutbox: 0);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_failed_commit_after_the_hooks_drops_their_work_and_puts_the_entries_back(bool useAsync)
    {
        var commit = new FailingCommit { FailuresLeft = 1 };
        var hook = new OutboxHook();

        await using (var context = CreateContext(commit, new IAuditRowsWrittenHook[] { hook }, retrying: false))
        {
            var tally = StageChanges(context);

            await Assert.ThrowsAsync<InvalidOperationException>(() => SaveAsync(context, useAsync));

            Assert.Equal
            (
                (EntityState.Added, true, EntityState.Modified, EntityState.Deleted, 0),
                (
                    context.Entry(tally).State,
                    context.Entry(tally).Property(t => t.TallyId).IsTemporary,
                    context.Entry(_kept).State,
                    context.Entry(_removed).State,
                    context.ChangeTracker.Entries().Count(e => e.Entity is Outbox or AuditHeader or AuditDetail)
                )
            );

            await SaveAsync(context, useAsync);
            Assert.Equal(2, hook.Calls);
        }

        await AssertSavedOnceAsync(expectedOutbox: 1);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_save_that_keeps_its_changes_pending_fails_without_touching_them(bool useAsync)
    {
        await using var context = CreateContext(new FailingCommit(), Array.Empty<IAuditRowsWrittenHook>(), retrying: false);
        var tally = StageChanges(context);

        await Assert.ThrowsAsync<InvalidOperationException>
        (
            () => useAsync
                ? context.SaveChangesAsync(acceptAllChangesOnSuccess: false)
                : Task.FromResult(context.SaveChanges(acceptAllChangesOnSuccess: false))
        );

        Assert.Equal
        (
            (EntityState.Added, EntityState.Modified, EntityState.Deleted),
            (context.Entry(tally).State, context.Entry(_kept).State, context.Entry(_removed).State)
        );
    }



    // Three changes, one of each kind: an identity-keyed insert, an update and a delete.
    private Tally StageChanges(PlainContext context)
    {
        var tally = new Tally { Label = "new" };
        context.Add(tally);
        context.Attach(_kept).Entity.Text = "after";
        context.Remove(context.Attach(_removed).Entity);
        return tally;
    }



    private async Task AssertSavedOnceAsync(int expectedOutbox)
    {
        await using var read = new PlainContext(new DbContextOptionsBuilder<PlainContext>().UseSqlite(_connection).Options, _options);
        var headers = await read.Set<AuditHeader>().ToListAsync();

        Assert.Equal
        (
            ("new", "after", expectedOutbox, "Delete,Insert,Update", 1),
            (
                string.Join(",", await read.Set<Tally>().Select(t => t.Label).ToListAsync()),
                string.Join(",", await read.Set<Note>().Select(n => n.Text).ToListAsync()),
                await read.Set<Outbox>().CountAsync(),
                string.Join(",", headers.Select(h => h.Operation.ToString()).OrderBy(o => o, StringComparer.Ordinal)),
                headers.Select(h => h.TransactionId).Distinct().Count()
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



    private PlainContext CreateContext(IInterceptor failure, IEnumerable<IAuditRowsWrittenHook> hooks, bool retrying)
    {
        var interceptor = new AuditSaveChangesInterceptor
        (
            new StaticAuditUserProvider("restore-user"),
            _options,
            bulkWriter: null,
            rowsWrittenHooks: hooks
        );

        var builder = new DbContextOptionsBuilder<PlainContext>()
            .UseSqlite(_connection)
            .AddInterceptors(interceptor, failure);

        if (retrying)
        {
            builder.ReplaceService<IExecutionStrategyFactory, RetryOnceStrategyFactory>();
        }

        return new PlainContext(builder.Options, _options);
    }



    private sealed class OutboxHook : IAuditRowsWrittenHook
    {
        public int Calls { get; private set; }



        public void OnAuditRowsWritten(AuditRowsWrittenEventData eventData)
        {
            Calls++;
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
