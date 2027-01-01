using System;

namespace Wolfgang.AuditTrail;

/// <summary>
/// Marks the property that holds who last saved its entity: AuditTrail sets it to the current
/// user when the entity is inserted and whenever an update changes it.
/// </summary>
/// <remarks>
/// <para>
/// The property must be a mapped <see cref="string"/> on the entity itself. Any other mapped
/// property fails the context's first save. A property EF Core does not map
/// (<c>[NotMapped]</c>, or ignored in the model) is not checked and is never set. The value is <see cref="AuditUser.UserId"/>, as the registered
/// <see cref="IAuditUserProvider"/> returns it, so it matches the audit trail's own user column.
/// A save that has a property to stamp fails when the provider returns no user.
/// </para>
/// <para>
/// Every entity stamped in one save gets the same user, and any value the application set is
/// replaced. An entity with no changed column is not stamped. A change to a column that is
/// <see cref="NotAuditedAttribute"/> does count, because the row changes.
/// </para>
/// <para>
/// A change to an owned entity alone does not stamp its owner. Statements that bypass the change
/// tracker (<c>ExecuteUpdate</c>, raw SQL) are not stamped either.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// public class Article
/// {
///     public int Id { get; set; }
///
///     [CreatedBy]
///     public string CreatedBy { get; set; } = string.Empty;
///
///     [ModifiedBy]
///     public string ModifiedBy { get; set; } = string.Empty;
/// }
/// </code>
/// </example>
[AttributeUsage(AttributeTargets.Property, Inherited = false, AllowMultiple = false)]
public sealed class ModifiedByAttribute : Attribute
{
}
