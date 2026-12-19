using System.Collections.Generic;
using Microsoft.EntityFrameworkCore.ChangeTracking;

namespace Wolfgang.AuditTrail.Internal;

/// <summary>
/// Snapshot of one entity's state, captured from the change tracker before its changes are
/// accepted. The audit header / detail rows are built from it once the user's changes have
/// been written, so database-generated keys can be read back from <see cref="Entry"/> for
/// Inserts and Updates. For Deletes the <see cref="EntityEntry"/> is detached when the save
/// is accepted, so <see cref="KeyValuesBeforeSave"/> keeps the primary-key values.
/// </summary>
/// <remarks>
/// <see cref="AuditingDbContext"/> captures it after its user pass, so it sees what every
/// <c>SavingChanges</c> handler changed. The interceptor captures it in its own
/// <c>SavingChanges</c>, so it sees only what interceptors registered before it changed.
/// </remarks>
internal sealed class PendingAuditEntry
{
    public required EntityEntry Entry { get; init; }

    public required AuditOperation Operation { get; init; }

    public required string EntityType { get; init; }

    public required string EntityTable { get; init; }

    public required IReadOnlyList<PendingAuditValue> ChangedValues { get; init; }

    public required IReadOnlyList<object?> KeyValuesBeforeSave { get; init; }
}
