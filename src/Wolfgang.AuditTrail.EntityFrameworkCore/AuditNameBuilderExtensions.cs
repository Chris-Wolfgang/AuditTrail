using System;
using System.Diagnostics.CodeAnalysis;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Wolfgang.AuditTrail.Internal;

namespace Wolfgang.AuditTrail;

/// <summary>
/// Fluent equivalent of <see cref="AuditNameAttribute"/>: sets the name written to the audit rows
/// for an entity type or a property, so its history keeps one name after a rename.
/// </summary>
/// <remarks>
/// <para>
/// The name is stored as a model annotation, so it is part of the model, including a compiled
/// model (<c>dotnet ef dbcontext optimize</c>). When both this and the attribute are set, this one
/// wins. An entity type's name replaces <see cref="Entities.AuditHeader.EntityType"/>; a property's
/// name replaces <see cref="Entities.AuditDetail.ColumnName"/>. The table and column mapping does
/// not change.
/// </para>
/// <para>
/// The first audited save fails when two audited entity types, or two audited properties of one
/// entity type, end up with the same name.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// public sealed class Client
/// {
///     public int Id { get; set; }
///
///     public string? PhoneNumber { get; set; }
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
///         modelBuilder.Entity&lt;Client&gt;().HasAuditName("Shop.Customer");
///         modelBuilder.Entity&lt;Client&gt;().Property(c =&gt; c.PhoneNumber).HasAuditName("Phone");
///     }
/// }
/// </code>
/// </example>
public static class AuditNameBuilderExtensions
{
    /// <summary>Sets the name written to <see cref="Entities.AuditHeader.EntityType"/> for the entity type.</summary>
    /// <typeparam name="TEntity">The entity type.</typeparam>
    /// <param name="builder">The entity type's builder.</param>
    /// <param name="name">The audit name: not empty or white space, at most <see cref="AuditNameAttribute.MaxLength"/> characters.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> or <paramref name="name"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentException"><paramref name="name"/> is empty, white space or too long.</exception>
    public static EntityTypeBuilder<TEntity> HasAuditName<[DynamicallyAccessedMembers(EntityTypeMembers.Required)] TEntity>
    (
        this EntityTypeBuilder<TEntity> builder,
        string name
    )
        where TEntity : class
    {
        ArgumentNullException.ThrowIfNull(builder);

        builder.HasAnnotation(AuditNameAnnotation.Name, Checked(name));
        return builder;
    }



    /// <summary>Sets the name written to <see cref="Entities.AuditHeader.EntityType"/> for the entity type.</summary>
    /// <param name="builder">The entity type's builder.</param>
    /// <param name="name">The audit name: not empty or white space, at most <see cref="AuditNameAttribute.MaxLength"/> characters.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> or <paramref name="name"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentException"><paramref name="name"/> is empty, white space or too long.</exception>
    public static EntityTypeBuilder HasAuditName(this EntityTypeBuilder builder, string name)
    {
        ArgumentNullException.ThrowIfNull(builder);

        builder.HasAnnotation(AuditNameAnnotation.Name, Checked(name));
        return builder;
    }



    /// <summary>Sets the name written to <see cref="Entities.AuditDetail.ColumnName"/> for the property.</summary>
    /// <typeparam name="TProperty">The property's type.</typeparam>
    /// <param name="builder">The property's builder.</param>
    /// <param name="name">The audit name: not empty or white space, at most <see cref="AuditNameAttribute.MaxLength"/> characters.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> or <paramref name="name"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentException"><paramref name="name"/> is empty, white space or too long.</exception>
    public static PropertyBuilder<TProperty> HasAuditName<TProperty>(this PropertyBuilder<TProperty> builder, string name)
    {
        ArgumentNullException.ThrowIfNull(builder);

        builder.HasAnnotation(AuditNameAnnotation.Name, Checked(name));
        return builder;
    }



    /// <summary>Sets the name written to <see cref="Entities.AuditDetail.ColumnName"/> for the property.</summary>
    /// <param name="builder">The property's builder.</param>
    /// <param name="name">The audit name: not empty or white space, at most <see cref="AuditNameAttribute.MaxLength"/> characters.</param>
    /// <returns><paramref name="builder"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="builder"/> or <paramref name="name"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentException"><paramref name="name"/> is empty, white space or too long.</exception>
    public static PropertyBuilder HasAuditName(this PropertyBuilder builder, string name)
    {
        ArgumentNullException.ThrowIfNull(builder);

        builder.HasAnnotation(AuditNameAnnotation.Name, Checked(name));
        return builder;
    }



    // The attribute's constructor holds the one copy of the rules.
    private static string Checked(string name) => new AuditNameAttribute(name).Name;
}
