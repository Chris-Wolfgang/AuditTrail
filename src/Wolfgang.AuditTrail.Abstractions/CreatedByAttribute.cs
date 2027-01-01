using System;

namespace Wolfgang.AuditTrail;

/// <summary>
/// Marks the property that holds who created its entity: AuditTrail sets it to the current
/// user when the entity is inserted.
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
/// A value the application has already set on a new entity is kept, so imports and backfills can
/// supply the real creator. An update never writes the property: a change to it on a modified
/// entity is discarded.
/// </para>
/// <para>
/// The property is stamped even when it or its entity is <see cref="NotAuditedAttribute"/>;
/// that only leaves the value out of the audit trail. Statements that bypass the change tracker
/// (<c>ExecuteUpdate</c>, raw SQL) are not stamped.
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
public sealed class CreatedByAttribute : Attribute
{
}
