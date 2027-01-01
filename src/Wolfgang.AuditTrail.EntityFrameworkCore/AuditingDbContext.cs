using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Internal;
#if NET8_0_OR_GREATER
using Wolfgang.AuditTrail.Schema;
#endif

namespace Wolfgang.AuditTrail;



/// <summary>
/// Base <see cref="DbContext"/> that writes audit rows atomically with every
/// <see cref="DbContext.SaveChanges()"/> / <see cref="DbContext.SaveChangesAsync(CancellationToken)"/>
/// call. Derive your application's context from this instead of <see cref="DbContext"/>
/// and continue calling <c>SaveChangesAsync</c> as usual — audit capture happens
/// transparently in the same transaction.
/// </summary>
/// <remarks>
/// <para>
/// This is the recommended integration model for new applications and any context
/// that doesn't already derive from a non-<see cref="DbContext"/> base. The override
/// wraps the save in <see cref="IExecutionStrategy"/>'s
/// <c>ExecuteInTransactionAsync</c>, so it composes correctly with
/// <c>EnableRetryOnFailure</c> on cloud providers.
/// </para>
/// <para>
/// For applications that already inherit from <c>IdentityDbContext&lt;TUser&gt;</c>
/// or another third-party base, use the auto-transaction interceptor instead —
/// register it via <c>services.AddEfCoreAuditing&lt;TUserProvider&gt;()</c> and
/// <c>options.UseAuditing(serviceProvider)</c>.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// public class AppDbContext : AuditingDbContext
/// {
///     public AppDbContext(DbContextOptions options, IAuditUserProvider userProvider, AuditOptions auditOptions)
///         : base(options, userProvider, auditOptions)
///     {
///     }
///
///     public DbSet&lt;Order&gt; Orders =&gt; Set&lt;Order&gt;();
/// }
/// </code>
/// </example>
public abstract class AuditingDbContext : DbContext
{
    private readonly IAuditUserProvider _userProvider;
    private readonly AuditOptions _auditOptions;
    private readonly IAuditBulkWriter? _bulkWriter;
    private readonly TimeProvider _timeProvider;
    private readonly Func<Guid> _guidProvider;
    private readonly IAuditRowsWrittenHook[] _rowsWrittenHooks;

    private bool _isAuditingSave;   // recursion guard for the audit-rows pass
    private EntityStamper? _timestamps;   // the current save's stamped times (#808) and users (#814)
    private bool _hooksRan;   // the current attempt reached the hooks, so what is pending is theirs
    private bool _userEntriesAccepted;   // the current attempt accepted the user entries before its audit pass



    /// <summary>
    /// Audit configuration applied to this context. Exposed so the schema
    /// migrator can read schema and table-name overrides without going through
    /// the model.
    /// </summary>
    public AuditOptions AuditOptions => _auditOptions;



