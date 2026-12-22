using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Wolfgang.AuditTrail.Entities;

namespace Wolfgang.AuditTrail.Internal;

/// <summary>
/// Runs the <see cref="IAuditRowsWrittenHook"/>s for both save paths and checks that they
/// left the audit rows alone.
/// </summary>
internal static class AuditRowsWrittenHooks
{
    /// <summary>
    /// Copies the hooks into an array, rejecting a null entry so it fails at construction
    /// rather than in the middle of a save.
    /// </summary>
    /// <exception cref="ArgumentException"><paramref name="hooks"/> contains <see langword="null"/>.</exception>
    public static IAuditRowsWrittenHook[] ToArray(IEnumerable<IAuditRowsWrittenHook>? hooks, string parameterName)
    {
        if (hooks is null)
        {
            return Array.Empty<IAuditRowsWrittenHook>();
        }

        var array = hooks.ToArray();
        if (array.Any(static hook => hook is null))
        {
            throw new ArgumentException("The audit-rows-written hooks must not contain null.", parameterName);
        }

        return array;
    }



    public static void Run
    (
        IAuditRowsWrittenHook[] hooks,
        DbContext context,
        Guid transactionId,
        IReadOnlyList<AuditHeader> headers
    )
    {
        var eventData = new AuditRowsWrittenEventData(context, transactionId, headers);
        foreach (var hook in hooks)
        {
            hook.OnAuditRowsWritten(eventData);
        }

        EnsureAuditRowsUnchanged(context);
    }



    public static async Task RunAsync
    (
        IAuditRowsWrittenHook[] hooks,
        DbContext context,
        Guid transactionId,
        IReadOnlyList<AuditHeader> headers,
        CancellationToken cancellationToken
    )
    {
        var eventData = new AuditRowsWrittenEventData(context, transactionId, headers);
        foreach (var hook in hooks)
        {
            await hook.OnAuditRowsWrittenAsync(eventData, cancellationToken).ConfigureAwait(false);
        }

        EnsureAuditRowsUnchanged(context);
    }



    /// <summary>
    /// One-save mode (<see cref="AuditSaveMode"/>): the hooks run before the save, while the
    /// audit rows are still Added, so the check compares the rows with a copy taken first.
    /// </summary>
    public static void RunBeforeSave
    (
        IAuditRowsWrittenHook[] hooks,
        DbContext context,
        Guid transactionId,
        IReadOnlyList<AuditHeader> headers
    )
    {
        var before = AuditRowCopy.Take(context);
        var eventData = new AuditRowsWrittenEventData(context, transactionId, headers);
        foreach (var hook in hooks)
        {
            hook.OnAuditRowsWritten(eventData);
        }

        before.EnsureUnchanged(context);
    }



    /// <summary>Async counterpart to <see cref="RunBeforeSave"/>.</summary>
    public static async Task RunBeforeSaveAsync
    (
        IAuditRowsWrittenHook[] hooks,
        DbContext context,
        Guid transactionId,
        IReadOnlyList<AuditHeader> headers,
        CancellationToken cancellationToken
    )
    {
        var before = AuditRowCopy.Take(context);
        var eventData = new AuditRowsWrittenEventData(context, transactionId, headers);
        foreach (var hook in hooks)
        {
            await hook.OnAuditRowsWrittenAsync(eventData, cancellationToken).ConfigureAwait(false);
        }

        before.EnsureUnchanged(context);
    }



    /// <summary>
    /// The entries the hooks left pending: everything else was saved or accepted before they ran.
    /// </summary>
    public static List<EntityEntry> PendingEntries(DbContext context)
    {
        return context.ChangeTracker
            .Entries()
            .Where(static e => e.State is EntityState.Added or EntityState.Modified or EntityState.Deleted)
            .ToList();
    }



    /// <summary>
    /// Puts back what a failed attempt's hooks left pending: added entities are detached and
    /// changed or removed ones return to their original values, unchanged. A retry then runs
    /// the hooks again from a clean tracker.
    /// </summary>
    public static void Undo(List<EntityEntry> entries)
    {
        foreach (var entry in entries)
        {
            if (entry.State == EntityState.Added)
            {
                entry.State = EntityState.Detached;
            }
            else if (entry.State is EntityState.Modified or EntityState.Deleted)
            {
                entry.CurrentValues.SetValues(entry.OriginalValues);
                entry.State = EntityState.Unchanged;
            }
        }
    }



    private static void EnsureAuditRowsUnchanged(DbContext context)
    {
        // DetectChanges runs inside Entries(), so a property set on a tracked row shows here.
        var touched = context.ChangeTracker
            .Entries()
            .FirstOrDefault(static e => e.Entity is AuditHeader or AuditDetail && e.State != EntityState.Unchanged);

        if (touched is not null)
        {
            throw ReadOnlyRowsError($"left an {touched.Entity.GetType().Name} in the {touched.State} state");
        }
    }



    private static InvalidOperationException ReadOnlyRowsError(string what)
    {
        return new InvalidOperationException
        (
            $"An {nameof(IAuditRowsWrittenHook)} {what}. " +
            "Audit rows are read-only to the hooks: they must not be changed, added or removed. The save was rolled back."
        );
    }



    /// <summary>
    /// The tracked audit rows and their values, taken before the hooks run in one-save mode,
    /// where the rows are Added and a changed value leaves no trace in the entry's state.
    /// </summary>
    private sealed class AuditRowCopy
    {
        private readonly List<(EntityEntry Entry, EntityState State, object?[] Values)> _rows;



        private AuditRowCopy(List<(EntityEntry Entry, EntityState State, object?[] Values)> rows)
        {
            _rows = rows;
        }



        public static AuditRowCopy Take(DbContext context)
        {
            return new AuditRowCopy(AuditRows(context).Select(static e => (e, e.State, ValuesOf(e))).ToList());
        }



        public void EnsureUnchanged(DbContext context)
        {
            var now = AuditRows(context);
            if (now.Count != _rows.Count)
            {
                throw ReadOnlyRowsError($"changed the number of tracked audit rows from {_rows.Count} to {now.Count}");
            }

            foreach (var (entry, state, values) in _rows)
            {
                if (entry.State != state || !System.Collections.StructuralComparisons.StructuralEqualityComparer.Equals(values, ValuesOf(entry)))
                {
                    throw ReadOnlyRowsError($"changed an {entry.Entity.GetType().Name}");
                }
            }
        }



        private static List<EntityEntry> AuditRows(DbContext context)
        {
            return context.ChangeTracker
                .Entries()
                .Where(static e => e.Entity is AuditHeader or AuditDetail)
                .ToList();
        }



        private static object?[] ValuesOf(EntityEntry entry)
        {
            return entry.Metadata
                .GetProperties()
                .Select(p => entry.Property(p.Name).CurrentValue)
                .ToArray();
        }
    }
}
