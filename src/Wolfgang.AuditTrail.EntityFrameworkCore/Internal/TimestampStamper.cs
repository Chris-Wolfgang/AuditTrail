using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Metadata;

namespace Wolfgang.AuditTrail.Internal;



/// <summary>
/// Sets the created-at and modified-at properties of one save's entities (#808), shared by both
/// save paths. It runs before the audit rows are captured, so they record the new values, and
/// remembers what it replaced, so a failed save can be undone: otherwise the next attempt would
/// take the failed one's creation time for a value the application set.
/// </summary>
internal sealed class TimestampStamper
{
    private readonly IReadOnlyDictionary<IEntityType, TimestampPlan> _plans;
    private readonly TimeProvider _timeProvider;
    private readonly List<Stamp> _stamps = new();

    private DateTimeOffset? _instant;



    private TimestampStamper(IReadOnlyDictionary<IEntityType, TimestampPlan> plans, TimeProvider timeProvider)
    {
        _plans = plans;
        _timeProvider = timeProvider;
    }



    /// <summary>
    /// Starts one save's stamping, or returns <c>null</c> when the model has no timestamp
    /// property, so such a model pays one annotation lookup per save.
    /// </summary>
    /// <exception cref="InvalidOperationException">Some marked property cannot be stamped.</exception>
    public static TimestampStamper? Create(DbContext context, TimeProvider timeProvider)
    {
        var plans = TimestampPlan.ForModel(context.Model);
        return plans.Count == 0 ? null : new TimestampStamper(plans, timeProvider);
    }



    /// <summary>
    /// Stamps every pending entity. Called again after the <see cref="IAuditRowsWrittenHook"/>s,
    /// for what they added; the whole save shares one instant, so a second call changes nothing
    /// on the entities the first one stamped.
    /// </summary>
    public void StampPending(DbContext context)
    {
        // Entries() detects changes, and setting a value can change an entry's state, so the
        // entries are listed before any is touched.
        var pending = context
            .ChangeTracker
            .Entries()
            .Where(static e => e.State is EntityState.Added or EntityState.Modified)
            .ToList();

        foreach (var entry in pending)
        {
            if (!_plans.TryGetValue(entry.Metadata, out var plan))
            {
                continue;
            }

            if (entry.State == EntityState.Added)
            {
                StampAdded(entry, plan);
            }
            else
            {
                StampModified(entry, plan);
            }
        }
    }



    /// <summary>
    /// Puts back the values the save replaced, on entities that are still pending. An entity
    /// whose changes were accepted, or whose timestamp has been changed since, is left alone.
    /// Safe to call more than once.
    /// </summary>
    public void Undo()
    {
        // Newest first, so a property stamped twice ends on its first value.
        for (var i = _stamps.Count - 1; i >= 0; i--)
        {
            var stamp = _stamps[i];
            if (stamp.Entry.State != stamp.State || !Equals(stamp.Property.CurrentValue, stamp.Value))
            {
                continue;
            }

            stamp.Property.CurrentValue = stamp.PreviousValue;
            if (stamp.State == EntityState.Modified)
            {
                stamp.Property.IsModified = stamp.WasModified;
            }
        }

        _stamps.Clear();
    }



    private void StampAdded(EntityEntry entry, TimestampPlan plan)
    {
        foreach (var metadata in plan.CreatedAt)
        {
            var property = PropertyOf(entry, metadata);
            if (IsUnset(property.CurrentValue))
            {
                Set(entry, property);
            }
        }

        foreach (var metadata in plan.ModifiedAt)
        {
            Set(entry, PropertyOf(entry, metadata));
        }
    }



    private void StampModified(EntityEntry entry, TimestampPlan plan)
    {
        // Update(entity) flags every property, so a detached entity that never carried its
        // creation time would otherwise overwrite it.
        foreach (var property in plan.CreatedAt.Select(p => PropertyOf(entry, p)).Where(static p => p.IsModified))
        {
            property.CurrentValue = property.OriginalValue;
            property.IsModified = false;
        }

        // Nothing left to write once the change to the creation time is gone.
        if (!EntryProperties.All(entry).Any(static p => p.IsModified))
        {
            return;
        }

        foreach (var metadata in plan.ModifiedAt)
        {
            Set(entry, PropertyOf(entry, metadata));
        }
    }



    private void Set(EntityEntry entry, PropertyEntry property)
    {
        var instant = _instant ??= _timeProvider.GetUtcNow().ToUniversalTime();
        var clrType = Nullable.GetUnderlyingType(property.Metadata.ClrType) ?? property.Metadata.ClrType;
        // Boxed one by one: a plain conditional would convert the DateTime to a DateTimeOffset.
        var value = clrType == typeof(DateTime) ? (object)instant.UtcDateTime : instant;

        _stamps.Add(new Stamp(entry, property, entry.State, property.CurrentValue, property.IsModified, value));
        property.CurrentValue = value;
    }



    private static bool IsUnset(object? value)
        => value is null || value.Equals(default(DateTimeOffset)) || value.Equals(default(DateTime));



    private static PropertyEntry PropertyOf(EntityEntry entry, IProperty metadata)
#if NET8_0_OR_GREATER
        => entry.Property(metadata);
#else
        => entry.Property(metadata.Name);
#endif



    private sealed record Stamp
    (
        EntityEntry Entry,
        PropertyEntry Property,
        EntityState State,
        object? PreviousValue,
        bool WasModified,
        object Value
    );
}
