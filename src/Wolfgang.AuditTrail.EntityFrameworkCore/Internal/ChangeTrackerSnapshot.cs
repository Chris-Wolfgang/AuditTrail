using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Metadata;
using Wolfgang.AuditTrail.Entities;

namespace Wolfgang.AuditTrail.Internal;



/// <summary>
/// The pending (Added / Modified / Deleted) state of a context's change tracker, taken
/// before an audited save runs under a retrying execution strategy, so an attempt that
/// failed after its user pass was accepted can be undone before the strategy retries.
/// </summary>
/// <remarks>
/// <para>
/// <see cref="AuditingDbContext"/> saves in two passes inside one transaction: the user's
/// entities, then the audit rows. The user entries must be accepted between the passes, or
/// the audit-pass save would write them a second time. When a transient error then fails
/// the audit pass or the commit, the transaction rolls back but the tracker still says the
/// user's changes are saved. Without this snapshot the retry would save no user rows and a
/// second set of audit rows.
/// </para>
/// <para>
/// Restoring puts every captured entry back in its pre-save state: Added entries are added
/// again with their temporary key values (so store-generated keys are generated again),
/// Modified entries get back their original values and modified flags, and Deleted entries
/// are re-attached as deleted. Audit rows a failed attempt left tracked are detached.
/// </para>
/// </remarks>
internal sealed class ChangeTrackerSnapshot
{
    private readonly List<EntrySnapshot> _entries;



    private ChangeTrackerSnapshot(List<EntrySnapshot> entries)
    {
        _entries = entries;
    }



    /// <summary>
    /// Records every tracked entry that the next save would write, other than the audit
    /// entities themselves.
    /// </summary>
    public static ChangeTrackerSnapshot Capture(DbContext context)
    {
        var entries = new List<EntrySnapshot>();

        foreach (var entry in context.ChangeTracker.Entries())
        {
            if (entry.Entity is AuditHeader or AuditDetail)
            {
                continue;
            }

            if (entry.State is EntityState.Added or EntityState.Modified or EntityState.Deleted)
            {
                entries.Add(EntrySnapshot.Capture(entry));
            }
        }

        return new ChangeTrackerSnapshot(entries);
    }



    /// <summary>
    /// Puts the user's entries back in the state <see cref="Capture"/> recorded. The caller
    /// has already detached the failed attempt's audit rows with <see cref="DetachAuditRows"/>.
    /// </summary>
    public void Restore(DbContext context)
    {
        foreach (var snapshot in _entries)
        {
            snapshot.Restore(context);
        }
    }



    /// <summary>
    /// Detaches the audit rows of one save whatever their state, plus any added audit row:
    /// audit rows are only ever added by an audit pass, so an added one belongs to a save
    /// that has not committed.
    /// The rows are still Added after a failed audit pass, or Unchanged once accepted for the
    /// <see cref="IAuditRowsWrittenHook"/>s, so both are matched.
    /// Every detail is detached before any header: detaching a header whose details are still
    /// tracked runs EF's delete fix-up on them, which throws when the model maps their
    /// relationship with a restricting delete behaviour (#806).
    /// </summary>
    public static void DetachAuditRows(DbContext context, Guid transactionId)
    {
        var headerIds = new HashSet<Guid>
        (
            context.ChangeTracker
                .Entries<AuditHeader>()
                .Select(e => e.Entity)
                .Where(h => h.TransactionId == transactionId)
                .Select(h => h.HeaderId)
        );

        var rows = context.ChangeTracker
            .Entries()
            .Where
            (
                e => e.State == EntityState.Added && (e.Entity is AuditHeader or AuditDetail)
                    || e.Entity is AuditHeader h && headerIds.Contains(h.HeaderId)
                    || e.Entity is AuditDetail d && headerIds.Contains(d.HeaderId)
            )
            .OrderBy(static e => e.Entity is AuditHeader)
            .ToList();
        foreach (var entry in rows)
        {
            entry.State = EntityState.Detached;
        }
    }



    private sealed class EntrySnapshot
    {
        private EntrySnapshot
        (
            object entity,
            EntityState state,
            PropertyValues currentValues,
            PropertyValues? originalValues,
            HashSet<IProperty> modifiedProperties,
            HashSet<string> temporaryProperties
        )
        {
            Entity = entity;
            State = state;
            CurrentValues = currentValues;
            OriginalValues = originalValues;
            ModifiedProperties = modifiedProperties;
            TemporaryProperties = temporaryProperties;
        }



        private object Entity { get; }

        private EntityState State { get; }

        private PropertyValues CurrentValues { get; }

        private PropertyValues? OriginalValues { get; }

        private HashSet<IProperty> ModifiedProperties { get; }

        private HashSet<string> TemporaryProperties { get; }



        public static EntrySnapshot Capture(EntityEntry entry)
        {
            // By metadata, not by name: members of two complex types can share a name.
            var modified = new HashSet<IProperty>();
            var temporary = new HashSet<string>(StringComparer.Ordinal);

            foreach (var property in EntryProperties.All(entry))
            {
                if (property.IsModified)
                {
                    modified.Add(property.Metadata);
                }

                if (property.IsTemporary)
                {
                    temporary.Add(property.Metadata.Name);
                }
            }

            return new EntrySnapshot
            (
                entry.Entity,
                entry.State,
                entry.CurrentValues.Clone(),
                entry.State == EntityState.Added ? null : entry.OriginalValues.Clone(),
                modified,
                temporary
            );
        }



        public void Restore(DbContext context)
        {
            var entry = context.Entry(Entity);

            switch (State)
            {
                case EntityState.Added:
                    RestoreAdded(entry);
                    break;

                case EntityState.Modified:
                    RestoreModified(entry);
                    break;

                default:
                    RestoreDeleted(entry);
                    break;
            }
        }



        private void RestoreAdded(EntityEntry entry)
        {
            entry.State = EntityState.Added;

            // The accepted save replaced each temporary key value with the one the
            // database generated, and that row was rolled back. Put the temporary value
            // back and mark it temporary again, so the retry lets the database generate
            // the key instead of inserting the rolled-back value explicitly.
            foreach (var name in TemporaryProperties)
            {
                var property = entry.Property(name);
                property.CurrentValue = CurrentValues[name];
                property.IsTemporary = true;
            }
        }



        private void RestoreModified(EntityEntry entry)
        {
            entry.CurrentValues.SetValues(CurrentValues);
            entry.OriginalValues.SetValues(OriginalValues!);

            // Flag the modified properties first, so clearing the others below never
            // leaves the entry with no modified property (which would make it Unchanged).
            // This runs only when a failed save is rolled back for a retry, not on every
            // save, so the LINQ iterator and delegate allocations are immaterial.
            foreach (var property in EntryProperties.All(entry).Where(p => ModifiedProperties.Contains(p.Metadata)))
            {
                property.IsModified = true;
            }

            foreach (var property in EntryProperties.All(entry).Where(p => p.IsModified && !ModifiedProperties.Contains(p.Metadata)))
            {
                property.IsModified = false;
            }
        }



        private void RestoreDeleted(EntityEntry entry)
        {
            entry.State = EntityState.Deleted;
            entry.OriginalValues.SetValues(OriginalValues!);
        }
    }
}
