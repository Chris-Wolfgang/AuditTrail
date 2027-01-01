using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Internal;
#if NET8_0_OR_GREATER
using Wolfgang.AuditTrail.Schema;
#endif

namespace Wolfgang.AuditTrail;



/// <summary>
/// Auto-transaction <see cref="ISaveChangesInterceptor"/> that captures Insert /
/// Update / Delete operations via <see cref="DbContext.ChangeTracker"/> and writes
/// audit header + detail rows in the same transaction as the user's save.
/// </summary>
/// <remarks>
/// <para>
/// Use this when your <see cref="DbContext"/> already inherits from a third-party
/// base (such as <c>IdentityDbContext&lt;TUser&gt;</c>, a multi-tenant base, or an
/// internal enterprise base) and cannot also inherit from
/// <see cref="AuditingDbContext"/>. Register via:
/// </para>
/// <code>
/// services.AddEfCoreAuditing&lt;ExampleUserProvider&gt;();
/// services.AddDbContext&lt;ShopDbContext&gt;((sp, opts) =&gt; opts
///     .UseSqlServer(connectionString)
///     .UseAuditing(sp));
/// </code>
/// <para>
/// <strong>Cancellation.</strong> If the <see cref="CancellationToken"/> is
/// signalled while <c>SavingChangesAsync</c> is opening the audit transaction,
/// the interceptor catches the resulting <c>OperationCanceledException</c>,
/// disposes the owned transaction, and re-raises — no leak. Cancellation that
/// fires later (during EF's own SQL execution between
/// <c>SavingChangesAsync</c> and <c>SavedChangesAsync</c>) is handled via
/// <c>SaveChangesFailedAsync</c> on the net6.0 target, where
/// <c>SaveChangesCanceledAsync</c> isn't part of <c>ISaveChangesInterceptor</c>
/// yet. On the net8.0 and net10.0 targets this interceptor also implements
/// <c>SaveChangesCanceledAsync</c> (EF Core 7+), so that window is covered
/// there too. Only on net6.0, in that narrow window, does the owned
/// transaction fall back to being disposed when the <see cref="DbContext"/>
/// is. Inherit from <see cref="AuditingDbContext"/> if you need that net6.0
/// gap closed too — it owns the <c>SaveChangesAsync</c> override and can
/// clean up on every exit path regardless of target framework.
/// </para>
/// <para>
/// <strong>acceptAllChangesOnSuccess caveat.</strong> The interceptor does not
/// support <c>SaveChanges(acceptAllChangesOnSuccess: false)</c>: when the caller
/// passes <c>false</c>, EF leaves user entries in their dirty state and the
/// interceptor's audit-pass save would re-emit them. The interceptor detects
/// this case at runtime and throws <see cref="InvalidOperationException"/>.
/// <see cref="AuditingDbContext"/> does not support <c>false</c> either: neither
/// integration model accepts it when audit work is pending, so call
/// <c>SaveChanges()</c> / <c>SaveChangesAsync()</c> without the override.
/// </para>
/// <para>
/// <strong>Retry-strategy caveat.</strong> EF Core's retrying execution strategies
/// (e.g. <c>SqlServerRetryingExecutionStrategy</c> from
/// <c>EnableRetryOnFailure</c>) refuse user-initiated transactions opened outside
/// a strategy delegate. <em>Important:</em> <c>strategy.ExecuteAsync(...)</c> by
/// itself does NOT open a transaction — <c>Database.CurrentTransaction</c>
/// remains <c>null</c> inside it, and this interceptor would still try to
/// open its own owned transaction (then throw via <c>EnsureNonRetryingStrategy</c>).
/// The supported integration is either:
/// <list type="bullet">
///   <item>Call <c>strategy.ExecuteInTransactionAsync(...)</c> so the strategy
///         opens a transaction the interceptor can enlist in, OR</item>
///   <item>Inside your <c>ExecuteAsync</c> delegate, call
///         <c>context.Database.BeginTransactionAsync(...)</c> yourself before
///         <c>SaveChangesAsync</c>, OR</item>
///   <item>Inherit from <see cref="AuditingDbContext"/> instead — it composes
///         with retrying strategies correctly out of the box.</item>
/// </list>
/// </para>
/// <para>
/// <strong>A failed audit pass.</strong> EF accepts the user's entries (they become
/// <c>Unchanged</c>) before the audit pass runs. If the audit pass, a
/// <see cref="IAuditRowsWrittenHook"/> or the commit then fails, the interceptor rolls back
/// the transaction it owns, drops the failed attempt's audit rows and the hooks' work from the
/// tracker, and puts the user's entries back in the state they had before the save: Added
/// entries are added again with temporary keys, Modified entries get back their original
/// values and modified flags, and Deleted entries are deleted again. The tracker then matches
/// the database, so a retry, such as an execution strategy re-running
/// <c>ExecuteInTransaction</c>, saves the same changes again.
/// </para>
/// <para>
/// <strong>Interceptor ordering.</strong> Register this interceptor after any other
/// <see cref="ISaveChangesInterceptor"/> whose <c>SavingChanges</c> can throw. If one
/// registered after it throws, EF raises no failure hook, so the transaction this
/// interceptor opened stays open on the context until the next <c>SaveChanges</c>,
/// which rolls it back (together with anything else run on the context in between)
/// before it starts.
/// </para>
/// <para>
/// Register it after any interceptor that sets columns in <c>SavingChanges</c> (a
/// <c>ModifiedBy</c> stamp) too: this interceptor records the
/// modified columns in its own <c>SavingChanges</c>, so a column set by an interceptor
/// that runs after it gets no detail row. In its default two-pass mode
/// <see cref="AuditingDbContext"/> records them after every interceptor has run, so it has
/// no ordering requirement; when <see cref="AuditOptions.SaveMode"/> writes the audit rows
/// in the same save it records them before the interceptors run. For times, mark the
/// properties <see cref="CreatedAtAttribute"/> / <see cref="ModifiedAtAttribute"/> instead:
/// AuditTrail sets those itself before it records the changes. It does so before the
/// interceptors registered after it run, so an entity only such an interceptor changes is not
/// stamped.
/// </para>
/// <para>
/// An ambient <c>System.Transactions.TransactionScope</c> is not supported. A save joins a
/// transaction the caller began on the context (<c>Database.BeginTransaction</c>), but it does
/// not look for an ambient one: it begins its own database transaction, which EF Core refuses
/// while an ambient transaction is active, so the save fails. Begin the transaction on the
/// context instead.
/// </para>
/// </remarks>
public sealed class AuditSaveChangesInterceptor : ISaveChangesInterceptor
{
    private const string PendingItemsKey = "Wolfgang.AuditTrail.Pending";
    private const string OwnedTxItemsKey = "Wolfgang.AuditTrail.OwnedTransaction";
    private const string TxIdItemsKey    = "Wolfgang.AuditTrail.TransactionId";
    private const string SuppressItemsKey = "Wolfgang.AuditTrail.Suppress";
    private const string SinglePassItemsKey = "Wolfgang.AuditTrail.SinglePass";
    private const string SnapshotItemsKey = "Wolfgang.AuditTrail.Snapshot";
    private const string TimestampsItemsKey = "Wolfgang.AuditTrail.Timestamps";

