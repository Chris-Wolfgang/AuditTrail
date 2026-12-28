using System;

namespace Wolfgang.AuditTrail;

/// <summary>
/// An <see cref="IAuditUserProvider"/> that always returns the same user, for work that runs
/// under one known identity: scheduled jobs, imports, data fixes, seeding and tests.
/// </summary>
/// <example>
/// <code>
/// services.AddSingleton&lt;IAuditUserProvider&gt;(new FixedAuditUserProvider(new AuditUser("nightly-import")));
/// services.AddEfCoreAuditing&lt;FixedAuditUserProvider&gt;();
/// </code>
/// </example>
public sealed class FixedAuditUserProvider : IAuditUserProvider
{
    /// <summary>
    /// Creates a provider that returns <paramref name="user"/> for every save.
    /// </summary>
    /// <param name="user">The user to record.</param>
    /// <exception cref="ArgumentException">
    /// <paramref name="user"/> has a null, empty or whitespace <see cref="AuditUser.UserId"/>.
    /// </exception>
    public FixedAuditUserProvider(AuditUser user)
    {
        if (string.IsNullOrWhiteSpace(user.UserId))
        {
            throw new ArgumentException("The user must have a non-empty UserId.", nameof(user));
        }

        User = user;
    }



    /// <summary>
    /// Gets the user this provider returns.
    /// </summary>
    public AuditUser User { get; }



    /// <inheritdoc/>
    public AuditUser GetCurrentUser() => User;
}
