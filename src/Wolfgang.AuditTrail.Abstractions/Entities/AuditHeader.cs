using System;
using System.Collections.Generic;

namespace Wolfgang.AuditTrail.Entities;

/// <summary>
/// One row per audited entity change. Grouped with sibling header rows from the same
/// <c>SaveChanges</c> call via <see cref="TransactionId"/>.
/// </summary>
public class AuditHeader
{
    /// <summary>Primary key.</summary>
    public Guid HeaderId { get; set; }



    /// <summary>
    /// The order the database stored this row in, assigned by the database (schema version 5,
    /// #571): sort by it to read the audit trail in insert order, which <see cref="HeaderId"/>
    /// and <see cref="AuditedAtUtc"/> cannot guarantee (several application servers, imported
    /// rows).
    /// </summary>
    /// <remarks>
    /// <para>
    /// Never set it: the database numbers each new row, and a value set before an insert is
    /// ignored. After a save it holds the stored value,
    /// except on SQLite, where a trigger numbers the row after the insert and the saved object
    /// keeps 0 (query the row for its number). Rows written by a bulk writer keep 0 in memory.
    /// </para>
    /// <para>
    /// Rows that existed before the upgrade to schema version 5 are numbered in
    /// (<see cref="AuditedAtUtc"/>, <see cref="TransactionId"/>, <see cref="Ordinal"/>) order.
    /// Tables created outside <c>audittrail migrate</c> on MySQL, MariaDB or SQLite hold 0 until
    /// the command next runs, which numbers them.
    /// </para>
    /// </remarks>
    public long AuditSeq { get; set; }



    /// <summary>
    /// Shared by every header row produced by a single <c>SaveChanges</c> call. Lets
    /// consumers reconstruct "what changed together" without joining on timestamps.
    /// </summary>
    public Guid TransactionId { get; set; }



    /// <summary>
    /// Zero-based position of this header within its <see cref="TransactionId"/>
    /// group, in the order the change tracker reported the entities. Lets a consumer
    /// show what happened first inside one <c>SaveChanges</c>, which
    /// <see cref="AuditedAtUtc"/> cannot: that is captured once per save and is
    /// identical across every header in the transaction.
    /// </summary>
    /// <remarks>
    /// Rows written before this column existed read <c>0</c>, so on pre-upgrade data
    /// zero means "unknown" as much as "first". Order within a transaction is only
    /// meaningful where at least one sibling header is non-zero.
    /// </remarks>
    public int Ordinal { get; set; }



    /// <summary>
    /// UTC time this audit store recorded the row: when the interceptor wrote it, or when
    /// an import inserted it. For the time the change happened at its source, see
    /// <see cref="OccurredAtUtc"/>.
    /// </summary>
    public DateTime AuditedAtUtc { get; set; }



    /// <summary>
    /// UTC time the change happened at its source, when that differs from when this store
    /// recorded it (<see cref="AuditedAtUtc"/>): an offline client's history imported when
    /// it syncs, a backfill, or a migrated legacy audit. <see langword="null"/> means the
    /// same as <see cref="AuditedAtUtc"/>.
    /// </summary>
    /// <remarks>
    /// Audit capture never sets it. A caller that inserts <see cref="AuditHeader"/> rows
    /// itself, such as an import through a context that maps the audit tables with
    /// <c>ApplyAuditing</c>, sets it. To order events by when they happened, use
    /// <c>COALESCE(OccurredAtUtc, AuditedAtUtc)</c>.
    /// </remarks>
    public DateTime? OccurredAtUtc { get; set; }



    /// <summary>
    /// Authenticated principal — typically the service account running the app, or
    /// the directly logged-in user.
    /// </summary>
    public string UserId { get; set; } = string.Empty;



    /// <summary>
    /// End user the authenticated principal was acting on behalf of (web scenarios
    /// where a service account handles a request from a human user). <c>null</c> in
    /// non-impersonation scenarios.
    /// </summary>
    public string? OnBehalfOfUserId { get; set; }



    /// <summary>
    /// CLR full type name of the audited entity; for a shared-type entity (such as an implicit
    /// many-to-many join), EF Core's name for the entity type.
    /// </summary>
    public string EntityType { get; set; } = string.Empty;



    /// <summary>Fully-qualified table name (including schema) the entity maps to.</summary>
    public string EntityTable { get; set; } = string.Empty;



    /// <summary>
    /// Primary-key value(s) serialized by the configured
    /// <see cref="IAuditEntityKeySerializer"/>. For single-column keys this is the
    /// key's string form; for composite keys it is the serializer's chosen encoding.
    /// </summary>
    public string EntityKey { get; set; } = string.Empty;



    /// <summary>The type of change. See <see cref="AuditOperation"/>.</summary>
    public AuditOperation Operation { get; set; }



    /// <summary>Navigation to the per-column detail rows.</summary>
    public ICollection<AuditDetail> Details { get; set; } = new List<AuditDetail>();
}