    /// <summary>
    /// Initializes a new <see cref="AuditingDbContext"/>.
    /// </summary>
    /// <param name="options">EF Core <see cref="DbContextOptions"/>.</param>
    /// <param name="userProvider">Supplies the <see cref="AuditUser"/> stamped on every header.</param>
    /// <param name="auditOptions">Audit configuration including the value / entity-key serializers.</param>
    /// <exception cref="ArgumentNullException">If any argument is <c>null</c>.</exception>
    protected AuditingDbContext
    (
        DbContextOptions options,
        IAuditUserProvider userProvider,
        AuditOptions auditOptions
    )
        : this(options, userProvider, auditOptions, bulkWriter: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="AuditingDbContext"/> with a provider-specific bulk
    /// insert writer. Register the writer as a scoped/singleton service in your DI
    /// container — a context constructed via <c>AddDbContext</c> receives it here
    /// through ordinary constructor injection, the same way EF Core injects any other
    /// application-registered service into a derived context's constructor.
    /// </summary>
    /// <param name="options">EF Core <see cref="DbContextOptions"/>.</param>
    /// <param name="userProvider">Supplies the <see cref="AuditUser"/> stamped on every header.</param>
    /// <param name="auditOptions">Audit configuration including the value / entity-key serializers.</param>
    /// <param name="bulkWriter">
    /// Optional provider-specific bulk-insert writer, consulted only when
    /// <see cref="Wolfgang.AuditTrail.AuditOptions.BulkInsertRowThreshold"/> is set.
    /// <c>null</c> means every save uses the standard EF Core insert path.
    /// </param>
    /// <exception cref="ArgumentNullException">If <paramref name="userProvider"/> or <paramref name="auditOptions"/> is <c>null</c>.</exception>
    protected AuditingDbContext
    (
        DbContextOptions options,
        IAuditUserProvider userProvider,
        AuditOptions auditOptions,
        IAuditBulkWriter? bulkWriter
    )
        : this(options, userProvider, auditOptions, bulkWriter, timeProvider: null, guidProvider: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="AuditingDbContext"/> with a provider-specific bulk
    /// insert writer, an injectable <see cref="TimeProvider"/>, and an injectable
    /// <see cref="Guid"/> factory. Exists so tests can assert exact
    /// <c>AuditHeader.HeaderId</c> / <c>AuditHeader.AuditedAtUtc</c> values instead of
    /// only their shape — production code should keep using one of the other
    /// constructors, which default both to real system time/randomness.
    /// </summary>
    /// <param name="options">EF Core <see cref="DbContextOptions"/>.</param>
    /// <param name="userProvider">Supplies the <see cref="AuditUser"/> stamped on every header.</param>
    /// <param name="auditOptions">Audit configuration including the value / entity-key serializers.</param>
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
    /// <exception cref="ArgumentNullException">If <paramref name="userProvider"/> or <paramref name="auditOptions"/> is <c>null</c>.</exception>
    protected AuditingDbContext
    (
        DbContextOptions options,
        IAuditUserProvider userProvider,
        AuditOptions auditOptions,
        IAuditBulkWriter? bulkWriter,
        TimeProvider? timeProvider,
        Func<Guid>? guidProvider
    )
        : this(options, userProvider, auditOptions, bulkWriter, timeProvider, guidProvider, rowsWrittenHooks: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="AuditingDbContext"/> with the
    /// <see cref="IAuditRowsWrittenHook"/>s to call after each save's audit rows are written.
    /// Take them through the derived context's constructor (for example as
    /// <c>IEnumerable&lt;IAuditRowsWrittenHook&gt;</c> from DI) and pass them on.
    /// </summary>
    /// <param name="options">EF Core <see cref="DbContextOptions"/>.</param>
    /// <param name="userProvider">Supplies the <see cref="AuditUser"/> stamped on every header.</param>
    /// <param name="auditOptions">Audit configuration including the value / entity-key serializers.</param>
    /// <param name="bulkWriter">
    /// Optional provider-specific bulk-insert writer, consulted only when
    /// <see cref="Wolfgang.AuditTrail.AuditOptions.BulkInsertRowThreshold"/> is set.
    /// </param>
    /// <param name="rowsWrittenHooks">
    /// Hooks called in order after the audit rows are inserted and before the save commits.
    /// <c>null</c> or empty means none.
    /// </param>
    /// <exception cref="ArgumentNullException">If <paramref name="userProvider"/> or <paramref name="auditOptions"/> is <c>null</c>.</exception>
    /// <exception cref="ArgumentException"><paramref name="rowsWrittenHooks"/> contains <see langword="null"/>.</exception>
    protected AuditingDbContext
    (
        DbContextOptions options,
        IAuditUserProvider userProvider,
        AuditOptions auditOptions,
        IAuditBulkWriter? bulkWriter,
        IEnumerable<IAuditRowsWrittenHook>? rowsWrittenHooks
    )
        : this(options, userProvider, auditOptions, bulkWriter, timeProvider: null, guidProvider: null, rowsWrittenHooks)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="AuditingDbContext"/> with every optional service. Use it to
    /// supply the clock (for example the <see cref="TimeProvider"/> from DI) together with
    /// <see cref="IAuditRowsWrittenHook"/>s.
    /// </summary>
    /// <param name="options">EF Core <see cref="DbContextOptions"/>.</param>
    /// <param name="userProvider">Supplies the <see cref="AuditUser"/> stamped on every header.</param>
    /// <param name="auditOptions">Audit configuration including the value / entity-key serializers.</param>
    /// <param name="bulkWriter">
    /// Optional provider-specific bulk-insert writer, consulted only when
    /// <see cref="Wolfgang.AuditTrail.AuditOptions.BulkInsertRowThreshold"/> is set.
    /// </param>
    /// <param name="timeProvider">
    /// Supplies <c>AuditHeader.AuditedAtUtc</c> and the values of <see cref="CreatedAtAttribute"/>
    /// and <see cref="ModifiedAtAttribute"/> properties. <c>null</c> uses
    /// <see cref="TimeProvider.System"/>.
    /// </param>
    /// <param name="guidProvider">
    /// Supplies <c>AuditHeader.HeaderId</c> and the per-save audit transaction id. <c>null</c>
    /// uses time-ordered GUID v7 values stamped with <paramref name="timeProvider"/>'s clock.
    /// </param>
    /// <param name="rowsWrittenHooks">
    /// Hooks called in order after the audit rows are inserted and before the save commits.
    /// <c>null</c> or empty means none.
    /// </param>
    /// <exception cref="ArgumentNullException">If <paramref name="userProvider"/> or <paramref name="auditOptions"/> is <c>null</c>.</exception>
    /// <exception cref="ArgumentException"><paramref name="rowsWrittenHooks"/> contains <see langword="null"/>.</exception>
    protected AuditingDbContext
    (
        DbContextOptions options,
        IAuditUserProvider userProvider,
        AuditOptions auditOptions,
        IAuditBulkWriter? bulkWriter,
        TimeProvider? timeProvider,
        Func<Guid>? guidProvider,
        IEnumerable<IAuditRowsWrittenHook>? rowsWrittenHooks
    )
        // EF Core's own requirement (#303). The pragma quiets this build only: an application that
        // publishes trimmed or AOT still gets EF Core's warnings.
#pragma warning disable IL2026, IL3050
        : base(options)
#pragma warning restore IL2026, IL3050
    {
        _userProvider = userProvider ?? throw new ArgumentNullException(nameof(userProvider));
        _auditOptions = auditOptions ?? throw new ArgumentNullException(nameof(auditOptions));
        _bulkWriter = bulkWriter;
        _timeProvider = timeProvider ?? TimeProvider.System;
        _guidProvider = guidProvider ?? AuditGuid.Version7(_timeProvider);
        _rowsWrittenHooks = AuditRowsWrittenHooks.ToArray(rowsWrittenHooks, nameof(rowsWrittenHooks));

        _auditOptions.EnsureDefaultSerializers();
    }



    /// <summary>
    /// Applies the audit entity mappings. Derived classes that override
    /// <c>OnModelCreating</c> must call <c>base.OnModelCreating(modelBuilder)</c> so
    /// the audit tables are configured.
    /// </summary>
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyAuditing(_auditOptions);
    }



    /// <inheritdoc/>
    public override int SaveChanges(bool acceptAllChangesOnSuccess)
    {
        if (_isAuditingSave)
        {
            return base.SaveChanges(acceptAllChangesOnSuccess);
        }

        SinglePassAudit.ThrowIfHookIsSaving(this);
        _timestamps = EntityStamper.Create(this, _timeProvider, _userProvider);
        try
        {
            // Before anything looks at the change tracker: a stamp is a change to record.
            _timestamps?.StampPending(this);
            return SaveStamped(acceptAllChangesOnSuccess);
        }
        catch
        {
            _timestamps?.Undo();
            throw;
        }
        finally
        {
            _timestamps = null;
        }
    }



    private int SaveStamped(bool acceptAllChangesOnSuccess)
    {
        // If nothing in the change tracker produces an audit row, skip the
        // execution-strategy + transaction wrap entirely. Wrapping a no-op save in
        // ExecuteInTransaction's commit-lost detection would be unsafe because
        // verifySucceeded looks for AuditHeader rows tagged with our TransactionId —
        // and none would exist, so a transient commit-lost failure could cause the
        // strategy to retry the user save.
        if (!AuditCapture.HasPending(this))
        {
            return base.SaveChanges(acceptAllChangesOnSuccess);
        }

        var singlePass = AuditSavePlanner.UseSinglePass(this, _auditOptions, _bulkWriter);
        if (!singlePass)
        {
            EnsureAcceptAllChangesOnSuccess(acceptAllChangesOnSuccess);
        }

#if NET8_0_OR_GREATER
        // Backstop for a schema 'audittrail migrate' has not brought to this build's
        // version: checked once per model and connection string, then remembered.
        AuditSchemaCheck.EnsureCurrent(this, _auditOptions);
#endif

        if (singlePass)
        {
            return SaveSinglePass(acceptAllChangesOnSuccess);
        }

        // TransactionId is generated once and threaded through state so a retrying
        // execution strategy can detect "the commit actually succeeded but the response
        // was lost" via VerifyAuditCommitted.
        var auditTransactionId = _guidProvider();
        _hooksRan = false;

        // Honor an existing user transaction: skip the execution-strategy wrap and
        // just run inline; commit/rollback remains the consumer's responsibility.
        if (Database.CurrentTransaction is not null)
        {
            var inlineResult = SaveWithAuditInline(auditTransactionId);
            ChangeTracker.AcceptAllChanges();
            return inlineResult;
        }

        return SaveThroughStrategy(auditTransactionId);
    }



    /// <summary>
    /// One-save mode (<see cref="AuditOptions.SaveMode"/>): the audit rows are added before
    /// the save and written by it, under EF Core's own execution strategy and transaction.
    /// A failed save leaves the user's entries pending, as any failed save does, and takes
    /// its audit rows out of the tracker.
    /// </summary>
    private int SaveSinglePass(bool acceptAllChangesOnSuccess)
    {
        var audit = new SinglePassAudit(_guidProvider());
        try
        {
            audit.Add(this, AuditCapture.CapturePending(this, _auditOptions), _userProvider, _auditOptions, _timeProvider, _guidProvider, _rowsWrittenHooks);
            StampHookWork();
            return base.SaveChanges(acceptAllChangesOnSuccess);
        }
        catch
        {
            audit.Undo(this);
            throw;
        }
    }



    /// <summary>Async counterpart to <see cref="SaveSinglePass"/>.</summary>
    private async Task<int> SaveSinglePassAsync(bool acceptAllChangesOnSuccess, CancellationToken cancellationToken)
    {
        var audit = new SinglePassAudit(_guidProvider());
        try
        {
            await audit
                .AddAsync(this, AuditCapture.CapturePending(this, _auditOptions), _userProvider, _auditOptions, _timeProvider, _guidProvider, _rowsWrittenHooks, cancellationToken)
                .ConfigureAwait(false);
            StampHookWork();
            return await base
                .SaveChangesAsync(acceptAllChangesOnSuccess, cancellationToken)
                .ConfigureAwait(false);
        }
        catch
        {
            audit.Undo(this);
            throw;
        }
    }



    /// <summary>
    /// Runs the save inside the execution strategy's transaction, retrying as the strategy
    /// decides, and accepts the change tracker once the transaction has committed.
    /// </summary>
    private int SaveThroughStrategy(Guid auditTransactionId)
    {
        var strategy = Database.CreateExecutionStrategy();
        var snapshot = ChangeTrackerSnapshot.Capture(this);
        var attempt  = new SaveAttempt(this, auditTransactionId, snapshot);

        int result;
        try
        {
            result = strategy.ExecuteInTransaction
            (
                state:           attempt,
                operation:       static a => a.Context.RunAttempt(a),
                verifySucceeded: static a => VerifyAuditCommitted(a.Context, a.TransactionId)
            );
        }
        catch
        {
            // The audit pass saves without accepting, so a commit that failed for good
            // leaves its audit rows Added. Detach them, or a later save inserts them.
            // The user's entries were accepted between the passes although the transaction
            // rolled back: put them back as pending, or a later save writes nothing.
            UndoAuditPass(auditTransactionId);
            RestoreAcceptedEntries(snapshot);
            throw;
        }

        // Accept only once the transaction has committed. EnsureAcceptAllChangesOnSuccess
        // has already rejected acceptAllChangesOnSuccess: false.
        ChangeTracker.AcceptAllChanges();
        return result;
    }



    /// <inheritdoc/>
    public override async Task<int> SaveChangesAsync
    (
        bool acceptAllChangesOnSuccess,
        CancellationToken cancellationToken = default
    )
    {
        if (_isAuditingSave)
        {
            return await base
                .SaveChangesAsync(acceptAllChangesOnSuccess, cancellationToken)
                .ConfigureAwait(false);
        }

        // See SaveChanges.
        SinglePassAudit.ThrowIfHookIsSaving(this);
        _timestamps = EntityStamper.Create(this, _timeProvider, _userProvider);
        try
        {
            _timestamps?.StampPending(this);
            return await SaveStampedAsync(acceptAllChangesOnSuccess, cancellationToken).ConfigureAwait(false);
        }
        catch
        {
            _timestamps?.Undo();
            throw;
        }
        finally
        {
            _timestamps = null;
        }
    }



    private async Task<int> SaveStampedAsync(bool acceptAllChangesOnSuccess, CancellationToken cancellationToken)
    {
        // See SaveStamped for the no-op short-circuit rationale.
        if (!AuditCapture.HasPending(this))
        {
            return await base
                .SaveChangesAsync(acceptAllChangesOnSuccess, cancellationToken)
                .ConfigureAwait(false);
        }

        var singlePass = AuditSavePlanner.UseSinglePass(this, _auditOptions, _bulkWriter);
        if (!singlePass)
        {
            EnsureAcceptAllChangesOnSuccess(acceptAllChangesOnSuccess);
        }

#if NET8_0_OR_GREATER
        await AuditSchemaCheck
            .EnsureCurrentAsync(this, _auditOptions, cancellationToken)
            .ConfigureAwait(false);
#endif

        if (singlePass)
        {
            return await SaveSinglePassAsync(acceptAllChangesOnSuccess, cancellationToken).ConfigureAwait(false);
        }

        var auditTransactionId = _guidProvider();
        _hooksRan = false;

        if (Database.CurrentTransaction is not null)
        {
            var inlineResult = await SaveWithAuditInlineAsync(auditTransactionId, cancellationToken)
                .ConfigureAwait(false);
            ChangeTracker.AcceptAllChanges();
            return inlineResult;
        }

        return await SaveThroughStrategyAsync(auditTransactionId, cancellationToken).ConfigureAwait(false);
    }



    /// <summary>Async counterpart to <see cref="SaveThroughStrategy"/>.</summary>
    private async Task<int> SaveThroughStrategyAsync(Guid auditTransactionId, CancellationToken cancellationToken)
    {
        var strategy = Database.CreateExecutionStrategy();
        var snapshot = ChangeTrackerSnapshot.Capture(this);
        var attempt  = new SaveAttempt(this, auditTransactionId, snapshot);

        int result;
        try
        {
            result = await strategy
                .ExecuteInTransactionAsync
                (
                    state:             attempt,
                    operation:         static (a, ct) => a.Context.RunAttemptAsync(a, ct),
                    verifySucceeded:   static (a, ct) => VerifyAuditCommittedAsync(a.Context, a.TransactionId, ct),
                    cancellationToken: cancellationToken
                )
                .ConfigureAwait(false);
        }
        catch
        {
            // See SaveThroughStrategy.
            UndoAuditPass(auditTransactionId);
            RestoreAcceptedEntries(snapshot);
            throw;
        }

        ChangeTracker.AcceptAllChanges();
        return result;
    }



    /// <summary>
    /// After a save that failed for good: when the failed attempt got as far as accepting
    /// the user's entries, puts them back in their pending state. A save whose user pass
    /// failed left them pending already and is not touched.
    /// </summary>
    private void RestoreAcceptedEntries(ChangeTrackerSnapshot snapshot)
    {
        if (_userEntriesAccepted)
        {
            _userEntriesAccepted = false;
            snapshot.Restore(this);
        }
    }



    private int RunAttempt(SaveAttempt attempt)
    {
        attempt.BeginAttempt();
        return SaveWithAuditInline(attempt.TransactionId);
    }



    private Task<int> RunAttemptAsync(SaveAttempt attempt, CancellationToken cancellationToken)
    {
        attempt.BeginAttempt();
        return SaveWithAuditInlineAsync(attempt.TransactionId, cancellationToken);
    }



    /// <summary>
    /// Runs both passes without accepting the audit rows: the caller accepts them once the
    /// transaction has committed. The user entries are accepted between the passes, or the
    /// audit-pass save would write them a second time; a retrying strategy undoes that
    /// through <see cref="SaveAttempt.BeginAttempt"/> before it runs the save again.
    /// </summary>
    /// <remarks>
    /// The audit snapshot is taken after the user pass and before it is accepted. Every
    /// <c>SavingChanges</c> interceptor and event handler has run by then, so a column one
    /// of them set (a <c>ModifiedAt</c> / <c>ModifiedBy</c> stamp) is still flagged as
    /// modified and gets its detail row, and store-generated values are already readable.
    /// </remarks>
    private int SaveWithAuditInline(Guid transactionId)
    {
        _userEntriesAccepted = false;
        var result = base.SaveChanges(acceptAllChangesOnSuccess: false);
        var pending = AuditCapture.CapturePending(this, _auditOptions);
        ChangeTracker.AcceptAllChanges();
        _userEntriesAccepted = true;

        try
        {
            var headers = AuditCapture.AddAuditEntities(this, pending, _userProvider, _auditOptions, transactionId, _bulkWriter, _timeProvider, _guidProvider);

            _isAuditingSave = true;
            base.SaveChanges(acceptAllChangesOnSuccess: false);

            if (HasRowsWrittenHooks(headers))
            {
                AcceptAuditRows();
                _hooksRan = true;
                AuditRowsWrittenHooks.Run(_rowsWrittenHooks, this, transactionId, headers);
                StampHookWork();
                if (ChangeTracker.HasChanges())
                {
                    base.SaveChanges(acceptAllChangesOnSuccess: false);
                }
            }
        }
        catch
        {
            UndoAuditPass(transactionId);
            throw;
        }
        finally
        {
            _isAuditingSave = false;
        }

        return result;
    }



    private async Task<int> SaveWithAuditInlineAsync(Guid transactionId, CancellationToken cancellationToken)
    {
        _userEntriesAccepted = false;
        var result = await base
            .SaveChangesAsync(acceptAllChangesOnSuccess: false, cancellationToken)
            .ConfigureAwait(false);
        var pending = AuditCapture.CapturePending(this, _auditOptions);
        ChangeTracker.AcceptAllChanges();
        _userEntriesAccepted = true;

        try
        {
            var headers = await AuditCapture
                .AddAuditEntitiesAsync(this, pending, _userProvider, _auditOptions, transactionId, _bulkWriter, _timeProvider, _guidProvider, cancellationToken)
                .ConfigureAwait(false);

            _isAuditingSave = true;
            await base
                .SaveChangesAsync(acceptAllChangesOnSuccess: false, cancellationToken)
                .ConfigureAwait(false);

            if (HasRowsWrittenHooks(headers))
            {
                AcceptAuditRows();
                _hooksRan = true;
                await AuditRowsWrittenHooks
                    .RunAsync(_rowsWrittenHooks, this, transactionId, headers, cancellationToken)
                    .ConfigureAwait(false);
                StampHookWork();
                if (ChangeTracker.HasChanges())
                {
                    await base
                        .SaveChangesAsync(acceptAllChangesOnSuccess: false, cancellationToken)
                        .ConfigureAwait(false);
                }
            }
        }
        catch
        {
            UndoAuditPass(transactionId);
            throw;
        }
        finally
        {
            _isAuditingSave = false;
        }

        return result;
    }



    // What the hooks added is saved without passing through SaveChanges' own stamping.
    private void StampHookWork()
    {
        if (_rowsWrittenHooks.Length > 0)
        {
            _timestamps?.StampPending(this);
        }
    }



    private bool HasRowsWrittenHooks(List<AuditHeader> headers)
    {
        return _rowsWrittenHooks.Length > 0 && headers.Count > 0;
    }



    /// <summary>
    /// The audit rows were saved without accepting them, so they are still Added. The hooks
    /// may save other entities, and that save must not insert the rows again, so mark them
    /// saved. <see cref="UndoAuditPass"/> detaches them by transaction id if the save fails.
    /// </summary>
    private void AcceptAuditRows()
    {
        foreach (var entry in ChangeTracker.Entries())
        {
            if (entry.State == EntityState.Added && entry.Entity is AuditHeader or AuditDetail)
            {
                entry.State = EntityState.Unchanged;
            }
        }
    }



    /// <summary>
    /// Undoes what a failed attempt left in the tracker: its audit rows (Added, or Unchanged
    /// once accepted for the hooks) are detached, and what the hooks added or changed is put
    /// back. Safe to call more than once. The user's entries were accepted before the audit
    /// pass, so once the hooks have run everything still pending is theirs, even when a hook
    /// threw part-way.
    /// </summary>
    private void UndoAuditPass(Guid transactionId)
    {
        ChangeTrackerSnapshot.DetachAuditRows(this, transactionId);
        if (_hooksRan)
        {
            AuditRowsWrittenHooks.Undo(AuditRowsWrittenHooks.PendingEntries(this));
            _hooksRan = false;
        }
    }



    /// <summary>
    /// Guards against <c>SaveChanges(acceptAllChangesOnSuccess: false)</c> when
    /// audit work would normally fire. Threading <c>false</c> through to both
    /// the user save and the inner audit-pass save would leave the user
    /// entries in <c>Added</c>/<c>Modified</c>/<c>Deleted</c> after the first
    /// save, so the audit-pass save would re-emit them. There's no safe way to
    /// honour that semantic from this base class; throw a clear error pointing
    /// the caller at the supported pattern.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// Thrown when <paramref name="acceptAllChangesOnSuccess"/> is <c>false</c>
    /// and there is audit-relevant work pending.
    /// </exception>
    private static void EnsureAcceptAllChangesOnSuccess(bool acceptAllChangesOnSuccess)
    {
        if (!acceptAllChangesOnSuccess)
        {
            throw new InvalidOperationException
            (
                "AuditingDbContext.SaveChanges{Async}(acceptAllChangesOnSuccess: false) is not " +
                "supported because the audit pass requires the user entries to be accepted " +
                "between the two saves — otherwise the inner audit save would re-emit them. " +
                "Call SaveChanges() / SaveChangesAsync() (or pass true), or split the " +
                "audit-relevant work into a dedicated AuditingDbContext call."
            );
        }
    }



    private static bool VerifyAuditCommitted(DbContext context, Guid transactionId)
    {
        return context.Set<AuditHeader>()
            .AsNoTracking()
            .Any(h => h.TransactionId == transactionId);
    }



    private static Task<bool> VerifyAuditCommittedAsync
    (
        DbContext context,
        Guid transactionId,
        CancellationToken cancellationToken
    )
    {
        return context.Set<AuditHeader>()
            .AsNoTracking()
            .AnyAsync(h => h.TransactionId == transactionId, cancellationToken);
    }



    /// <summary>
    /// State threaded through the execution strategy: one instance per
    /// <c>SaveChanges</c> call, shared by every attempt the strategy makes.
    /// </summary>
    private sealed class SaveAttempt
    {
        private readonly ChangeTrackerSnapshot _snapshot;
        private bool _started;



        public SaveAttempt
        (
            AuditingDbContext context,
            Guid transactionId,
            ChangeTrackerSnapshot snapshot
        )
        {
            Context = context;
            TransactionId = transactionId;
            _snapshot = snapshot;
        }



        public AuditingDbContext Context { get; }

        public Guid TransactionId { get; }



        /// <summary>
        /// Called at the start of every attempt. A retry first undoes what the failed
        /// attempt did to the change tracker: its accepted user entries are put back in
        /// their pending state and its audit rows are detached, so the retry saves the
        /// user's changes again and writes exactly one set of audit rows.
        /// </summary>
        public void BeginAttempt()
        {
            if (_started)
            {
                Context.UndoAuditPass(TransactionId);
                _snapshot.Restore(Context);
            }

            _started = true;
        }
    }
}
