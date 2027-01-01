using System;

namespace Wolfgang.AuditTrail;

/// <summary>
/// Marks the property that holds when its entity was created: AuditTrail sets it to the current
/// UTC time when the entity is inserted.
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
/// A value the application has already set on a new entity is kept, so imports and backfills can
/// supply the real creation time. An update never writes the property: a change to it on a
/// modified entity is discarded.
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
///     [CreatedAt]
///     public DateTimeOffset CreatedAtUtc { get; set; }
///
///     [ModifiedAt]
///     public DateTimeOffset ModifiedAtUtc { get; set; }
/// }
/// </code>
/// </example>
[AttributeUsage(AttributeTargets.Property, Inherited = false, AllowMultiple = false)]
public sealed class CreatedAtAttribute : Attribute
{
}
