using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;
using Wolfgang.AuditTrail.Entities;

namespace Wolfgang.AuditTrail.Internal;



/// <summary>
/// Everything capture needs about one entity type, worked out once from the finished model
/// (#688): whether the type is audited, its audited properties with their column names, and
/// its key. Each save then looks up one plan per entity type and walks a ready-made list,
/// instead of checking <c>[NotAudited]</c> and resolving the column name per property.
/// </summary>
/// <remarks>
/// Stored as a runtime annotation on the <see cref="IEntityType"/>, so it lives exactly as
/// long as the model (no process-wide cache to grow) and works the same with compiled models.
/// </remarks>
internal sealed class AuditEntityPlan
{
    private const string AnnotationName = "Wolfgang.AuditTrail:AuditEntityPlan";



    private AuditEntityPlan
    (
        bool isAudited,
        string entityTypeName,
        string entityTable,
        IReadOnlyList<AuditedProperty> properties,
        IReadOnlyList<IProperty>? keyProperties
    )
    {
        IsAudited = isAudited;
        EntityTypeName = entityTypeName;
        EntityTable = entityTable;
        Properties = properties;
        KeyProperties = keyProperties;
    }



    /// <summary>
    /// <c>false</c> for the audit tables themselves and for a type marked <c>[NotAudited]</c>
    /// or <c>.NotAudited()</c>: such a type never produces a header.
    /// </summary>
    public bool IsAudited { get; }



    /// <summary>The CLR type's full name, as stored in <see cref="AuditHeader.EntityType"/>.</summary>
    public string EntityTypeName { get; }



    /// <summary>The schema-qualified table name, as stored in <see cref="AuditHeader.EntityTable"/>.</summary>
    public string EntityTable { get; }



    /// <summary>
    /// The audited properties, complex-type members included: not part of the primary key
    /// and not <c>[NotAudited]</c>. Empty for a type that is not audited.
    /// </summary>
    public IReadOnlyList<AuditedProperty> Properties { get; }



    /// <summary>The primary-key properties, or <c>null</c> for a keyless type.</summary>
    public IReadOnlyList<IProperty>? KeyProperties { get; }



    /// <summary>The plan for <paramref name="entityType"/>, built on first use.</summary>
    public static AuditEntityPlan For(IEntityType entityType)
    {
        return entityType.GetOrAddRuntimeAnnotationValue
        (
            AnnotationName,
            static type => Build(type!),
            entityType
        );
    }



    private static AuditEntityPlan Build(IEntityType entityType)
    {
        var clrType = entityType.ClrType;
        var entityTypeName = clrType.FullName ?? clrType.Name;
        var entityTable = entityType.GetSchemaQualifiedTableName() ?? entityType.GetTableName() ?? clrType.Name;
        var keyProperties = entityType.FindPrimaryKey()?.Properties;

        var isAudited = clrType != typeof(AuditHeader)
            && clrType != typeof(AuditDetail)
            && !NotAuditedAnnotation.IsSet(entityType)
            && !IsNotAuditedType(clrType);

        if (!isAudited)
        {
            return new AuditEntityPlan(isAudited: false, entityTypeName, entityTable, Array.Empty<AuditedProperty>(), keyProperties);
        }

        var properties = new List<AuditedProperty>();
        foreach (var property in entityType.GetProperties())
        {
            if (!property.IsPrimaryKey() && !HasNotAuditedMarker(property))
            {
                properties.Add(new AuditedProperty(property, ResolveMappedColumnName(property)));
            }
        }

#if NET8_0_OR_GREATER
        foreach (var complex in entityType.GetComplexProperties())
        {
            AddComplexMembers(properties, complex, Array.Empty<IComplexProperty>());
        }
#endif

        return new AuditEntityPlan(isAudited: true, entityTypeName, entityTable, properties, keyProperties);
    }



#if NET8_0_OR_GREATER
    // [NotAudited] on a complex type's class, or on the property that holds it, excludes
    // every member at any nesting depth, so such a branch is not walked at all.
    private static void AddComplexMembers
    (
        List<AuditedProperty> properties,
        IComplexProperty complex,
        IReadOnlyList<IComplexProperty> parentPath
    )
    {
#if NET10_0_OR_GREATER
        // A complex collection is stored as JSON and has no per-member columns.
        if (complex.IsCollection)
        {
            return;
        }
#endif
        if (IsNotAuditedType(complex.ComplexType.ClrType) || HasNotAuditedAttribute(complex))
        {
            return;
        }

        var path = parentPath.Append(complex).ToArray();
        foreach (var property in complex.ComplexType.GetProperties())
        {
            if (!HasNotAuditedMarker(property))
            {
                properties.Add(new AuditedProperty(property, ResolveMappedColumnName(property), path));
            }
        }

        foreach (var nested in complex.ComplexType.GetComplexProperties())
        {
            AddComplexMembers(properties, nested, path);
        }
    }
#endif



    private static bool HasNotAuditedMarker(IProperty property)
        => NotAuditedAnnotation.IsSet(property) || HasNotAuditedAttribute(property);



    private static bool IsNotAuditedType(Type clrType)
        => clrType.GetCustomAttribute<NotAuditedAttribute>(inherit: false) is not null;



    private static bool HasNotAuditedAttribute(IPropertyBase metadata)
        => metadata.PropertyInfo?.GetCustomAttribute<NotAuditedAttribute>(inherit: false) is not null;



    // The column EF Core mapped the property to on its declaring entity's table (so a
    // base-class property under TPT resolves against the base table), honouring [Column] /
    // HasColumnName; a complex type's members are columns of the entity that contains it.
    // Falls back to the CLR property name where there is no table mapping.
    private static string ResolveMappedColumnName(IProperty property)
    {
#if NET8_0_OR_GREATER
        var declaringEntityType = property.DeclaringType.ContainingEntityType;
#else
        var declaringEntityType = property.DeclaringEntityType;
#endif
        var storeObject = StoreObjectIdentifier.Create(declaringEntityType, StoreObjectType.Table);
        if (storeObject is not null)
        {
            var name = property.GetColumnName(storeObject.Value);
            if (!string.IsNullOrEmpty(name))
            {
                return name;
            }
        }

        return property.Name;
    }
}
