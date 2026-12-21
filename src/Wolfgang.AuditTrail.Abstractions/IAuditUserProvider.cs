namespace Wolfgang.AuditTrail;

/// <summary>
/// Supplies the <see cref="AuditUser"/> stamped onto each audit header row.
/// </summary>
/// <remarks>
/// Consumers implement this and register it with their DI container. The interceptor
/// resolves it once per <c>SaveChanges</c> call and writes the result to every header
/// row produced by that call.
/// </remarks>
/// <example>
/// <code>
/// public sealed class StaticAuditUserProvider : IAuditUserProvider
/// {
///     public AuditUser GetCurrentUser() =&gt; new("system");
/// }
/// </code>
/// </example>
public interface IAuditUserProvider
{
    /// <summary>
    /// Returns the user identity to associate with the currently-in-flight save.
    /// </summary>
    /// <returns>
    /// The current user. <see cref="AuditUser.UserId"/> must not be null, empty or
    /// whitespace: an audited save that gets such a user fails with an
    /// <see cref="System.InvalidOperationException"/> naming this provider, and nothing
    /// from that save is committed.
    /// </returns>
    AuditUser GetCurrentUser();
}
