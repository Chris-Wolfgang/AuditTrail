using Microsoft.EntityFrameworkCore.Infrastructure;

namespace Wolfgang.AuditTrail.Internal;

/// <summary>The model annotation <see cref="NotAuditedBuilderExtensions"/> sets.</summary>
internal static class NotAuditedAnnotation
{
    /// <summary>The annotation's name; its value is <see langword="true"/>.</summary>
    public const string Name = "Wolfgang.AuditTrail:NotAudited";



    /// <summary>Whether <paramref name="annotatable"/> carries the annotation.</summary>
    public static bool IsSet(IReadOnlyAnnotatable annotatable)
        => annotatable.FindAnnotation(Name)?.Value is true;
}
