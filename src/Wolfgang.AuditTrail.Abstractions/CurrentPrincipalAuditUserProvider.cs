using System;
using System.Threading;

namespace Wolfgang.AuditTrail;

/// <summary>
/// An <see cref="IAuditUserProvider"/> that records the name of the authenticated identity on
/// <see cref="Thread.CurrentPrincipal"/>, for apps that set the principal themselves (WPF and
/// WinForms apps with their own sign-in, WCF services, message handlers, background jobs that
/// run as a user).
/// </summary>
/// <remarks>
/// <para>
/// The principal is read on every save. On .NET Core and later it flows with the async
/// context, so a principal set before an <see langword="await"/> is still seen after it.
/// </para>
/// <para>
/// When there is no authenticated identity with a name, the provider returns the fallback user
/// id if one was given, and otherwise throws, so a save is never recorded under an empty user.
/// That includes an authenticated identity whose name is empty: it is recorded as the fallback.
/// (The ASP.NET Core provider is stricter there: it fails the save for a signed-in user it
/// cannot name.)
/// ASP.NET Core does not set <see cref="Thread.CurrentPrincipal"/>; read the signed-in user
/// from the request there instead.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// services.AddEfCoreAuditing&lt;CurrentPrincipalAuditUserProvider&gt;();
/// </code>
/// </example>
public sealed class CurrentPrincipalAuditUserProvider : IAuditUserProvider
{
    private readonly string? _fallbackUserId;



    /// <summary>
    /// Creates a provider that throws when there is no authenticated identity with a name.
    /// </summary>
    public CurrentPrincipalAuditUserProvider()
        : this(fallbackUserId: null)
    {
    }



    /// <summary>
    /// Creates a provider that records <paramref name="fallbackUserId"/> when there is no
    /// authenticated identity with a name.
    /// </summary>
    /// <param name="fallbackUserId">
    /// The user id to record with no authenticated identity that has a name, such as <c>"system"</c>, or
    /// <see langword="null"/> to throw instead.
    /// </param>
    /// <exception cref="ArgumentException">
    /// <paramref name="fallbackUserId"/> is empty or whitespace.
    /// </exception>
    public CurrentPrincipalAuditUserProvider(string? fallbackUserId)
    {
        if (fallbackUserId is not null && string.IsNullOrWhiteSpace(fallbackUserId))
        {
            throw new ArgumentException
            (
                "The fallback user id must not be empty or whitespace; pass null to throw instead.",
                nameof(fallbackUserId)
            );
        }

        _fallbackUserId = fallbackUserId;
    }



    /// <inheritdoc/>
    /// <exception cref="InvalidOperationException">
    /// There is no authenticated identity with a name and no fallback user id was given.
    /// </exception>
    public AuditUser GetCurrentUser()
    {
        var identity = Thread.CurrentPrincipal?.Identity;
        var name = identity is { IsAuthenticated: true } ? identity.Name : null;

        if (name is not null && !string.IsNullOrWhiteSpace(name))
        {
            return new AuditUser(name);
        }

        if (_fallbackUserId is not null)
        {
            return new AuditUser(_fallbackUserId);
        }

        throw new InvalidOperationException
        (
            "Thread.CurrentPrincipal has no authenticated identity with a name, so there is no user to " +
            "record. Set the principal before saving, or create the provider with a fallback user id."
        );
    }
}
