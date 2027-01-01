using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Metadata;

namespace Wolfgang.AuditTrail.Internal;



/// <summary>
/// Sets the created-at and modified-at properties (#808) and the created-by and modified-by
/// properties (#814) of one save's entities, shared by both save paths. It runs before the audit rows are captured, so they record the new values, and
/// remembers what it replaced, so a failed save can be undone: otherwise the next attempt would
/// take the failed one's creation time, or its user, for a value the application set.
/// </summary>
internal sealed class EntityStamper
{
    private readonly IReadOnlyDictionary<IEntityType, StampPlan> _plans;
    private readonly TimeProvider _timeProvider;
    private readonly IAuditUserProvider _userProvider;
    private readonly List<Stamp> _stamps = new();

    private DateTimeOffset? _instant;
    private string? _userId;



    private EntityStamper
    (
        IReadOnlyDictionary<IEntityType, StampPlan> plans,
        TimeProvider timeProvider,
        IAuditUserProvider userProvider
    )
    {
        _plans = plans;
        _timeProvider = timeProvider;
        _userProvider = userProvider;
    }



    /// <summary>
    /// Starts one save's stamping, or returns <c>null</c> when the model has no stamped
    /// property, so such a model pays one annotation lookup per save.
    /// </summary>
    /// <exception cref="InvalidOperationException">Some marked property cannot be stamped.</exception>
    public static EntityStamper? Create(DbContext context, TimeProvider timeProvider, IAuditUserProvider userProvider)
    {
        var plans = StampPlan.ForModel(context.Model);
        return plans.Count == 0 ? null : new EntityStamper(plans, timeProvider, userProvider);
    }



    /// <summary>
    /// Stamps every pending entity. Called again after the <see cref="IAuditRowsWrittenHook"/>s,
    /// for what they added; the whole save shares one instant and one user, so a second call
    /// changes nothing on the entities the first one stamped.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// A user is needed and the provider returned one with no <see cref="AuditUser.UserId"/>.
    /// </exception>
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
    /// whose changes were accepted, or whose stamped value has been changed since, is left alone.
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



    private void StampAdded(EntityEntry entry, StampPlan plan)
    {
        foreach (var metadata in plan.CreatedAt)
        {
            var property = PropertyOf(entry, metadata);
            if (IsUnsetTime(property.CurrentValue))
            {
                SetTime(entry, property);
            }
        }

        foreach (var metadata in plan.ModifiedAt)
        {
            SetTime(entry, PropertyOf(entry, metadata));
        }

        foreach (var metadata in plan.CreatedBy)
        {
            var property = PropertyOf(entry, metadata);
            if (string.IsNullOrWhiteSpace((string?)property.CurrentValue))
            {
                SetUser(entry, property);
            }
        }

        foreach (var metadata in plan.ModifiedBy)
        {
            SetUser(entry, PropertyOf(entry, metadata));
        }
    }



    private void StampModified(EntityEntry entry, StampPlan plan)
    {
        // Update(entity) flags every property, so a detached entity that never carried its
        // creation time or its creator would otherwise overwrite them.
        var created = plan
            .CreatedAt
            .Concat(plan.CreatedBy)
            .Select(p => PropertyOf(entry, p))
            .Where(static p => p.IsModified);
        foreach (var property in created)
        {
            property.CurrentValue = property.OriginalValue;
            property.IsModified = false;
        }

        // Nothing left to write once the changes to those are gone.
        if (!EntryProperties.All(entry).Any(static p => p.IsModified))
        {
            return;
        }

        foreach (var metadata in plan.ModifiedAt)
        {
            SetTime(entry, PropertyOf(entry, metadata));
        }

        foreach (var metadata in plan.ModifiedBy)
        {
            SetUser(entry, PropertyOf(entry, metadata));
        }
    }



    private void SetTime(EntityEntry entry, PropertyEntry property)
    {
        var instant = _instant ??= _timeProvider.GetUtcNow().ToUniversalTime();
        var clrType = Nullable.GetUnderlyingType(property.Metadata.ClrType) ?? property.Metadata.ClrType;
        // Boxed one by one: a plain conditional would convert the DateTime to a DateTimeOffset.
        Set(entry, property, clrType == typeof(DateTime) ? (object)instant.UtcDateTime : instant);
    }



    // The stamper asks the provider once per save, and only when it has something to stamp.
    // The header rows ask it separately (AuditCapture.BuildHeaders).
    private void SetUser(EntityEntry entry, PropertyEntry property)
        => Set(entry, property, _userId ??= AuditCapture.GetRequiredUser(_userProvider).UserId);



    private void Set(EntityEntry entry, PropertyEntry property, object value)
    {
        _stamps.Add(new Stamp(entry, property, entry.State, property.CurrentValue, property.IsModified, value));
        property.CurrentValue = value;
    }



    private static bool IsUnsetTime(object? value)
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
