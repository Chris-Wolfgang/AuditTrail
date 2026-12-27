using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Metadata;

namespace Wolfgang.AuditTrail.Internal;



/// <summary>One audited property of an <see cref="AuditEntityPlan"/>, with its column name.</summary>
internal sealed class AuditedProperty
{
#if NET8_0_OR_GREATER
    private readonly IReadOnlyList<IComplexProperty> _complexPath;



    /// <summary>Describes a property of the entity itself or of a complex type inside it.</summary>
    /// <param name="metadata">The property.</param>
    /// <param name="columnName">Its mapped column name.</param>
    /// <param name="isRedacted">Whether the property's values are hidden (#706).</param>
    /// <param name="complexPath">
    /// The complex properties from the entity down to the type that declares
    /// <paramref name="metadata"/>; empty for a property of the entity itself.
    /// </param>
    public AuditedProperty(IProperty metadata, string columnName, bool isRedacted, IReadOnlyList<IComplexProperty> complexPath)
    {
        Metadata = metadata;
        ColumnName = columnName;
        IsRedacted = isRedacted;
        _complexPath = complexPath;
    }
#endif



    /// <summary>Describes a property of the entity itself.</summary>
    /// <param name="metadata">The property.</param>
    /// <param name="columnName">Its mapped column name.</param>
    /// <param name="isRedacted">Whether the property's values are hidden (#706).</param>
    public AuditedProperty(IProperty metadata, string columnName, bool isRedacted)
    {
        Metadata = metadata;
        ColumnName = columnName;
        IsRedacted = isRedacted;
#if NET8_0_OR_GREATER
        _complexPath = Array.Empty<IComplexProperty>();
#endif
    }



    public IProperty Metadata { get; }



    public string ColumnName { get; }



    /// <summary>
    /// <c>true</c> when a change is recorded without its value (<see cref="AuditRedactAttribute"/>
    /// or <c>.AuditRedact()</c>).
    /// </summary>
    public bool IsRedacted { get; }



    /// <summary>The property's change-tracking entry on <paramref name="entry"/>.</summary>
    public PropertyEntry EntryOf(EntityEntry entry)
    {
#if NET8_0_OR_GREATER
        if (_complexPath.Count > 0)
        {
            var complex = entry.ComplexProperty(_complexPath[0]);
            for (var i = 1; i < _complexPath.Count; i++)
            {
                complex = complex.ComplexProperty(_complexPath[i]);
            }

            return complex.Property(Metadata);
        }

        return entry.Property(Metadata);
#else
        // EF Core 6 looks a property entry up by name only.
        return entry.Property(Metadata.Name);
#endif
    }
}
