using System;

namespace Wolfgang.AuditTrail;

/// <summary>
/// Sets the name written to the audit rows for an entity type or a property, so its history
/// keeps one name after the class or property is renamed.
/// </summary>
/// <remarks>
/// <para>
/// On an entity class the name replaces <see cref="Entities.AuditHeader.EntityType"/> (by default
/// the class's full name); <see cref="Entities.AuditHeader.EntityTable"/> stays the mapped table.
/// On a property it replaces <see cref="Entities.AuditDetail.ColumnName"/> (by default the mapped
/// column name). Only the audit rows change; the table and column mapping does not.
/// </para>
/// <para>
/// On a complex property (EF Core 8+), the name prefixes its members: each member is then recorded
/// as the complex property's name and the member's name joined by <c>_</c>, using an audit name
/// wherever one is set.
/// </para>
/// <para>
/// The fluent <c>HasAuditName(...)</c> does the same from <c>OnModelCreating</c> and wins when both
/// are set. The first audited save fails when two audited entity types, or two audited properties of
/// one entity type, end up with the same name.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// [AuditName("Shop.Customer")]
/// public class Client
/// {
///     public int Id { get; set; }
///
///     [AuditName("Phone")]
///     public string? PhoneNumber { get; set; }
/// }
/// </code>
/// </example>
[AttributeUsage(AttributeTargets.Class | AttributeTargets.Property, Inherited = false, AllowMultiple = false)]
public sealed class AuditNameAttribute : Attribute
{
    /// <summary>The longest name the audit columns hold.</summary>
    public const int MaxLength = 256;



    /// <summary>Sets the audit name.</summary>
    /// <param name="name">The name to write to the audit rows: not empty or white space, at most <see cref="MaxLength"/> characters.</param>
    /// <exception cref="ArgumentNullException"><paramref name="name"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentException"><paramref name="name"/> is empty, white space or longer than <see cref="MaxLength"/>.</exception>
    public AuditNameAttribute(string name)
    {
        Name = Validate(name, nameof(name));
    }



    /// <summary>The name written to the audit rows.</summary>
    public string Name { get; }



    private static string Validate(string name, string parameterName)
    {
        if (name is null)
        {
            throw new ArgumentNullException(parameterName);
        }

        if (string.IsNullOrWhiteSpace(name))
        {
            throw new ArgumentException("An audit name cannot be empty or white space.", parameterName);
        }

        if (name.Length > MaxLength)
        {
            throw new ArgumentException($"An audit name can be at most {MaxLength} characters; this one has {name.Length}.", parameterName);
        }

        return name;
    }
}