    private readonly IAuditUserProvider _userProvider;
    private readonly AuditOptions _options;
    private readonly IAuditBulkWriter? _bulkWriter;
    private readonly TimeProvider _timeProvider;
    private readonly Func<Guid> _guidProvider;
    private readonly IAuditRowsWrittenHook[] _rowsWrittenHooks;



    /// <summary>
    /// Initializes a new <see cref="AuditSaveChangesInterceptor"/>.
    /// </summary>
    public AuditSaveChangesInterceptor
    (
        IAuditUserProvider userProvider,
        AuditOptions options
    )
        : this(userProvider, options, bulkWriter: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="AuditSaveChangesInterceptor"/> with a provider-specific
    /// bulk insert writer. <see cref="DbContextOptionsBuilderExtensions.UseAuditing"/>
    /// resolves this from the DI container automatically; construct the interceptor
    /// directly with this overload only outside that flow.
    /// </summary>
    /// <param name="userProvider">Supplies the <see cref="AuditUser"/> stamped on every header.</param>
    /// <param name="options">Audit configuration including the value / entity-key serializers.</param>
    /// <param name="bulkWriter">
    /// Optional provider-specific bulk-insert writer, consulted only when
    /// <see cref="Wolfgang.AuditTrail.AuditOptions.BulkInsertRowThreshold"/> is set.
    /// <c>null</c> means every save uses the standard EF Core insert path.
    /// </param>
    public AuditSaveChangesInterceptor
    (
        IAuditUserProvider userProvider,
        AuditOptions options,
        IAuditBulkWriter? bulkWriter
    )
        : this(userProvider, options, bulkWriter, timeProvider: null, guidProvider: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="AuditSaveChangesInterceptor"/> with a provider-specific
    /// bulk insert writer, an injectable <see cref="TimeProvider"/>, and an injectable
    /// <see cref="Guid"/> factory. Exists so tests can assert exact
    /// <c>AuditHeader.HeaderId</c> / <c>AuditHeader.AuditedAtUtc</c> values instead of
    /// only their shape — production code should keep using one of the other
    /// constructors, which default both to real system time/randomness.
    /// </summary>
    /// <param name="userProvider">Supplies the <see cref="AuditUser"/> stamped on every header.</param>
    /// <param name="options">Audit configuration including the value / entity-key serializers.</param>
    /// <param name="bulkWriter">
    /// Optional provider-specific bulk-insert writer, consulted only when
    /// <see cref="Wolfgang.AuditTrail.AuditOptions.BulkInsertRowThreshold"/> is set.
    /// <c>null</c> means every save uses the standard EF Core insert path.
    /// </param>
    /// <param name="timeProvider">
    /// Supplies <c>AuditHeader.AuditedAtUtc</c>. <c>null</c> (the default) uses
    /// <see cref="TimeProvider.System"/>.
    /// </param>
    /// <param name="guidProvider">
    /// Supplies <c>AuditHeader.HeaderId</c> and the per-save audit transaction id.
    /// <c>null</c> (the default) uses time-ordered GUID v7 values stamped with
    /// <paramref name="timeProvider"/>'s clock, so new rows append to the key indexes
    /// (except on SQL Server, which sorts GUIDs by their last bytes first).
    /// </param>
    public AuditSaveChangesInterceptor
    (
        IAuditUserProvider userProvider,
        AuditOptions options,
        IAuditBulkWriter? bulkWriter,
        TimeProvider? timeProvider,
        Func<Guid>? guidProvider
    )
        : this(userProvider, options, bulkWriter, timeProvider, guidProvider, rowsWrittenHooks: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="AuditSaveChangesInterceptor"/> with a provider-specific
    /// bulk insert writer and the <see cref="IAuditRowsWrittenHook"/>s to call after each
    /// save's audit rows are written. <see cref="DbContextOptionsBuilderExtensions.UseAuditing"/>
    /// resolves both from the DI container.
    /// </summary>
    /// <param name="userProvider">Supplies the <see cref="AuditUser"/> stamped on every header.</param>
    /// <param name="options">Audit configuration including the value / entity-key serializers.</param>
    /// <param name="bulkWriter">
    /// Optional provider-specific bulk-insert writer, consulted only when
    /// <see cref="Wolfgang.AuditTrail.AuditOptions.BulkInsertRowThreshold"/> is set.
    /// </param>
    /// <param name="rowsWrittenHooks">
    /// Hooks called in order after the audit rows are inserted and before the save commits.
    /// <c>null</c> or empty means none.
    /// </param>
    /// <exception cref="ArgumentException"><paramref name="rowsWrittenHooks"/> contains <see langword="null"/>.</exception>
    public AuditSaveChangesInterceptor
    (
        IAuditUserProvider userProvider,
        AuditOptions options,
        IAuditBulkWriter? bulkWriter,
        IEnumerable<IAuditRowsWrittenHook>? rowsWrittenHooks
    )
        : this(userProvider, options, bulkWriter, timeProvider: null, guidProvider: null, rowsWrittenHooks)
    {
    }



    // UseAuditing calls this with the container's clock (#808).
    internal AuditSaveChangesInterceptor
    (
        IAuditUserProvider userProvider,
        AuditOptions options,
        IAuditBulkWriter? bulkWriter,
        TimeProvider? timeProvider,
        Func<Guid>? guidProvider,
        IEnumerable<IAuditRowsWrittenHook>? rowsWrittenHooks
    )
    {
        _userProvider = userProvider ?? throw new ArgumentNullException(nameof(userProvider));
        _options = options ?? throw new ArgumentNullException(nameof(options));
        _bulkWriter = bulkWriter;
        _timeProvider = timeProvider ?? TimeProvider.System;
        _guidProvider = guidProvider ?? AuditGuid.Version7(_timeProvider);
        _rowsWrittenHooks = AuditRowsWrittenHooks.ToArray(rowsWrittenHooks, nameof(rowsWrittenHooks));

        _options.EnsureDefaultSerializers();
    }



    /// <inheritdoc/>
    public InterceptionResult<int> SavingChanges
    (
        DbContextEventData eventData,
        InterceptionResult<int> result
    )
    {
        ArgumentNullException.ThrowIfNull(eventData);
        var context = eventData.Context;
        if (context is null || IsSuppressed(context))
        {
            return result;
        }

        SinglePassAudit.ThrowIfHookIsSaving(context);
        try
        {
            BeginAudit(context);
        }
        catch
        {
            // Defensive cleanup mirroring SavingChangesAsync — see comment there.
            AbortAudit(context);
            throw;
        }

        return result;
    }



    /// <inheritdoc/>
    public async ValueTask<InterceptionResult<int>> SavingChangesAsync
    (
        DbContextEventData eventData,
        InterceptionResult<int> result,
        CancellationToken cancellationToken = default
    )
    {
        ArgumentNullException.ThrowIfNull(eventData);
        var context = eventData.Context;
        if (context is null || IsSuppressed(context))
        {
            return result;
        }

        SinglePassAudit.ThrowIfHookIsSaving(context);
        try
        {
            await BeginAuditCoreAsync(context, cancellationToken).ConfigureAwait(false);
        }
        catch
        {
            // Defensive cleanup: if BeginAuditAsync throws (most commonly
            // OperationCanceledException via cancellationToken between opening the
            // owned transaction and the rest of EF's save pipeline), we own the
            // transaction at this point and EF won't necessarily call
            // SaveChangesFailedAsync (EF Core 7+ routes cancellation through the
            // separate SaveChangesCanceledAsync hook). AbortAudit disposes the
            // transaction and clears the per-context state so nothing leaks.
            await AbortAuditAsync(context, CancellationToken.None).ConfigureAwait(false);
            throw;
        }

        return result;
    }



    private async Task BeginAuditCoreAsync(DbContext context, CancellationToken cancellationToken)
    {
        // See BeginAudit: roll back an owned transaction a previous save leaked.
        if (HasLeftoverSave(context))
        {
            await AbortAuditAsync(context, CancellationToken.None).ConfigureAwait(false);
        }

        StampTimestamps(context);
        var pending = AuditCapture.CapturePending(context, _options);
        context.SetItem(PendingItemsKey, pending);
        context.SetItem(TxIdItemsKey, _guidProvider());

#if NET8_0_OR_GREATER
        // See BeginAudit.
        if (pending.Count > 0)
        {
            await AuditSchemaCheck.EnsureCurrentAsync(context, _options, cancellationToken).ConfigureAwait(false);
        }
#endif

        // See BeginAudit.
        if (pending.Count > 0 && AuditSavePlanner.UseSinglePass(context, _options, _bulkWriter, pending))
        {
            var audit = StartSinglePass(context);
            await audit
                .AddAsync(context, pending, _userProvider, _options, _timeProvider, _guidProvider, _rowsWrittenHooks, cancellationToken)
                .ConfigureAwait(false);
            StampHookWork(context);
            return;
        }

        // Symmetric short-circuit with BeginAudit (sync): no pending audit
        // entries means no audit transaction.
        if (pending.Count > 0 && context.Database.CurrentTransaction is null)
        {
            EnsureNonRetryingStrategy(context);
            var tx = await context.Database
                .BeginTransactionAsync(cancellationToken)
                .ConfigureAwait(false);
            context.SetItem(OwnedTxItemsKey, tx);
        }

        StoreSnapshot(context, pending);
    }



    /// <inheritdoc/>
    public int SavedChanges(SaveChangesCompletedEventData eventData, int result)
    {
        ArgumentNullException.ThrowIfNull(eventData);
        var context = eventData.Context;
        if (context is null || IsSuppressed(context))
        {
            return result;
        }

        FinishAudit(context);
        return result;
    }



    /// <inheritdoc/>
    public async ValueTask<int> SavedChangesAsync
    (
        SaveChangesCompletedEventData eventData,
        int result,
        CancellationToken cancellationToken = default
    )
    {
        ArgumentNullException.ThrowIfNull(eventData);
        var context = eventData.Context;
        if (context is null || IsSuppressed(context))
        {
            return result;
        }

        await FinishAuditAsync(context, cancellationToken).ConfigureAwait(false);
        return result;
    }



    /// <inheritdoc/>
    public void SaveChangesFailed(DbContextErrorEventData eventData)
    {
        ArgumentNullException.ThrowIfNull(eventData);
        var context = eventData.Context;
        if (context is null || IsSuppressed(context))
        {
            return;
        }

        AbortAudit(context);
    }



    /// <inheritdoc/>
    public async Task SaveChangesFailedAsync
    (
        DbContextErrorEventData eventData,
        CancellationToken cancellationToken = default
    )
    {
        ArgumentNullException.ThrowIfNull(eventData);
        var context = eventData.Context;
        if (context is null || IsSuppressed(context))
        {
            return;
        }

        // CancellationToken.None: on net6.0 a cancelled save is routed through
        // this hook with the already-cancelled token, which would make the
        // rollback throw before it runs.
        await AbortAuditAsync(context, CancellationToken.None).ConfigureAwait(false);
    }



    private void BeginAudit(DbContext context)
    {
        // An owned transaction still recorded here was leaked by a previous save that
        // ended through a path no hook of ours saw: an interceptor registered after this
        // one threw from SavingChanges, or (net6.0 asset on EF Core 7) the save was
        // cancelled and SaveChangesCanceledAsync is not compiled in. That save failed,
        // so roll its transaction back instead of letting this save join it and
        // FinishAudit commit it. A one-save that ended that way left its audit rows Added:
        // detach them, or this save would write them.
        if (HasLeftoverSave(context))
        {
            AbortAudit(context);
        }

        // Snapshot ChangeTracker BEFORE the user save runs so we can read pre-save
        // PK values for Deletes and IsModified flags for Updates.
        StampTimestamps(context);
        var pending = AuditCapture.CapturePending(context, _options);
        context.SetItem(PendingItemsKey, pending);
        context.SetItem(TxIdItemsKey, _guidProvider());

#if NET8_0_OR_GREATER
        // Backstop for a schema 'audittrail migrate' has not brought to this build's
        // version: checked once per model and connection string, then remembered.
        if (pending.Count > 0)
        {
            AuditSchemaCheck.EnsureCurrent(context, _options);
        }
#endif

        // One-save mode (AuditOptions.SaveMode): the rows join this save, so there is no
        // owned transaction and SavedChanges has nothing left to write.
        if (pending.Count > 0 && AuditSavePlanner.UseSinglePass(context, _options, _bulkWriter, pending))
        {
            StartSinglePass(context).Add(context, pending, _userProvider, _options, _timeProvider, _guidProvider, _rowsWrittenHooks);
            StampHookWork(context);
            return;
        }

        // No audit work means no transaction. Opening an owned BEGIN/COMMIT
        // when CapturePending returns empty just burns a database round-trip
        // on every no-audit save. FinishAudit already short-circuits on
        // pending.Count == 0, so the symmetric guard here keeps the two paths
        // aligned.
        if (pending.Count > 0 && context.Database.CurrentTransaction is null)
        {
            EnsureNonRetryingStrategy(context);
            var tx = context.Database.BeginTransaction();
            context.SetItem(OwnedTxItemsKey, tx);
        }

        StoreSnapshot(context, pending);
    }



    // An owned transaction, a one-save's Added audit rows, or timestamps, from a save that ended
    // through a path no hook of ours saw (see BeginAudit).
    private static bool HasLeftoverSave(DbContext context)
    {
        return context.GetItem<IDbContextTransaction>(OwnedTxItemsKey) is not null
            || context.GetItem<SinglePassAudit>(SinglePassItemsKey) is not null
            || context.GetItem<EntityStamper>(TimestampsItemsKey) is not null;
    }



    // Stored before any row is added, so AbortAudit can undo a hook that throws part-way.
    private static SinglePassAudit StartSinglePass(DbContext context)
    {
        context.RemoveItem(PendingItemsKey);
        var audit = new SinglePassAudit(context.GetItem<Guid>(TxIdItemsKey));
        context.SetItem(SinglePassItemsKey, audit);
        return audit;
    }



    private void FinishAudit(DbContext context)
    {
        var pending = context.GetItem<List<PendingAuditEntry>>(PendingItemsKey);
        var txId    = context.GetItem<Guid>(TxIdItemsKey);
        var ownedTx = context.GetItem<IDbContextTransaction>(OwnedTxItemsKey);
        var stage = AuditStage.NotStarted;

        try
        {
            if (pending is { Count: > 0 })
            {
                EnsureUserEntriesAreSettled(context);
                stage = AuditStage.UserPassAccepted;
                var headers = AuditCapture.AddAuditEntities(context, pending, _userProvider, _options, txId, _bulkWriter, _timeProvider, _guidProvider);

                context.SetItem(SuppressItemsKey, value: true);
                try
                {
                    context.SaveChanges();
                    stage = AuditStage.HooksStarted;
                    RunRowsWrittenHooks(context, txId, headers);
                }
                finally
                {
                    context.RemoveItem(SuppressItemsKey);
                }
            }

            ownedTx?.Commit();
            AcceptHookWork(context, stage);
        }
        catch
        {
            // A throwing Rollback() must neither replace the audit-pass exception
            // nor skip putting the tracker back below. Mirrors AbortAudit.
            try     { ownedTx?.Rollback(); }
            catch   { /* swallow — the original exception is propagating */ }
            RestoreTracker(context, stage, txId);
            throw;
        }
        finally
        {
            ownedTx?.Dispose();
            ClearItems(context);
        }
    }



    private async Task FinishAuditAsync(DbContext context, CancellationToken cancellationToken)
    {
        var pending = context.GetItem<List<PendingAuditEntry>>(PendingItemsKey);
        var txId    = context.GetItem<Guid>(TxIdItemsKey);
        var ownedTx = context.GetItem<IDbContextTransaction>(OwnedTxItemsKey);
        var stage = AuditStage.NotStarted;

        try
        {
            if (pending is { Count: > 0 })
            {
                EnsureUserEntriesAreSettled(context);
                stage = AuditStage.UserPassAccepted;
                var headers = await AuditCapture
                    .AddAuditEntitiesAsync(context, pending, _userProvider, _options, txId, _bulkWriter, _timeProvider, _guidProvider, cancellationToken)
                    .ConfigureAwait(false);

                context.SetItem(SuppressItemsKey, value: true);
                try
                {
                    await context.SaveChangesAsync(cancellationToken).ConfigureAwait(false);
                    stage = AuditStage.HooksStarted;
                    await RunRowsWrittenHooksAsync(context, txId, headers, cancellationToken).ConfigureAwait(false);
                }
                finally
                {
                    context.RemoveItem(SuppressItemsKey);
                }
            }

            if (ownedTx is not null)
            {
                await ownedTx.CommitAsync(cancellationToken).ConfigureAwait(false);
            }

            AcceptHookWork(context, stage);
        }
        catch
        {
            if (ownedTx is not null)
            {
                await RollbackSwallowingFailureAsync(ownedTx).ConfigureAwait(false);
            }

            RestoreTracker(context, stage, txId);
            throw;
        }
        finally
        {
            if (ownedTx is not null)
            {
                await ownedTx.DisposeAsync().ConfigureAwait(false);
            }
            ClearItems(context);
        }
    }



    // Runs while the context is still suppressed, so whatever the hooks add is saved by the
    // follow-up save below as part of the audit pass, unaudited, before the commit. That save
    // leaves the hooks' work pending until the commit (AcceptHookWork), so a failed commit can
    // still undo it (RestoreTracker).
    private void RunRowsWrittenHooks(DbContext context, Guid txId, List<AuditHeader> headers)
    {
        if (_rowsWrittenHooks.Length == 0 || headers.Count == 0)
        {
            return;
        }

        AuditRowsWrittenHooks.Run(_rowsWrittenHooks, context, txId, headers);
        StampHookWork(context);
        if (context.ChangeTracker.HasChanges())
        {
            context.SaveChanges(acceptAllChangesOnSuccess: false);
        }
    }



    private async Task RunRowsWrittenHooksAsync(DbContext context, Guid txId, List<AuditHeader> headers, CancellationToken cancellationToken)
    {
        if (_rowsWrittenHooks.Length == 0 || headers.Count == 0)
        {
            return;
        }

        await AuditRowsWrittenHooks.RunAsync(_rowsWrittenHooks, context, txId, headers, cancellationToken).ConfigureAwait(false);
        StampHookWork(context);
        if (context.ChangeTracker.HasChanges())
        {
            await context.SaveChangesAsync(acceptAllChangesOnSuccess: false, cancellationToken).ConfigureAwait(false);
        }
    }



    // Used by FinishAuditAsync's failure path. CancellationToken.None: when the
    // audit pass failed because the caller's token was cancelled, passing that
    // token would make RollbackAsync throw before rolling back. A throwing
    // rollback must neither replace the audit-pass exception nor skip putting the
    // tracker back. Mirrors AbortAuditAsync.
    private static async Task RollbackSwallowingFailureAsync(IDbContextTransaction ownedTx)
    {
        try
        {
            await ownedTx.RollbackAsync(CancellationToken.None).ConfigureAwait(false);
        }
        catch
        {
            // swallow — the original exception is propagating
        }
    }



#if NET8_0_OR_GREATER
    /// <summary>
    /// EF Core 7+ raises this when a save is cancelled mid-flight (after
    /// SavingChangesAsync but before SavedChangesAsync). On net6 / EF Core 6
    /// the same cleanup happens through SaveChangesFailedAsync; this method
    /// only exists on EF Core 7+ targets so we gate it on net8+.
    /// </summary>
    /// <inheritdoc/>
    public async Task SaveChangesCanceledAsync
    (
        DbContextEventData eventData,
        CancellationToken cancellationToken = default
    )
    {
        ArgumentNullException.ThrowIfNull(eventData);
        var context = eventData.Context;
        if (context is null || IsSuppressed(context))
        {
            return;
        }

        // CancellationToken.None — the supplied token is already cancelled
        // and we still need to dispose the owned transaction synchronously.
        await AbortAuditAsync(context, CancellationToken.None).ConfigureAwait(false);
    }
#endif



    private static void AbortAudit(DbContext context)
    {
        var ownedTx = context.GetItem<IDbContextTransaction>(OwnedTxItemsKey);
        try     { ownedTx?.Rollback(); }
        catch   { /* swallow — original SaveChanges exception is propagating */ }
        finally
        {
            ownedTx?.Dispose();
            UndoSinglePass(context);
            UndoTimestamps(context);
            ClearItems(context);
        }
    }



    private static async Task AbortAuditAsync(DbContext context, CancellationToken cancellationToken)
    {
        var ownedTx = context.GetItem<IDbContextTransaction>(OwnedTxItemsKey);
        try
        {
            if (ownedTx is not null)
            {
                await ownedTx.RollbackAsync(cancellationToken).ConfigureAwait(false);
            }
        }
        catch
        {
            // swallow — original SaveChanges exception is propagating
        }
        finally
        {
            if (ownedTx is not null)
            {
                await ownedTx.DisposeAsync().ConfigureAwait(false);
            }
            UndoSinglePass(context);
            UndoTimestamps(context);
            ClearItems(context);
        }
    }



    // A failed one-save leaves its audit rows Added; detach them (and undo the hooks' work)
    // so a later save of the same context writes one set.
    private static void UndoSinglePass(DbContext context)
    {
        context.GetItem<SinglePassAudit>(SinglePassItemsKey)?.Undo(context);
    }



    private static void EnsureNonRetryingStrategy(DbContext context)
    {
        var strategy = context.Database.CreateExecutionStrategy();
        if (strategy.RetriesOnFailure)
        {
            throw new InvalidOperationException
            (
                "AuditSaveChangesInterceptor cannot open an audit transaction because " +
                "the configured execution strategy enables retries on failure (e.g. " +
                "EnableRetryOnFailure). Either inherit your DbContext from " +
                "AuditingDbContext (which composes correctly with retrying strategies), " +
                "or open the transaction yourself inside strategy.ExecuteAsync(...) " +
                "(for example via strategy.ExecuteInTransactionAsync(...)) so the " +
                "interceptor sees Database.CurrentTransaction and enlists in it."
            );
        }
    }



    private static void EnsureUserEntriesAreSettled(DbContext context)
    {
        // After the user's SaveChanges completes successfully, EF leaves the
        // user-data entries in Unchanged state when acceptAllChangesOnSuccess is
        // true (the default). If the caller passed false, the entries remain in
        // Added/Modified/Deleted and our internal audit-pass SaveChanges would
        // re-emit them. The interceptor cannot safely roundtrip that semantic, so
        // detect and fail loudly. AuditingDbContext rejects false as well (see
        // AuditingDbContext.EnsureAcceptAllChangesOnSuccess), so the message does
        // not point there as a workaround.
        var stillDirty = context.ChangeTracker
            .Entries()
            .Any(e => e.Entity is not AuditHeader
                   && e.Entity is not AuditDetail
                   && e.State is EntityState.Added
                                or EntityState.Modified
                                or EntityState.Deleted);

        if (stillDirty)
        {
            throw new InvalidOperationException
            (
                "AuditSaveChangesInterceptor does not support " +
                "SaveChanges(acceptAllChangesOnSuccess: false) because the inner " +
                "audit-pass save would re-emit the still-dirty user entries. Either " +
                "call SaveChanges() / SaveChangesAsync() without the false override, " +
                "or split the audit-relevant work into a separate save. AuditingDbContext " +
                "does not support acceptAllChangesOnSuccess: false either."
            );
        }
    }



    private static bool IsSuppressed(DbContext context)
    {
        return context.GetItem<bool?>(SuppressItemsKey) == true;
    }



    private static void ClearItems(DbContext context)
    {
        context.RemoveItem(PendingItemsKey);
        context.RemoveItem(OwnedTxItemsKey);
        context.RemoveItem(TxIdItemsKey);
        context.RemoveItem(SinglePassItemsKey);
        context.RemoveItem(SnapshotItemsKey);
        context.RemoveItem(TimestampsItemsKey);
    }



    // How far FinishAudit got, so a failure undoes exactly what it did (#586).
    private enum AuditStage
    {
        // Nothing accepted yet: the user entries are as the caller left them.
        NotStarted,

        // EF accepted the user entries; the audit rows may be tracked.
        UserPassAccepted,

        // The audit rows are saved and the hooks have started; their work may be pending.
        HooksStarted,
    }



    // Two-pass saves only: records the user's pending entries before EF accepts them, so a
    // failed audit pass can put them back (RestoreTracker). A one-save writes everything in
    // EF's own save, which leaves the entries pending when it fails.
    private static void StoreSnapshot(DbContext context, List<PendingAuditEntry> pending)
    {
        if (pending.Count > 0)
        {
            context.SetItem(SnapshotItemsKey, ChangeTrackerSnapshot.Capture(context));
        }
    }



    // The hooks' follow-up save kept their work pending until the commit; accept it now.
    private static void AcceptHookWork(DbContext context, AuditStage stage)
    {
        if (stage == AuditStage.HooksStarted)
        {
            context.ChangeTracker.AcceptAllChanges();
        }
    }



    // The transaction rolled back, so make the tracker match the database again: drop the
    // failed attempt's audit rows and the hooks' work, and put the user's entries back in
    // their pre-save state. A retry (an execution strategy re-running ExecuteInTransaction,
    // say) then saves the same changes again instead of finding nothing to save (#586).
    private static void RestoreTracker(DbContext context, AuditStage stage, Guid transactionId)
    {
        if (stage == AuditStage.NotStarted)
        {
            UndoTimestamps(context);
            return;
        }

        ChangeTrackerSnapshot.DetachAuditRows(context, transactionId);
        if (stage == AuditStage.HooksStarted)
        {
            AuditRowsWrittenHooks.Undo(AuditRowsWrittenHooks.PendingEntries(context));
        }

        context.GetItem<ChangeTrackerSnapshot>(SnapshotItemsKey)?.Restore(context);
        UndoTimestamps(context);
    }



    // Before capture, so the audit rows record the new values (#808). The stamper is kept even
    // when nothing is audited: a failed save has to put the old values back.
    private void StampTimestamps(DbContext context)
    {
        if (EntityStamper.Create(context, _timeProvider, _userProvider) is { } stamper)
        {
            context.SetItem(TimestampsItemsKey, stamper);
            stamper.StampPending(context);
        }
    }



    // What the hooks added is saved without passing through SavingChanges' own stamping.
    private void StampHookWork(DbContext context)
    {
        if (_rowsWrittenHooks.Length > 0)
        {
            context.GetItem<EntityStamper>(TimestampsItemsKey)?.StampPending(context);
        }
    }



    private static void UndoTimestamps(DbContext context)
    {
        context.GetItem<EntityStamper>(TimestampsItemsKey)?.Undo();
    }
}



