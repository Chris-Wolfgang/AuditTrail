using System.Security.Claims;

namespace Wolfgang.AuditTrail.AspNetCore;

/// <summary>
/// How <see cref="HttpContextAuditUserProvider"/> reads the user from the current request.
/// </summary>
public sealed class HttpContextAuditUserOptions
{
    /// <summary>
    /// Gets or sets the claim that holds <see cref="AuditUser.UserId"/>. Default
    /// <see cref="ClaimTypes.NameIdentifier"/>. When the signed-in user has no such claim, the
    /// identity's name is recorded instead.
    /// </summary>
    /// <remarks>
    /// JWT bearer authentication maps the token's <c>sub</c> claim to
    /// <see cref="ClaimTypes.NameIdentifier"/> by default. With <c>MapInboundClaims = false</c>,
    /// set this to <c>"sub"</c>.
    /// </remarks>
    public string UserIdClaimType { get; set; } = ClaimTypes.NameIdentifier;



    /// <summary>
    /// Gets or sets the claim that holds <see cref="AuditUser.OnBehalfOfUserId"/>, for
    /// impersonation or a service calling for a user. Default <see langword="null"/>: nothing is
    /// recorded there. A user without the claim is recorded without it.
    /// </summary>
    public string? OnBehalfOfClaimType { get; set; }



    /// <summary>
    /// Gets or sets the user id to record when nobody is signed in: an anonymous request, or a
    /// save outside any request, such as in a background service. Default <see langword="null"/>:
    /// the save fails instead.
    /// </summary>
    /// <remarks>
    /// It is not used for a signed-in user whose id cannot be found, which fails the save:
    /// recording that user as anonymous would hide who made the change.
    /// </remarks>
    public string? FallbackUserId { get; set; }
}
