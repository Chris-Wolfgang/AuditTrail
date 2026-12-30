using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;

namespace Wolfgang.AuditTrail.Internal;



/// <summary>
/// The created-at and modified-at properties of one entity type (#808), found and checked once
/// per model.
/// </summary>
internal sealed class TimestampPlan
{
    private const string AnnotationName = "Wolfgang.AuditTrail:TimestampPlans";



    private TimestampPlan(IReadOnlyList<IProperty> createdAt, IReadOnlyList<IProperty> modifiedAt)
    {
        CreatedAt = createdAt;
        ModifiedAt = modifiedAt;
    }



    /// <summary>The properties set on insert.</summary>
    public IReadOnlyList<IProperty> CreatedAt { get; }



    /// <summary>The properties set on insert and on update.</summary>
    public IReadOnlyList<IProperty> ModifiedAt { get; }



    /// <summary>
    /// The plans of <paramref name="model"/>'s entity types that have a timestamp property;
    /// empty for a model that has none. Not cached when the check fails, so every save fails.
    /// </summary>
    /// <exception cref="InvalidOperationException">Some marked property cannot be stamped.</exception>
    public static IReadOnlyDictionary<IEntityType, TimestampPlan> ForModel(IModel model)
    {
        return model.GetOrAddRuntimeAnnotationValue
        (
            AnnotationName,
            static m => Build(m!),
            model
        );
    }



    private static IReadOnlyDictionary<IEntityType, TimestampPlan> Build(IModel model)
    {
        var plans = new Dictionary<IEntityType, TimestampPlan>();
        var problems = new List<string>();

        foreach (var entityType in model.GetEntityTypes())
        {
            var created = entityType.GetProperties().Where(IsCreatedAt).ToArray();
            var modified = entityType.GetProperties().Where(IsModifiedAt).ToArray();

            problems.AddRange(created.Select(p => FindProblem(entityType, p, isModifiedAt: false)).OfType<string>());
            problems.AddRange(modified.Select(p => FindProblem(entityType, p, isModifiedAt: true)).OfType<string>());
#if NET8_0_OR_GREATER
            problems.AddRange(entityType.GetComplexProperties().SelectMany(FindComplexProblems));
#endif

            if (created.Length + modified.Length > 0)
            {
                plans.Add(entityType, new TimestampPlan(created, modified));
            }
        }

        if (problems.Count > 0)
        {
            throw new InvalidOperationException
            (
                "AuditTrail cannot set these [CreatedAt] / [ModifiedAt] properties: "
                + string.Join(" ", problems.Distinct(StringComparer.Ordinal).OrderBy(static p => p, StringComparer.Ordinal))
            );
        }

        return plans;
    }



    private static string? FindProblem(IEntityType entityType, IProperty property, bool isModifiedAt)
    {
        var name = entityType.DisplayName() + "." + property.Name;

        if (!TimestampAnnotation.Supports(property.ClrType))
        {
            return $"{name} is a {property.ClrType.Name}, not a DateTimeOffset or a DateTime.";
        }

        if (entityType.IsOwned())
        {
            return $"{name} is on an owned type; mark a property of the owning entity.";
        }

        if (property.IsKey())
        {
            return $"{name} is part of a key.";
        }

        if (isModifiedAt && IsCreatedAt(property))
        {
            return $"{name} is marked as both.";
        }

        // A computed column, or one the application configured never to be written.
        return property.GetBeforeSaveBehavior() != PropertySaveBehavior.Save
            || (isModifiedAt && property.GetAfterSaveBehavior() != PropertySaveBehavior.Save)
                ? $"{name} is configured so that EF Core does not write it."
                : null;
    }



#if NET8_0_OR_GREATER
    private static IEnumerable<string> FindComplexProblems(IComplexProperty complex)
    {
        return complex
            .ComplexType
            .GetProperties()
            .Where(static p => IsCreatedAt(p) || IsModifiedAt(p))
            .Select(p => $"{complex.ComplexType.ClrType.Name}.{p.Name} is on a complex type; mark a property of the entity that contains it.")
            .Concat(complex.ComplexType.GetComplexProperties().SelectMany(FindComplexProblems));
    }
#endif



    private static bool IsCreatedAt(IProperty property)
        => TimestampAnnotation.IsSet(property, TimestampAnnotation.CreatedAt)
            || property.PropertyInfo?.GetCustomAttribute<CreatedAtAttribute>(inherit: false) is not null;



    private static bool IsModifiedAt(IProperty property)
        => TimestampAnnotation.IsSet(property, TimestampAnnotation.ModifiedAt)
            || property.PropertyInfo?.GetCustomAttribute<ModifiedAtAttribute>(inherit: false) is not null;
}
