using System.Threading;
using System.Threading.Tasks;

namespace Wolfgang.AuditTrail;

/// <summary>
/// Called after a save's audit rows are inserted and before its transaction commits, so
/// work that must stay in step with the audit (for example an outbox entry carrying copies
/// of the rows) is written in the same transaction as the data and its history.
/// </summary>
/// <remarks>
/// <para>
/// Register implementations in DI as <see cref="IAuditRowsWrittenHook"/>.
/// <see cref="DbContextOptionsBuilderExtensions.UseAuditing"/> resolves every registered
/// hook for <see cref="AuditSaveChangesInterceptor"/>; a class derived from
/// <see cref="AuditingDbContext"/> takes them through its constructor. Hooks run in
/// registration order.
/// </para>
/// <para>
/// <b>Transaction.</b> The hook runs inside the transaction AuditTrail opened for the save,
/// or inside the caller's own transaction when one was already open. If a hook throws, the
/// save fails and rolls back: the data, the audit rows and anything the hook wrote.
/// </para>
/// <para>
/// <b>Writing other entities.</b> A hook may add, change or remove other entities through
/// <see cref="AuditRowsWrittenEventData.DbContext"/>. AuditTrail saves them, in the same
/// transaction, once every hook has run; leave the saving to AuditTrail. These writes are
/// part of the audit pass, so they are not audited themselves.
/// </para>
/// <para>
/// <b>One-save mode.</b> When <see cref="AuditOptions.SaveMode"/> writes the audit rows in the
/// same save as the data, the hooks run just before that save, with the rows final but still
/// Added and not yet in the database. Anything a hook adds is written by that save, which is
/// atomic on its own. A hook must not call <c>SaveChanges</c> in this mode: it throws an
/// <see cref="System.InvalidOperationException"/>.
/// </para>
/// <para>
/// <b>Lifetime.</b> Register a hook as a singleton and keep it free of per-request state: it
/// is handed the saving context in <see cref="AuditRowsWrittenEventData.DbContext"/>. With
/// <c>AddDbContextPool</c> or <c>AddDbContextFactory</c> the hooks are resolved once, from the
/// root provider, so a hook registered as scoped fails there (or, without scope validation,
/// one instance is shared by every context).
/// </para>
/// <para>
/// <b>Read-only audit rows.</b> A hook must not change, add or remove audit rows. If it does,
/// the save fails with an <see cref="System.InvalidOperationException"/> and rolls back.
/// </para>
/// <para>
/// <b>When it is not called.</b> A save that produced no audit rows, and a save on a context
/// whose auditing is suppressed, do not call it. <see cref="AuditingDbContext"/> under a
/// retrying execution strategy may call it again on a retry: what the failed attempt's
/// hooks added is discarded first.
/// </para>
/// <para>
/// <c>SaveChanges</c> calls <see cref="OnAuditRowsWritten"/>; <c>SaveChangesAsync</c> calls
/// <see cref="OnAuditRowsWrittenAsync"/>.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// public sealed class OutboxHook : IAuditRowsWrittenHook
/// {
///     // Register it with services.AddSingleton&lt;IAuditRowsWrittenHook, OutboxHook&gt;().
///     public void OnAuditRowsWritten(AuditRowsWrittenEventData eventData)
///     {
///         eventData.DbContext.Add(new OutboxEntry
///         {
///             AuditTransactionId = eventData.TransactionId,
///             AuditRowCount = eventData.Headers.Count,
///         });
///     }
///
///     public Task OnAuditRowsWrittenAsync(AuditRowsWrittenEventData eventData, CancellationToken cancellationToken)
///     {
///         OnAuditRowsWritten(eventData);
///         return Task.CompletedTask;
///     }
/// }
///
/// // An outbox row that carries the save's audit transaction id to another system.
/// public sealed class OutboxEntry
/// {
///     public int Id { get; set; }
///     public Guid AuditTransactionId { get; set; }
///     public int AuditRowCount { get; set; }
/// }
/// </code>
/// </example>
public interface IAuditRowsWrittenHook
{
    /// <summary>
    /// Called by <c>SaveChanges</c> after the save's audit rows are inserted and before it commits.
    /// </summary>
    /// <param name="eventData">The context, the save's transaction id and the rows just written.</param>
    void OnAuditRowsWritten(AuditRowsWrittenEventData eventData);



    /// <summary>
    /// Called by <c>SaveChangesAsync</c> after the save's audit rows are inserted and before it commits.
    /// </summary>
    /// <param name="eventData">The context, the save's transaction id and the rows just written.</param>
    /// <param name="cancellationToken">The save's cancellation token.</param>
    /// <returns>A task that completes when the hook is done.</returns>
    Task OnAuditRowsWrittenAsync(AuditRowsWrittenEventData eventData, CancellationToken cancellationToken);
}
