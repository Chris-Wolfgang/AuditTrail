using Microsoft.EntityFrameworkCore.Infrastructure;

namespace Wolfgang.AuditTrail.Internal;

/// <summary>The model annotation <see cref="AuditNameBuilderExtensions"/> sets (#738).</summary>
internal static class AuditNameAnnotation
{
    /// <summary>The annotation's name; its value is the audit name.</summary>
    public const string Name = "Wolfgang.AuditTrail:AuditName";



    /// <summary>The audit name set on <paramref name="annotatable"/>, or <see langword="null"/>.</summary>
    public static string? Find(IReadOnlyAnnotatable annotatable)
        => annotatable.FindAnnotation(Name)?.Value as string;
}
