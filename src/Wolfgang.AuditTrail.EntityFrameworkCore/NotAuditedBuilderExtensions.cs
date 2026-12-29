using System;
using System.Diagnostics.CodeAnalysis;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Wolfgang.AuditTrail.Internal;

namespace Wolfgang.AuditTrail;

/// <summary>
/// Fluent equivalent of <see cref="NotAuditedAttribute"/>: excludes an entity type or one
/// property from audit capture without changing its class.
/// </summary>
/// <remarks>
/// <para>
/// The exclusion is stored as a model annotation, so it is part of the model, including a
/// compiled model (<c>dotnet ef dbcontext optimize</c>). It combines with the attribute: an
/// entity type or property is excluded when either one marks it.
/// </para>
/// <para>
/// Like the attribute, it applies to the entity type it is set on, not to types derived from it.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// public sealed class ShopContext : AuditingDbContext
/// {
///     public ShopContext(DbContextOptions&lt;ShopContext&gt; options, IAuditUserProvider userProvider, AuditOptions auditOptions)
///         : base(options, userProvider, auditOptions)
///     {
///     }
///
///     protected override void OnModelCreating(ModelBuilder modelBuilder)
///     {
///         base.OnModelCreating(modelBuilder);
///         modelBuilder.Entity&lt;Order&gt;().Property(o =&gt; o.CustomerName).NotAudited();
///     }
/// }
/// </code>
/// </example>
public static class NotAuditedBuilderExtensions
{
    /// <summary>Excludes the entity type from audit capture: saving it writes no audit rows.</summary>
    /// <typeparam name="TEntity">The entity type.</typeparam>
    /// <param name="builder">The entity type's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    public static EntityTypeBuilder<TEntity> NotAudited<[DynamicallyAccessedMembers(EntityTypeMembers.Required)] TEntity>
    (
        this EntityTypeBuilder<TEntity> builder
    )
        where TEntity : class
    {
        ArgumentNullException.ThrowIfNull(builder);

        builder.HasAnnotation(NotAuditedAnnotation.Name, value: true);
        return builder;
    }



    /// <summary>Excludes the entity type from audit capture: saving it writes no audit rows.</summary>
    /// <param name="builder">The entity type's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    public static EntityTypeBuilder NotAudited(this EntityTypeBuilder builder)
    {
        ArgumentNullException.ThrowIfNull(builder);

        builder.HasAnnotation(NotAuditedAnnotation.Name, value: true);
        return builder;
    }



    /// <summary>
    /// Excludes the property from audit capture: it gets no detail row, and an update that
    /// changes only excluded properties writes no audit rows.
    /// </summary>
    /// <typeparam name="TProperty">The property's type.</typeparam>
    /// <param name="builder">The property's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    public static PropertyBuilder<TProperty> NotAudited<TProperty>(this PropertyBuilder<TProperty> builder)
    {
        ArgumentNullException.ThrowIfNull(builder);

        builder.HasAnnotation(NotAuditedAnnotation.Name, value: true);
        return builder;
    }



    /// <summary>
    /// Excludes the property from audit capture: it gets no detail row, and an update that
    /// changes only excluded properties writes no audit rows.
    /// </summary>
    /// <param name="builder">The property's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    public static PropertyBuilder NotAudited(this PropertyBuilder builder)
    {
        ArgumentNullException.ThrowIfNull(builder);

        builder.HasAnnotation(NotAuditedAnnotation.Name, value: true);
        return builder;
    }
}
