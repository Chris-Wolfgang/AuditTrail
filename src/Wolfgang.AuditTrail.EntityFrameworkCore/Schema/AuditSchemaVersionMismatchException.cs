#if NET8_0_OR_GREATER
using System;
using System.Globalization;

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// The audit schema installed in the database is not the version this build of the
/// library writes. Install or upgrade it with the <c>audittrail migrate</c> command.
/// </summary>
/// <remarks>
/// Thrown by <see cref="DbContextAuditSchemaExtensions.VerifyAuditSchemaAsync(AuditingDbContext, System.Threading.CancellationToken)"/>,
/// and by the first audited save on a connection whose <c>__AuditSchemaVersion</c> table
/// records a different version. The library never changes the schema itself while the
/// application runs; schema changes are a deployment step.
/// </remarks>
public sealed class AuditSchemaVersionMismatchException : InvalidOperationException
{
    /// <summary>
    /// Initializes a new <see cref="AuditSchemaVersionMismatchException"/> with a message
    /// naming both versions and the <c>audittrail migrate</c> command.
    /// </summary>
    /// <param name="installedVersion">
    /// The version the database records; <c>0</c> when no audit schema version is recorded.
    /// </param>
    /// <param name="expectedVersion">The version this build of the library writes.</param>
    public AuditSchemaVersionMismatchException(int installedVersion, int expectedVersion)
        : base(BuildMessage(installedVersion, expectedVersion))
    {
        InstalledVersion = installedVersion;
        ExpectedVersion = expectedVersion;
    }



    /// <summary>Initializes a new <see cref="AuditSchemaVersionMismatchException"/>.</summary>
    public AuditSchemaVersionMismatchException()
    {
    }



    /// <summary>Initializes a new <see cref="AuditSchemaVersionMismatchException"/> with a message.</summary>
    /// <param name="message">The error message.</param>
    public AuditSchemaVersionMismatchException(string message)
        : base(message)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="AuditSchemaVersionMismatchException"/> with a message
    /// and the exception that caused it.
    /// </summary>
    /// <param name="message">The error message.</param>
    /// <param name="innerException">The exception that caused this one.</param>
    public AuditSchemaVersionMismatchException(string message, Exception innerException)
        : base(message, innerException)
    {
    }



    /// <summary>
    /// The audit schema version recorded in the database; <c>0</c> when none is recorded.
    /// </summary>
    public int InstalledVersion { get; }



    /// <summary>The audit schema version this build of the library writes.</summary>
    public int ExpectedVersion { get; }



    private static string BuildMessage(int installedVersion, int expectedVersion)
    {
        var installed = installedVersion == 0
            ? "no audit schema version is recorded in this database (version 0)"
            : string.Create(CultureInfo.InvariantCulture, $"the audit schema in this database is at version {installedVersion}");

        var remedy = installedVersion > expectedVersion
            ? "The database was migrated by a newer build of Wolfgang.AuditTrail, and 'audittrail migrate' does not downgrade; run a build that knows that version."
            : "Run 'audittrail migrate' against this database to install or upgrade the audit tables (add --dry-run to print the SQL instead).";

        return string.Create
        (
            CultureInfo.InvariantCulture,
            $"The audit schema does not match: {installed}, but this build of Wolfgang.AuditTrail expects version {expectedVersion}. {remedy}"
        );
    }
}
#endif
