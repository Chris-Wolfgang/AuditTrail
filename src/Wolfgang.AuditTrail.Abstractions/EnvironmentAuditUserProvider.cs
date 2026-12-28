using System;

namespace Wolfgang.AuditTrail;

/// <summary>
/// An <see cref="IAuditUserProvider"/> that records the operating-system account the process
/// runs as (<see cref="Environment.UserName"/>), for desktop, console and service apps where
/// that account is the user.
/// </summary>
/// <remarks>
/// The name is read on every save, so a process that changes identity (impersonation) is
/// recorded as it is at the time of the save. In a web app every request runs as the same
/// service account, so use a provider that reads the signed-in user instead.
/// </remarks>
/// <example>
/// <code>
/// services.AddEfCoreAuditing&lt;EnvironmentAuditUserProvider&gt;();
/// </code>
/// </example>
public sealed class EnvironmentAuditUserProvider : IAuditUserProvider
{
    private readonly bool _includeDomain;



    /// <summary>
    /// Creates a provider that records the account name alone, such as <c>jsmith</c>.
    /// </summary>
    public EnvironmentAuditUserProvider()
        : this(includeDomain: false)
    {
    }



    /// <summary>
    /// Creates a provider that optionally puts the domain in front of the account name.
    /// </summary>
    /// <param name="includeDomain">
    /// <see langword="true"/> to record <c>DOMAIN\jsmith</c>
    /// (<see cref="Environment.UserDomainName"/>, which is the machine name for a local
    /// account); <see langword="false"/> to record <c>jsmith</c>.
    /// </param>
    public EnvironmentAuditUserProvider(bool includeDomain)
    {
        _includeDomain = includeDomain;
    }



    /// <inheritdoc/>
    public AuditUser GetCurrentUser()
    {
        var name = Environment.UserName;

        return new AuditUser(_includeDomain ? Environment.UserDomainName + "\\" + name : name);
    }
}
