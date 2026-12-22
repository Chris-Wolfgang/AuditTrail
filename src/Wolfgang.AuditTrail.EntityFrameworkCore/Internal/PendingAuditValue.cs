using System;
using Microsoft.EntityFrameworkCore.ChangeTracking;

namespace Wolfgang.AuditTrail.Internal;

internal sealed class PendingAuditValue
{
    public required string ColumnName { get; init; }

    public required Type ClrType { get; init; }

    /// <summary>
    /// The tracked property, read again for Inserts/Updates once the save has run so
    /// database-generated columns (defaults, computed, identity) record the post-save value
    /// instead of the pre-save CLR default. Held as the entry rather than looked up by name,
    /// because a complex type's members cannot be found by name on the entity.
    /// </summary>
    public required PropertyEntry Property { get; init; }

    /// <summary>
    /// Pre-captured value. For Deletes this is the only authoritative source
    /// (the <c>EntityEntry</c> detaches after save). For Inserts/Updates this
    /// is the pre-save value; <c>AddAuditEntities</c> re-reads
    /// <c>CurrentValue</c> after save and prefers that.
    /// </summary>
    public object? Value { get; init; }

    /// <summary>
    /// <c>true</c> when the change is recorded without its value (#706); <see cref="Value"/> is
    /// then always <c>null</c>, so the hidden value is not kept with the pending row.
    /// </summary>
    public bool IsRedacted { get; init; }
}
