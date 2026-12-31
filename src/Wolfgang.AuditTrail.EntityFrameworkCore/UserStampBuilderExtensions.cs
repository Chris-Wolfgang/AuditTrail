using System;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Wolfgang.AuditTrail.Internal;

namespace Wolfgang.AuditTrail;

/// <summary>
/// Fluent equivalents of <see cref="CreatedByAttribute"/> and <see cref="ModifiedByAttribute"/>:
/// the property is set to the current user when its entity is saved.
/// </summary>
/// <remarks>
/// The setting is stored as a model annotation, so it is part of the model, including a compiled
/// model (<c>dotnet ef dbcontext optimize</c>), and it works on shadow properties. It combines
/// with the attributes: a property is stamped when either one marks it.
/// </remarks>
/// <example>
/// <code>
/// public sealed class Article
/// {
///     public int Id { get; set; }
///
///     public string CreatedBy { get; set; } = string.Empty;
///
///     public string ModifiedBy { get; set; } = string.Empty;
/// }
///
/// public sealed class BlogContext : AuditingDbContext
/// {
///     public BlogContext(DbContextOptions&lt;BlogContext&gt; options, IAuditUserProvider userProvider, AuditOptions auditOptions)
///         : base(options, userProvider, auditOptions)
///     {
///     }
///
///     protected override void OnModelCreating(ModelBuilder modelBuilder)
///     {
///         base.OnModelCreating(modelBuilder);
///         modelBuilder.Entity&lt;Article&gt;().Property(a =&gt; a.CreatedBy).IsCreatedBy();
///         modelBuilder.Entity&lt;Article&gt;().Property(a =&gt; a.ModifiedBy).IsModifiedBy();
///     }
/// }
/// </code>
/// </example>
public static class UserStampBuilderExtensions
{
    /// <summary>Sets the property to the current user on insert, unless it already has a value.</summary>
    /// <typeparam name="TProperty">The property's type.</typeparam>
    /// <param name="builder">The property's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentException">The property is not a string.</exception>
    public static PropertyBuilder<TProperty> IsCreatedBy<TProperty>(this PropertyBuilder<TProperty> builder)
    {
        Mark(builder, StampAnnotation.CreatedBy);
        return builder;
    }



    /// <summary>Sets the property to the current user on insert, unless it already has a value.</summary>
    /// <param name="builder">The property's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentException">The property is not a string.</exception>
    public static PropertyBuilder IsCreatedBy(this PropertyBuilder builder)
    {
        Mark(builder, StampAnnotation.CreatedBy);
        return builder;
    }



    /// <summary>Sets the property to the current user on insert and on every update.</summary>
    /// <typeparam name="TProperty">The property's type.</typeparam>
    /// <param name="builder">The property's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentException">The property is not a string.</exception>
    public static PropertyBuilder<TProperty> IsModifiedBy<TProperty>(this PropertyBuilder<TProperty> builder)
    {
        Mark(builder, StampAnnotation.ModifiedBy);
        return builder;
    }



    /// <summary>Sets the property to the current user on insert and on every update.</summary>
    /// <param name="builder">The property's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentException">The property is not a string.</exception>
    public static PropertyBuilder IsModifiedBy(this PropertyBuilder builder)
    {
        Mark(builder, StampAnnotation.ModifiedBy);
        return builder;
    }



    private static void Mark(PropertyBuilder builder, string annotation)
    {
        ArgumentNullException.ThrowIfNull(builder);

        if (!StampAnnotation.SupportsUser(builder.Metadata.ClrType))
        {
            throw new ArgumentException
            (
                $"{builder.Metadata.Name} is a {builder.Metadata.ClrType.Name}; a created-by or modified-by " +
                "property must be a string.",
                nameof(builder)
            );
        }

        builder.HasAnnotation(annotation, value: true);
    }
}
