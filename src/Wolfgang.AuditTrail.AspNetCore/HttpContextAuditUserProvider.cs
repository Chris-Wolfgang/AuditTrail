using System;
using System.Linq;
using System.Security.Claims;
using Microsoft.AspNetCore.Http;

namespace Wolfgang.AuditTrail.AspNetCore;

/// <summary>
/// An <see cref="IAuditUserProvider"/> for ASP.NET Core that records the user signed in to the
/// current request.
/// </summary>
/// <remarks>
/// <para>
/// Register it with
/// <see cref="ServiceCollectionExtensions.AddHttpContextAuditUser"/>. The request is read through
/// <see cref="IHttpContextAccessor"/> on every save, so one instance serves every request and
/// works with pooled and factory-built contexts.
/// </para>
/// <para>
/// Only authenticated identities are read, so a claim on an identity that was never
/// authenticated is not recorded. When nobody is signed in, the provider returns
/// <see cref="HttpContextAuditUserOptions.FallbackUserId"/> if it is set, and otherwise throws, so
/// a save is never recorded under an empty user.
/// </para>
/// </remarks>
public sealed class HttpContextAuditUserProvider : IAuditUserProvider
{
    private readonly IHttpContextAccessor _httpContextAccessor;

    private readonly string _userIdClaimType;

    private readonly string? _onBehalfOfClaimType;

    private readonly string? _fallbackUserId;



    /// <summary>
    /// Creates a provider that reads the current request as <paramref name="options"/> says.
    /// </summary>
    /// <param name="httpContextAccessor">Gives the current request.</param>
    /// <param name="options">Which claims to read. Copied, so later changes have no effect.</param>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="httpContextAccessor"/> or <paramref name="options"/> is <see langword="null"/>.
    /// </exception>
    /// <exception cref="ArgumentException">
    /// <see cref="HttpContextAuditUserOptions.UserIdClaimType"/> is null, empty or whitespace, or
    /// another option is empty or whitespace.
    /// </exception>
    public HttpContextAuditUserProvider(IHttpContextAccessor httpContextAccessor, HttpContextAuditUserOptions options)
    {
        ArgumentNullException.ThrowIfNull(httpContextAccessor);
        ArgumentNullException.ThrowIfNull(options);

        if (string.IsNullOrWhiteSpace(options.UserIdClaimType))
        {
            throw new ArgumentException("UserIdClaimType must not be null, empty or whitespace.", nameof(options));
        }

        _httpContextAccessor = httpContextAccessor;
        _userIdClaimType     = options.UserIdClaimType;
        _onBehalfOfClaimType = NullOrText(options.OnBehalfOfClaimType, nameof(options.OnBehalfOfClaimType), nameof(options));
        _fallbackUserId      = NullOrText(options.FallbackUserId, nameof(options.FallbackUserId), nameof(options));
    }



    /// <inheritdoc/>
    /// <exception cref="InvalidOperationException">
    /// Nobody is signed in and there is no fallback user id, or the signed-in user has neither the
    /// user id claim nor a name.
    /// </exception>
    public AuditUser GetCurrentUser()
    {
        var context    = _httpContextAccessor.HttpContext;
        var identities = context?.User.Identities.Where(identity => identity.IsAuthenticated).ToArray()
                         ?? Array.Empty<ClaimsIdentity>();

        if (identities.Length == 0)
        {
            if (_fallbackUserId is not null)
            {
                return new AuditUser(_fallbackUserId);
            }

            throw new InvalidOperationException
            (
                (context is null ? "There is no current HTTP request" : "The current HTTP request has no signed-in user") +
                $", so there is no user to record. Set {nameof(HttpContextAuditUserOptions)}." +
                $"{nameof(HttpContextAuditUserOptions.FallbackUserId)} to record these saves under a fixed user id."
            );
        }

        var userId = FindClaim(identities, _userIdClaimType)
                     ?? identities.Select(identity => identity.Name).FirstOrDefault(name => !string.IsNullOrWhiteSpace(name));
        if (userId is null)
        {
            throw new InvalidOperationException
            (
                $"The signed-in user has no '{_userIdClaimType}' claim and no name, so there is no user id to record. " +
                $"Set {nameof(HttpContextAuditUserOptions)}.{nameof(HttpContextAuditUserOptions.UserIdClaimType)} to a claim the user has."
            );
        }

        return new AuditUser
        (
            userId,
            _onBehalfOfClaimType is null ? null : FindClaim(identities, _onBehalfOfClaimType)
        );
    }



    private static string? FindClaim(ClaimsIdentity[] identities, string claimType)
    {
        return identities
            .SelectMany(identity => identity.FindAll(claimType))
            .Select(claim => claim.Value)
            .FirstOrDefault(value => !string.IsNullOrWhiteSpace(value));
    }



    private static string? NullOrText(string? value, string optionName, string parameterName)
    {
        if (value is not null && string.IsNullOrWhiteSpace(value))
        {
            throw new ArgumentException($"{optionName} must not be empty or whitespace; leave it null to turn it off.", parameterName);
        }

        return value;
    }
}
