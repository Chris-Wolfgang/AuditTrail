namespace Wolfgang.AuditTrail;

/// <summary>
/// Supplies the <see cref="AuditUser"/> stamped onto each audit header row.
/// </summary>
/// <remarks>
/// <para>
/// The app decides where the user comes from: implement this, or use a prebuilt provider
/// (<see cref="EnvironmentAuditUserProvider"/>, <see cref="CurrentPrincipalAuditUserProvider"/>,
/// <see cref="FixedAuditUserProvider"/>). <see cref="GetCurrentUser"/> is called once per
/// <c>SaveChanges</c> call for the header rows, and the result goes on every header row that
/// call writes. A save that sets <see cref="CreatedByAttribute"/> or
/// <see cref="ModifiedByAttribute"/> properties calls it a second time for those, so return
/// the same user for both calls and keep the lookup cheap.
/// </para>
/// <para>
/// One instance serves every save (the EF Core package registers it as a singleton, so pooled
/// and factory-built contexts work too). Read the user inside <see cref="GetCurrentUser"/>, from
/// something that knows the current request or job, rather than keeping one in a field.
/// </para>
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
