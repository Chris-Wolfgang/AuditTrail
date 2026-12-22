using System;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Wolfgang.AuditTrail.Internal;

namespace Wolfgang.AuditTrail;

/// <summary>
/// Fluent equivalent of <see cref="AuditRedactAttribute"/>: records that a property changed,
/// by whom and when, without storing its value.
/// </summary>
/// <remarks>
/// <para>
/// The setting is stored as a model annotation, so it is part of the model, including a compiled
/// model (<c>dotnet ef dbcontext optimize</c>). It combines with the attribute: a property is
/// redacted when either one marks it.
/// </para>
/// <para>
/// A redacted change writes its detail row with a <see langword="null"/> value and the value type
/// <see cref="Entities.AuditDetail.RedactedValueType"/>. A property that is also marked not
/// audited (<see cref="NotAuditedAttribute"/> or <c>.NotAudited()</c>) gets no row at all.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// public sealed class Customer
/// {
///     public int Id { get; set; }
///
///     public string? CardNumber { get; set; }
/// }
///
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
///         modelBuilder.Entity&lt;Customer&gt;().Property(c =&gt; c.CardNumber).AuditRedact();
///     }
/// }
/// </code>
/// </example>
public static class AuditRedactBuilderExtensions
{
    /// <summary>
    /// Records changes to the property without their values: each change writes a detail row
    /// whose value is hidden.
    /// </summary>
    /// <typeparam name="TProperty">The property's type.</typeparam>
    /// <param name="builder">The property's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    public static PropertyBuilder<TProperty> AuditRedact<TProperty>(this PropertyBuilder<TProperty> builder)
    {
        ArgumentNullException.ThrowIfNull(builder);

        builder.HasAnnotation(AuditRedactAnnotation.Name, value: true);
        return builder;
    }



    /// <summary>
    /// Records changes to the property without their values: each change writes a detail row
    /// whose value is hidden.
    /// </summary>
    /// <param name="builder">The property's builder.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> is <see langword="null"/>.</exception>
    public static PropertyBuilder AuditRedact(this PropertyBuilder builder)
    {
        ArgumentNullException.ThrowIfNull(builder);

        builder.HasAnnotation(AuditRedactAnnotation.Name, value: true);
        return builder;
    }
}
