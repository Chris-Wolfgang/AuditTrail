using Microsoft.EntityFrameworkCore.Infrastructure;

namespace Wolfgang.AuditTrail.Internal;

/// <summary>The model annotation <see cref="AuditRedactBuilderExtensions"/> sets.</summary>
internal static class AuditRedactAnnotation
{
    /// <summary>The annotation's name; its value is <see langword="true"/>.</summary>
    public const string Name = "Wolfgang.AuditTrail:AuditRedact";



    /// <summary>Whether <paramref name="annotatable"/> carries the annotation.</summary>
    public static bool IsSet(IReadOnlyAnnotatable annotatable)
        => annotatable.FindAnnotation(Name)?.Value is true;
}
