using System.Collections.Generic;
#if NET8_0_OR_GREATER
using System.Collections.Concurrent;
using System.Linq;
using Microsoft.EntityFrameworkCore.Metadata;
#endif
using Microsoft.EntityFrameworkCore.ChangeTracking;

namespace Wolfgang.AuditTrail.Internal;



/// <summary>
/// Lists the mapped properties of a tracked entity, including the members of its complex
/// types.
/// </summary>
internal static class EntryProperties
{
    /// <summary>
    /// Every property of <paramref name="entry"/>: its own, then the members of its complex
    /// types at any depth. <see cref="EntityEntry.Properties"/> leaves the latter out
    /// although they are columns of the same table.
    /// </summary>
    /// <remarks>
    /// Collections of complex types (EF Core 10, stored as JSON) are not included.
    /// </remarks>
    public static IEnumerable<PropertyEntry> All(EntityEntry entry)
    {
#if NET8_0_OR_GREATER
        // Most entities have no complex type. For those this costs one dictionary lookup.
        return HasComplexProperties.GetOrAdd(entry.Metadata, static type => type.GetComplexProperties().Any())
            ? entry.Properties.Concat(entry.ComplexProperties.SelectMany(Members))
            : entry.Properties;
#else
        return entry.Properties;
#endif
    }



#if NET8_0_OR_GREATER
    // Per entity type of a model; bounded by the models an application builds. Used by
    // ChangeTrackerSnapshot, which needs every property; capture walks AuditEntityPlan.
    private static readonly ConcurrentDictionary<IEntityType, bool> HasComplexProperties = new();



    private static IEnumerable<PropertyEntry> Members(ComplexPropertyEntry complex)
        => complex.Properties.Concat(complex.ComplexProperties.SelectMany(Members));
#endif
}
