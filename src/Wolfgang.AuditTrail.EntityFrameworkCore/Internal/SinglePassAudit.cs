using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace Wolfgang.AuditTrail.Internal;



/// <summary>
/// One-save mode (<see cref="AuditSaveMode"/>, #688), shared by both save paths: the audit
/// rows are added to the change tracker before the save, and the
/// <see cref="IAuditRowsWrittenHook"/>s run then, so the rows and whatever the hooks add are
/// written by the same <c>SaveChanges</c> as the data.
/// </summary>
internal sealed class SinglePassAudit
{
    private const string RunningHooksItemsKey = "Wolfgang.AuditTrail.SinglePassHooks";

    private readonly Guid _transactionId;
    private HashSet<object>? _pendingBeforeHooks;



    /// <summary>
    /// Starts one save's one-save audit. The caller keeps the instance where its failure path
    /// finds it before calling <see cref="Add"/>, so a hook that throws can be undone.
    /// </summary>
    public SinglePassAudit(Guid transactionId)
    {
        _transactionId = transactionId;
    }



    /// <summary>
    /// Adds the save's audit rows (never through the bulk writer: the mode promises one save)
    /// and runs the hooks.
    /// </summary>
    public void Add
    (
        DbContext context,
        List<PendingAuditEntry> pending,
        IAuditUserProvider userProvider,
        AuditOptions options,
        TimeProvider timeProvider,
        Func<Guid> guidProvider,
        IAuditRowsWrittenHook[] hooks
    )
    {
        var headers = AuditCapture.AddAuditEntities(context, pending, userProvider, options, _transactionId, bulkWriter: null, timeProvider, guidProvider);
        if (hooks.Length > 0 && headers.Count > 0)
        {
            BeforeHooks(context);
            try
            {
                AuditRowsWrittenHooks.RunBeforeSave(hooks, context, _transactionId, headers);
            }
            finally
            {
                context.RemoveItem(RunningHooksItemsKey);
            }
        }
    }



    /// <summary>Async counterpart to <see cref="Add"/>.</summary>
    public async Task AddAsync
    (
        DbContext context,
        List<PendingAuditEntry> pending,
        IAuditUserProvider userProvider,
        AuditOptions options,
        TimeProvider timeProvider,
        Func<Guid> guidProvider,
        IAuditRowsWrittenHook[] hooks,
        CancellationToken cancellationToken
    )
    {
        var headers = AuditCapture.AddAuditEntities(context, pending, userProvider, options, _transactionId, bulkWriter: null, timeProvider, guidProvider);
        if (hooks.Length > 0 && headers.Count > 0)
        {
            BeforeHooks(context);
            try
            {
                await AuditRowsWrittenHooks
                    .RunBeforeSaveAsync(hooks, context, _transactionId, headers, cancellationToken)
                    .ConfigureAwait(false);
            }
            finally
            {
                context.RemoveItem(RunningHooksItemsKey);
            }
        }
    }



    /// <summary>
    /// A hook that saves in one-save mode would write the data and the audit rows in a save
    /// of its own, apart from the one the caller asked for. Both save paths call this first.
    /// </summary>
    /// <exception cref="InvalidOperationException">A hook is running in one-save mode.</exception>
    public static void ThrowIfHookIsSaving(DbContext context)
    {
        if (context.GetItem<bool?>(RunningHooksItemsKey) == true)
        {
            throw new InvalidOperationException
            (
                $"An {nameof(IAuditRowsWrittenHook)} called SaveChanges while AuditOptions.SaveMode wrote the " +
                "audit rows in the same save as the data. Leave the saving to AuditTrail: what the hook adds " +
                "is written by that save."
            );
        }
    }



    /// <summary>
    /// Undoes what this save added to the change tracker when it failed: its audit rows are
    /// detached, and what the hooks added or changed is put back. The user's own entries stay
    /// pending, as after any failed <c>SaveChanges</c>. Safe to call more than once.
    /// </summary>
    public void Undo(DbContext context)
    {
        ChangeTrackerSnapshot.DetachAuditRows(context, _transactionId);
        if (_pendingBeforeHooks is { } before)
        {
            AuditRowsWrittenHooks.Undo
            (
                AuditRowsWrittenHooks
                    .PendingEntries(context)
                    .Where(e => !before.Contains(e.Entity))
                    .ToList()
            );
            _pendingBeforeHooks = null;
        }
    }



    // Remembers what was pending before the hooks ran, so Undo puts back only their work,
    // and marks the context so a hook that saves fails at once.
    private void BeforeHooks(DbContext context)
    {
        _pendingBeforeHooks = new HashSet<object>
        (
            AuditRowsWrittenHooks.PendingEntries(context).Select(static e => e.Entity),
            ReferenceEqualityComparer.Instance
        );
        context.SetItem(RunningHooksItemsKey, value: true);
    }
}
