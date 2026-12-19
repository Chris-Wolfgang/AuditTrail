using System;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Internal;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// Tests for paths not reached by the main interceptor suite: constructor
/// guards, the sync SavingChanges defensive-cleanup catch, the suppressed-
/// context early-out in SaveChangesFailed, and the
/// <c>acceptAllChangesOnSuccess: false</c> rejection.
/// </summary>
public class AuditSaveChangesInterceptorEdgeCasesTests
{

    private static AuditOptions ValidOptions() => new()
    {
        ValueSerializer     = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };



    // Constructor null guards are covered by NullArgumentGuardTests
    // (Interceptor_ctor_null_userProvider_throws / Interceptor_ctor_null_options_throws).

    [Fact]
    public void Constructor_defaults_value_serializer_when_null()
    {
        var options = new AuditOptions
        {
            ValueSerializer     = null,
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };

        _ = new AuditSaveChangesInterceptor(new StaticAuditUserProvider("u"), options);

        Assert.IsType<StringAuditValueSerializer>(options.ValueSerializer);
    }



    [Fact]
    public void Constructor_defaults_entity_key_serializer_when_null()
    {
        var options = new AuditOptions
        {
            ValueSerializer     = new StringAuditValueSerializer(),
            EntityKeySerializer = null,
        };

        _ = new AuditSaveChangesInterceptor(new StaticAuditUserProvider("u"), options);

        Assert.IsType<PipeDelimitedEntityKeySerializer>(options.EntityKeySerializer);
    }



    [Fact]
    public void Constructor_preserves_consumer_supplied_serializers()
    {
        // The `??=` defaulting must not overwrite non-null serializers the caller set.
        var valueSerializer = new StringAuditValueSerializer();
        var keySerializer = new PipeDelimitedEntityKeySerializer();
        var options = new AuditOptions
        {
            ValueSerializer     = valueSerializer,
            EntityKeySerializer = keySerializer,
        };

        _ = new AuditSaveChangesInterceptor(new StaticAuditUserProvider("u"), options);

        Assert.Same(valueSerializer, options.ValueSerializer);
        Assert.Same(keySerializer, options.EntityKeySerializer);
    }



    // ── Sync SavingChanges defensive cleanup catch ──────────────────────────

    [Fact]
    public void SaveChanges_sync_when_retrying_strategy_throws_in_Begin_releases_interceptor_state()
    {
        // EnsureNonRetryingStrategy throws because the configured strategy
        // reports RetriesOnFailure=true. The interceptor's `try / catch` in
        // SavingChanges must call AbortAudit and rethrow. The throw is the
        // observable; the AbortAudit branch is the coverage target.
        using var connection = new SqliteConnection("Filename=:memory:");
        connection.Open();

        var options = ValidOptions();
        var interceptor = new AuditSaveChangesInterceptor(new StaticAuditUserProvider("u"), options);

        // Seed via a context without the fake strategy — EnsureCreated would
        // otherwise route through the strategy's throwing Execute method.
        var seedBuilder = new DbContextOptionsBuilder<InterceptorTestDbContext>()
            .UseSqlite(connection);
        using (var seed = new InterceptorTestDbContext(seedBuilder.Options, options))
        {
            seed.Database.EnsureCreated();
        }

        var failBuilder = new DbContextOptionsBuilder<InterceptorTestDbContext>()
            .UseSqlite(connection)
            .ReplaceService<IExecutionStrategyFactory, FakeRetryingExecutionStrategyFactory>()
            .AddInterceptors(interceptor);

        using var ctx = new InterceptorTestDbContext(failBuilder.Options, options);
        ctx.Customers.Add(new Customer { Name = "Boom" });

        var ex = Assert.Throws<InvalidOperationException>(() => ctx.SaveChanges());

        // Pin each segment of the actionable message so a formatting change is caught.
        Assert.Contains("cannot open an audit transaction", ex.Message, StringComparison.Ordinal);
        Assert.Contains("enables retries on failure", ex.Message, StringComparison.Ordinal);
        Assert.Contains("EnableRetryOnFailure", ex.Message, StringComparison.Ordinal);
        Assert.Contains("inherit your DbContext from", ex.Message, StringComparison.Ordinal);
        Assert.Contains("AuditingDbContext", ex.Message, StringComparison.Ordinal);
        Assert.Contains("strategy.ExecuteAsync", ex.Message, StringComparison.Ordinal);
        Assert.Contains("ExecuteInTransactionAsync", ex.Message, StringComparison.Ordinal);
        Assert.Contains("Database.CurrentTransaction", ex.Message, StringComparison.Ordinal);
    }



    // ── SaveChangesFailed suppressed-context early-out ──────────────────────

    private const string SuppressKey = "Wolfgang.AuditTrail.Suppress";
    private const string OwnedTxKey  = "Wolfgang.AuditTrail.OwnedTransaction";



    [Fact]
    public void SaveChangesFailed_when_context_is_suppressed_leaves_the_owned_transaction_alone()
    {
        // Suppression is the documented escape hatch for nested SaveChanges
        // calls inside the audit pass; a failed nested save must not roll back
        // or dispose the outer pass's owned transaction. Drives the
        // `IsSuppressed(context)` early-return in SaveChangesFailed.
        using var fixture = new InterceptorFixture();
        var interceptor = new AuditSaveChangesInterceptor(fixture.UserProvider, fixture.Options);

        using var ctx = fixture.CreateContext();
        var ownedTx = new RecordingTransaction();
        ctx.SetItem(OwnedTxKey, ownedTx);
        ctx.SetItem(SuppressKey, value: true);

        interceptor.SaveChangesFailed(CreateErrorEventData(ctx));

        Assert.False(ownedTx.RollbackAttempted);
        Assert.False(ownedTx.Disposed);
        Assert.Same
        (
            ownedTx,
            ctx.GetItem<IDbContextTransaction>(OwnedTxKey)
        );
    }



