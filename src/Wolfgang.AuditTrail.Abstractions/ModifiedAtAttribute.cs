using System;

namespace Wolfgang.AuditTrail;

/// <summary>
/// Marks the property that holds when its entity was last saved: AuditTrail sets it to the
/// current UTC time when the entity is inserted and whenever an update changes it.
/// </summary>
/// <remarks>
/// <para>
/// The property must be a mapped <see cref="DateTimeOffset"/> (set with offset zero) or
/// <see cref="DateTime"/> (set with <see cref="DateTimeKind.Utc"/>), or the nullable form of
/// either, on the entity itself. Any other mapped property fails the context's first save.
/// A property EF Core does not map (<c>[NotMapped]</c>, or ignored in the model) is not
/// checked and is never set.
/// </para>
/// <para>
/// Every entity stamped in one save gets the same value, and any value the application set is
/// replaced. An entity with no changed column is not stamped. A change to a column that is
/// <see cref="NotAuditedAttribute"/> does count, because the row changes: the audit trail then
/// records the new time alone, unless this property is <see cref="NotAuditedAttribute"/> too.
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
///     [CreatedAt]
///     public DateTimeOffset CreatedAtUtc { get; set; }
///
///     [ModifiedAt]
///     public DateTimeOffset ModifiedAtUtc { get; set; }
/// }
/// </code>
/// </example>
[AttributeUsage(AttributeTargets.Property, Inherited = false, AllowMultiple = false)]
public sealed class ModifiedAtAttribute : Attribute
{
}
