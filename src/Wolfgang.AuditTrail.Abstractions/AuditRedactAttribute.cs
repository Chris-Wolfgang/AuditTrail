using System;

namespace Wolfgang.AuditTrail;

/// <summary>
/// Records that a property changed, by whom and when, without storing its value.
/// </summary>
/// <remarks>
/// <para>
/// A change to the property still writes its <see cref="Entities.AuditDetail"/> row, linked to
/// the header that holds the user, time and transaction, but the row's
/// <see cref="Entities.AuditDetail.ValueText"/> is <see langword="null"/> and its
/// <see cref="Entities.AuditDetail.ValueType"/> is <see cref="Entities.AuditDetail.RedactedValueType"/>,
/// so a reader can tell a hidden value from a value that was <see langword="null"/>.
/// </para>
/// <para>
/// Whether the property changed is still worked out from its real values: an update that leaves
/// it unchanged writes no row for it. Redaction applies to inserts, updates and deletes recorded
/// with <c>AuditOptions.CaptureDeletedValues</c>. To leave a property out of the trail entirely,
/// use <see cref="NotAuditedAttribute"/> instead; when both are set, the property is not audited.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// public class Customer
/// {
///     public int Id { get; set; }
///
///     [AuditRedact]
///     public string? CardNumber { get; set; }
/// }
/// </code>
/// </example>
[AttributeUsage(AttributeTargets.Property, Inherited = false, AllowMultiple = false)]
public sealed class AuditRedactAttribute : Attribute
{
}