    [Fact]
    public async Task SaveChangesFailedAsync_when_context_is_suppressed_leaves_the_owned_transaction_alone()
    {
        using var fixture = new InterceptorFixture();
        var interceptor = new AuditSaveChangesInterceptor(fixture.UserProvider, fixture.Options);

        await using var ctx = fixture.CreateContext();
        var ownedTx = new RecordingTransaction();
        ctx.SetItem(OwnedTxKey, ownedTx);
        ctx.SetItem(SuppressKey, value: true);

        await interceptor.SaveChangesFailedAsync(CreateErrorEventData(ctx));

        Assert.False(ownedTx.RollbackAttempted);
        Assert.False(ownedTx.Disposed);
        Assert.Same
        (
            ownedTx,
            ctx.GetItem<IDbContextTransaction>(OwnedTxKey)
        );
    }



    [Fact]
    public async Task SaveChangesFailedAsync_when_context_is_not_suppressed_rolls_back_the_owned_transaction()
    {
        // Control case for the two tests above: the same setup without the
        // suppress flag does abort, so their assertions can fail.
        using var fixture = new InterceptorFixture();
        var interceptor = new AuditSaveChangesInterceptor(fixture.UserProvider, fixture.Options);

        await using var ctx = fixture.CreateContext();
        var ownedTx = new RecordingTransaction();
        ctx.SetItem(OwnedTxKey, ownedTx);

        await interceptor.SaveChangesFailedAsync(CreateErrorEventData(ctx));

        Assert.True(ownedTx.RollbackAttempted);
        Assert.True(ownedTx.Disposed);
        Assert.Null(ctx.GetItem<IDbContextTransaction>(OwnedTxKey));
    }



    [Fact]
    public void SaveChangesFailed_when_context_is_not_suppressed_rolls_back_the_owned_transaction()
    {
        using var fixture = new InterceptorFixture();
        var interceptor = new AuditSaveChangesInterceptor(fixture.UserProvider, fixture.Options);

        using var ctx = fixture.CreateContext();
        var ownedTx = new RecordingTransaction();
        ctx.SetItem(OwnedTxKey, ownedTx);

        interceptor.SaveChangesFailed(CreateErrorEventData(ctx));

        Assert.True(ownedTx.RollbackAttempted);
        Assert.True(ownedTx.Disposed);
        Assert.Null(ctx.GetItem<IDbContextTransaction>(OwnedTxKey));
    }



    [Fact]
    public async Task RecordingTransaction_Commit_and_CommitAsync_throw_NotSupportedException()
    {
        // Pins the "should never happen" Commit guards of the fake below.
        var tx = new RecordingTransaction();

        Assert.Throws<NotSupportedException>(() => tx.Commit());
        await Assert.ThrowsAsync<NotSupportedException>(() => tx.CommitAsync());
    }



    private static DbContextErrorEventData CreateErrorEventData(DbContext ctx) => new
    (
        eventDefinition:    null!,
        messageGenerator:   NoDiagnosticMessage.Format,
        context:            ctx,
        exception:          new InvalidOperationException("ignored")
    );



    /// <summary>IDbContextTransaction fake that records rollback and dispose calls.</summary>
    private sealed class RecordingTransaction : IDbContextTransaction
    {
        public bool RollbackAttempted { get; private set; }
        public bool Disposed { get; private set; }

        public Guid TransactionId { get; } = Guid.NewGuid();

        public void Commit() => throw new NotSupportedException();

        public void Rollback() => RollbackAttempted = true;

        public Task CommitAsync(System.Threading.CancellationToken cancellationToken = default)
            => throw new NotSupportedException();

        public Task RollbackAsync(System.Threading.CancellationToken cancellationToken = default)
        {
            RollbackAttempted = true;
            return Task.CompletedTask;
        }

        public void Dispose() => Disposed = true;

        public ValueTask DisposeAsync()
        {
            Disposed = true;
            return default;
        }
    }



    // ── acceptAllChangesOnSuccess: false rejection ─────────────────────────

    [Fact]
    public async Task SaveChangesAsync_with_acceptAllChangesOnSuccess_false_throws_with_actionable_message()
    {
        using var fixture = new InterceptorFixture();

        await using var ctx = fixture.CreateContext();
        ctx.Customers.Add(new Customer { Name = "Refused", Email = "r@example.com" });

        var ex = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            ctx.SaveChangesAsync(acceptAllChangesOnSuccess: false));

        Assert.Contains("does not support", ex.Message, StringComparison.Ordinal);
        Assert.Contains("acceptAllChangesOnSuccess: false", ex.Message, StringComparison.Ordinal);
        Assert.Contains("re-emit the still-dirty user entries", ex.Message, StringComparison.Ordinal);
        Assert.Contains("without the false override", ex.Message, StringComparison.Ordinal);
        Assert.Contains("split the audit-relevant work into a separate save", ex.Message, StringComparison.Ordinal);
        Assert.Contains("AuditingDbContext does not support acceptAllChangesOnSuccess: false either", ex.Message, StringComparison.Ordinal);
    }
}
