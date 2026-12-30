using System;
using Microsoft.EntityFrameworkCore.Infrastructure;

namespace Wolfgang.AuditTrail.Internal;

/// <summary>The model annotations <see cref="TimestampBuilderExtensions"/> sets.</summary>
internal static class TimestampAnnotation
{
    /// <summary>The created-at annotation's name; its value is <see langword="true"/>.</summary>
    public const string CreatedAt = "Wolfgang.AuditTrail:CreatedAt";



    /// <summary>The modified-at annotation's name; its value is <see langword="true"/>.</summary>
    public const string ModifiedAt = "Wolfgang.AuditTrail:ModifiedAt";



    /// <summary>Whether <paramref name="annotatable"/> carries the annotation <paramref name="name"/>.</summary>
    public static bool IsSet(IReadOnlyAnnotatable annotatable, string name)
        => annotatable.FindAnnotation(name)?.Value is true;



    /// <summary>Whether a timestamp can be stored in a property of type <paramref name="clrType"/>.</summary>
    public static bool Supports(Type clrType)
    {
        var type = Nullable.GetUnderlyingType(clrType) ?? clrType;
        return type == typeof(DateTimeOffset) || type == typeof(DateTime);
    }
}
