using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;

namespace Wolfgang.AuditTrail.Internal;



/// <summary>
/// The created-at and modified-at properties (#808) and the created-by and modified-by
/// properties (#814) of one entity type, found and checked once per model.
/// </summary>
internal sealed class StampPlan
{
    private const string AnnotationName = "Wolfgang.AuditTrail:StampPlans";



    private StampPlan
    (
        IReadOnlyList<IProperty> createdAt,
        IReadOnlyList<IProperty> modifiedAt,
        IReadOnlyList<IProperty> createdBy,
        IReadOnlyList<IProperty> modifiedBy
    )
    {
        CreatedAt = createdAt;
        ModifiedAt = modifiedAt;
        CreatedBy = createdBy;
        ModifiedBy = modifiedBy;
    }



    /// <summary>The properties set to the save's time on insert.</summary>
    public IReadOnlyList<IProperty> CreatedAt { get; }



    /// <summary>The properties set to the save's time on insert and on update.</summary>
    public IReadOnlyList<IProperty> ModifiedAt { get; }



    /// <summary>The properties set to the current user on insert.</summary>
    public IReadOnlyList<IProperty> CreatedBy { get; }



    /// <summary>The properties set to the current user on insert and on update.</summary>
    public IReadOnlyList<IProperty> ModifiedBy { get; }



    /// <summary>
    /// The plans of <paramref name="model"/>'s entity types that have a stamped property;
    /// empty for a model that has none. Not cached when the check fails, so every save fails.
    /// </summary>
    /// <exception cref="InvalidOperationException">Some marked property cannot be stamped.</exception>
    public static IReadOnlyDictionary<IEntityType, StampPlan> ForModel(IModel model)
    {
        return model.GetOrAddRuntimeAnnotationValue
        (
            AnnotationName,
            static m => Build(m!),
            model
        );
    }



    private static IReadOnlyDictionary<IEntityType, StampPlan> Build(IModel model)
    {
        var plans = new Dictionary<IEntityType, StampPlan>();
        var timeProblems = new List<string>();
        var userProblems = new List<string>();

        foreach (var entityType in model.GetEntityTypes())
        {
            var createdAt = entityType.GetProperties().Where(IsCreatedAt).ToArray();
            var modifiedAt = entityType.GetProperties().Where(IsModifiedAt).ToArray();
            var createdBy = entityType.GetProperties().Where(IsCreatedBy).ToArray();
            var modifiedBy = entityType.GetProperties().Where(IsModifiedBy).ToArray();

            timeProblems.AddRange(createdAt.Select(p => FindProblem(entityType, p, Time)).OfType<string>());
            timeProblems.AddRange(modifiedAt.Select(p => FindProblem(entityType, p, Time)).OfType<string>());
            userProblems.AddRange(createdBy.Select(p => FindProblem(entityType, p, User)).OfType<string>());
            userProblems.AddRange(modifiedBy.Select(p => FindProblem(entityType, p, User)).OfType<string>());
#if NET8_0_OR_GREATER
            foreach (var complex in entityType.GetComplexProperties())
            {
                timeProblems.AddRange(FindComplexProblems(complex, Time));
                userProblems.AddRange(FindComplexProblems(complex, User));
            }
#endif

            if (createdAt.Length + modifiedAt.Length + createdBy.Length + modifiedBy.Length > 0)
            {
                plans.Add(entityType, new StampPlan(createdAt, modifiedAt, createdBy, modifiedBy));
            }
        }

        if (timeProblems.Count + userProblems.Count > 0)
        {
            throw new InvalidOperationException
            (
                string.Join
                (
                    " ",
                    new[] { Describe(Time, timeProblems), Describe(User, userProblems) }.OfType<string>()
                )
            );
        }

        return plans;
    }



    private static string? Describe(Family family, List<string> problems)
    {
        return problems.Count == 0
            ? null
            : $"AuditTrail cannot set these {family.Attributes} properties: "
                + string.Join(" ", problems.Distinct(StringComparer.Ordinal).OrderBy(static p => p, StringComparer.Ordinal));
    }



    private static string? FindProblem(IEntityType entityType, IProperty property, Family family)
    {
        var isModified = family.IsModified(property);
        var name = entityType.DisplayName() + "." + property.Name;
        if (!family.Supports(property.ClrType))
        {
            return $"{name} is a {property.ClrType.Name}, not {family.SupportedTypes}.";
        }

        if (entityType.IsOwned())
        {
            return $"{name} is on an owned type; mark a property of the owning entity.";
        }

        if (property.IsKey())
        {
            return $"{name} is part of a key.";
        }

        if (isModified && family.IsCreated(property))
        {
            return $"{name} is marked as both.";
        }

        // A computed column, or one the application configured never to be written.
        return property.GetBeforeSaveBehavior() != PropertySaveBehavior.Save
            || (isModified && property.GetAfterSaveBehavior() != PropertySaveBehavior.Save)
                ? $"{name} is configured so that EF Core does not write it."
                : null;
    }



#if NET8_0_OR_GREATER
    private static IEnumerable<string> FindComplexProblems(IComplexProperty complex, Family family)
    {
        return complex
            .ComplexType
            .GetProperties()
            .Where(p => family.IsCreated(p) || family.IsModified(p))
            .Select(p => $"{complex.ComplexType.ClrType.Name}.{p.Name} is on a complex type; mark a property of the entity that contains it.")
            .Concat(complex.ComplexType.GetComplexProperties().SelectMany(c => FindComplexProblems(c, family)));
    }
#endif



    private static bool IsCreatedAt(IProperty property)
        => StampAnnotation.IsSet(property, StampAnnotation.CreatedAt)
            || property.PropertyInfo?.GetCustomAttribute<CreatedAtAttribute>(inherit: false) is not null;



    private static bool IsModifiedAt(IProperty property)
        => StampAnnotation.IsSet(property, StampAnnotation.ModifiedAt)
            || property.PropertyInfo?.GetCustomAttribute<ModifiedAtAttribute>(inherit: false) is not null;



    private static bool IsCreatedBy(IProperty property)
        => StampAnnotation.IsSet(property, StampAnnotation.CreatedBy)
            || property.PropertyInfo?.GetCustomAttribute<CreatedByAttribute>(inherit: false) is not null;



    private static bool IsModifiedBy(IProperty property)
        => StampAnnotation.IsSet(property, StampAnnotation.ModifiedBy)
            || property.PropertyInfo?.GetCustomAttribute<ModifiedByAttribute>(inherit: false) is not null;



    private static readonly Family Time = new
    (
        "[CreatedAt] / [ModifiedAt]",
        "a DateTimeOffset or a DateTime",
        StampAnnotation.Supports,
        IsCreatedAt,
        IsModifiedAt
    );



    private static readonly Family User = new
    (
        "[CreatedBy] / [ModifiedBy]",
        "a string",
        StampAnnotation.SupportsUser,
        IsCreatedBy,
        IsModifiedBy
    );



    // What differs between the time properties and the user properties when they are checked.
    private sealed record Family
    (
        string Attributes,
        string SupportedTypes,
        Func<Type, bool> Supports,
        Func<IProperty, bool> IsCreated,
        Func<IProperty, bool> IsModified
    );
}
