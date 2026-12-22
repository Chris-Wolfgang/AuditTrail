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

    private const string ValidatedAnnotationName = "Wolfgang.AuditTrail:AuditNamesValidated";



    private AuditEntityPlan
    (
        bool isAudited,
        string entityTypeName,
        string entityTable,
        IReadOnlyList<AuditedProperty> properties,
        IReadOnlyList<IProperty>? keyProperties,
        IReadOnlyList<string> storeGeneratedMembers
    )
    {
        IsAudited = isAudited;
        EntityTypeName = entityTypeName;
        EntityTable = entityTable;
        Properties = properties;
        KeyProperties = keyProperties;
        StoreGeneratedMembers = storeGeneratedMembers;
    }



    /// <summary>
    /// <c>false</c> for the audit tables themselves and for a type marked <c>[NotAudited]</c>
    /// or <c>.NotAudited()</c>: such a type never produces a header.
    /// </summary>
    public bool IsAudited { get; }



    /// <summary>
    /// The name stored in <see cref="AuditHeader.EntityType"/>: the audit name when one is set
    /// (#738), otherwise the CLR type's full name (EF Core's entity type name for a shared-type
    /// entity).
    /// </summary>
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



    /// <summary>
    /// The key and audited properties whose saved value the database sets, as
    /// <c>Type.Property</c>: a save of this type needs the second pass to read them back
    /// (<see cref="AuditSaveMode"/>). Empty for a type that is not audited.
    /// </summary>
    public IReadOnlyList<string> StoreGeneratedMembers { get; }



    /// <summary><c>true</c> when a save of this type needs the second pass.</summary>
    public bool NeedsTwoPasses => StoreGeneratedMembers.Count > 0;



    /// <summary>The plan for <paramref name="entityType"/>, built on first use.</summary>
    /// <exception cref="InvalidOperationException">
    /// Two audited entity types, or two audited properties of one entity type, have the same
    /// audit name (#738).
    /// </exception>
    public static AuditEntityPlan For(IEntityType entityType)
    {
        EnsureNamesAreUnique(entityType.Model);
        return ForModelChecked(entityType);
    }



    private static AuditEntityPlan ForModelChecked(IEntityType entityType)
    {
        return entityType.GetOrAddRuntimeAnnotationValue
        (
            AnnotationName,
            static type => Build(type!),
            entityType
        );
    }



    // Checked once per model, before any plan is used: two types or two properties writing the
    // same name would merge their histories. Not cached when it fails, so every save fails.
    private static void EnsureNamesAreUnique(IModel model)
    {
        model.GetOrAddRuntimeAnnotationValue
        (
            ValidatedAnnotationName,
            static m =>
            {
                var problems = new List<string>();
                var plans = m!.GetEntityTypes().Select(ForModelChecked).Where(static p => p.IsAudited).ToList();
                foreach (var group in plans.GroupBy(static p => p.EntityTypeName, StringComparer.Ordinal).Where(static g => g.Count() > 1))
                {
                    problems.Add($"{group.Count()} audited entity types are recorded as '{group.Key}'.");
                }

                foreach (var plan in plans)
                {
                    foreach (var group in plan.Properties.GroupBy(static p => p.ColumnName, StringComparer.Ordinal).Where(static g => g.Count() > 1))
                    {
                        problems.Add($"{plan.EntityTypeName} has {group.Count()} audited properties recorded as '{group.Key}'.");
                    }
                }

                if (problems.Count > 0)
                {
                    throw new InvalidOperationException
                    (
                        "AuditTrail audit names must be unique, or the histories of different entity types or properties would merge: "
                        + string.Join(" ", problems)
                        + " Change [AuditName] / HasAuditName(...) so each name is used once."
                    );
                }

                return true;
            },
            model
        );
    }



    private static AuditEntityPlan Build(IEntityType entityType)
    {
        var clrType = entityType.ClrType;
        // A shared-type entity (an implicit many-to-many join, a property bag) has a
        // Dictionary<string, object> CLR type shared by every such entity type, so its CLR
        // name says nothing; EF Core's own name for the type is stable and distinct (#597).
        // #738: an audit name, fluent first, keeps the history's name after a rename.
        var entityTypeName = AuditNameAnnotation.Find(entityType)
            ?? (entityType.HasSharedClrType ? null : clrType.GetCustomAttribute<AuditNameAttribute>(inherit: false)?.Name)
            ?? (entityType.HasSharedClrType ? entityType.Name : clrType.FullName ?? clrType.Name);
        var entityTable = entityType.GetSchemaQualifiedTableName() ?? entityType.GetTableName() ?? clrType.Name;
        var keyProperties = entityType.FindPrimaryKey()?.Properties;

        var isAudited = clrType != typeof(AuditHeader)
            && clrType != typeof(AuditDetail)
            && !NotAuditedAnnotation.IsSet(entityType)
            && !IsNotAuditedType(clrType);

        if (!isAudited)
        {
            return new AuditEntityPlan(isAudited: false, entityTypeName, entityTable, Array.Empty<AuditedProperty>(), keyProperties, Array.Empty<string>());
        }

        var properties = new List<AuditedProperty>();
        foreach (var property in entityType.GetProperties())
        {
            if (!property.IsPrimaryKey() && !HasNotAuditedMarker(property))
            {
                properties.Add(new AuditedProperty(property, AuditNameOf(property) ?? ResolveMappedColumnName(property), HasRedactMarker(property)));
            }
        }

#if NET8_0_OR_GREATER
        foreach (var complex in entityType.GetComplexProperties())
        {
            AddComplexMembers(properties, complex, Array.Empty<IComplexProperty>());
        }
#endif

        // A redacted property's value is never recorded, so it never needs the database's value.
        var storeGenerated = (keyProperties ?? Array.Empty<IProperty>())
            .Concat(properties.Where(static p => !p.IsRedacted).Select(static p => p.Metadata))
            .Where(static p => NeedsStoreValue(p, new HashSet<IProperty>()))
            .Select(p => clrType.Name + "." + p.Name)
            .ToArray();

        return new AuditEntityPlan(isAudited: true, entityTypeName, entityTable, properties, keyProperties, storeGenerated);
    }



    // Errs toward true: a wrong true costs a round trip, a wrong false records a temporary
    // or default value. Only a Guid that EF Core generates in the app is known to be final
    // before the save: one generated on add, on a key that is not a foreign key or through a
    // value generator, with no default or computed SQL. EF Core leaves any other value
    // generated on add, a non-key Guid without a generator included, to the database. The
    // default-value annotation is read directly: GetDefaultValue() reports the CLR default when
    // none is configured. A foreign key takes its value from the principal key it points at,
    // so it needs the database when that does.
    private static bool NeedsStoreValue(IProperty property, HashSet<IProperty> visited)
    {
        if (!visited.Add(property))
        {
            return false;
        }

        if (property.ValueGenerated != ValueGenerated.Never && !IsGeneratedInTheApp(property))
        {
            return true;
        }

        foreach (var foreignKey in property.GetContainingForeignKeys())
        {
            var index = foreignKey.Properties.ToList().IndexOf(property);
            if (NeedsStoreValue(foreignKey.PrincipalKey.Properties[index], visited))
            {
                return true;
            }
        }

        return false;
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
                properties.Add(new AuditedProperty(property, ComplexMemberName(property, path), HasRedactMarker(property), path));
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



#if NET8_0_OR_GREATER
    // #738: a name on any complex property in the path prefixes its members: the path's names
    // (audit name or property name) and the member's are joined by '_'. With no name in the path,
    // the member's own audit name or its mapped column name is used.
    private static string ComplexMemberName(IProperty property, IReadOnlyList<IComplexProperty> path)
    {
        if (!path.Any(static c => AuditNameOf(c) is not null))
        {
            return AuditNameOf(property) ?? ResolveMappedColumnName(property);
        }

        return string.Join
        (
            "_",
            path.Select(static c => AuditNameOf(c) ?? c.Name).Append(AuditNameOf(property) ?? property.Name)
        );
    }
#endif



    // Fluent first, then the attribute (#738).
    private static string? AuditNameOf(IPropertyBase property)
        => AuditNameAnnotation.Find(property)
            ?? property.PropertyInfo?.GetCustomAttribute<AuditNameAttribute>(inherit: false)?.Name;



    private static bool HasRedactMarker(IProperty property)
        => AuditRedactAnnotation.IsSet(property)
            || property.PropertyInfo?.GetCustomAttribute<AuditRedactAttribute>(inherit: false) is not null;



    private static bool IsNotAuditedType(Type clrType)
        => clrType.GetCustomAttribute<NotAuditedAttribute>(inherit: false) is not null;



    private static bool HasNotAuditedAttribute(IPropertyBase metadata)
        => metadata.PropertyInfo?.GetCustomAttribute<NotAuditedAttribute>(inherit: false) is not null;



    private static bool IsGeneratedInTheApp(IProperty property)
    {
        var clrType = Nullable.GetUnderlyingType(property.ClrType) ?? property.ClrType;
        return property.ValueGenerated == ValueGenerated.OnAdd
            && clrType == typeof(Guid)
            && property.GetDefaultValueSql() is null
            && property.GetComputedColumnSql() is null
            && property.FindAnnotation(RelationalAnnotationNames.DefaultValue) is null
            && ((property.IsKey() && !property.IsForeignKey()) || property.GetValueGeneratorFactory() is not null);
    }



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
