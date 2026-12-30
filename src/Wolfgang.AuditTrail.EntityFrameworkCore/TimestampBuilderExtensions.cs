using System;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Wolfgang.AuditTrail.Internal;

namespace Wolfgang.AuditTrail;

/// <summary>
/// Fluent equivalents of <see cref="CreatedAtAttribute"/> and <see cref="ModifiedAtAttribute"/>:
/// the property is set to the current UTC time when its entity is saved.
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
///     public DateTimeOffset CreatedAtUtc { get; set; }
///
///     public DateTimeOffset ModifiedAtUtc { get; set; }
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
///         modelBuilder.Entity&lt;Article&gt;().Property(a =&gt; a.CreatedAtUtc).IsCreatedAt();
///         modelBuilder.Entity&lt;Article&gt;().Property(a =&gt; a.ModifiedAtUtc).IsModifiedAt();
///     }
/// }
/// </code>
/// </example>
public static class TimestampBuilderExtensions
{
    /// <summary>Sets the property to the current UTC time on insert, unless it already has a value.</summary>
    /// <typeparam name="TProperty">The property's type.</typeparam>
    /// <param name="builder">The property's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentException">The property is not a date and time.</exception>
    public static PropertyBuilder<TProperty> IsCreatedAt<TProperty>(this PropertyBuilder<TProperty> builder)
    {
        Mark(builder, TimestampAnnotation.CreatedAt);
        return builder;
    }



    /// <summary>Sets the property to the current UTC time on insert, unless it already has a value.</summary>
    /// <param name="builder">The property's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentException">The property is not a date and time.</exception>
    public static PropertyBuilder IsCreatedAt(this PropertyBuilder builder)
    {
        Mark(builder, TimestampAnnotation.CreatedAt);
        return builder;
    }



    /// <summary>Sets the property to the current UTC time on insert and on every update.</summary>
    /// <typeparam name="TProperty">The property's type.</typeparam>
    /// <param name="builder">The property's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentException">The property is not a date and time.</exception>
    public static PropertyBuilder<TProperty> IsModifiedAt<TProperty>(this PropertyBuilder<TProperty> builder)
    {
        Mark(builder, TimestampAnnotation.ModifiedAt);
        return builder;
    }



    /// <summary>Sets the property to the current UTC time on insert and on every update.</summary>
    /// <param name="builder">The property's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentException">The property is not a date and time.</exception>
    public static PropertyBuilder IsModifiedAt(this PropertyBuilder builder)
    {
        Mark(builder, TimestampAnnotation.ModifiedAt);
        return builder;
    }



    private static void Mark(PropertyBuilder builder, string annotation)
    {
        ArgumentNullException.ThrowIfNull(builder);

        if (!TimestampAnnotation.Supports(builder.Metadata.ClrType))
        {
            throw new ArgumentException
            (
                $"{builder.Metadata.Name} is a {builder.Metadata.ClrType.Name}; a created-at or modified-at " +
                "property must be a DateTimeOffset or a DateTime.",
                nameof(builder)
            );
        }

        builder.HasAnnotation(annotation, value: true);
    }
}
