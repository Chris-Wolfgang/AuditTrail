#if NET8_0_OR_GREATER
using System;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// Audit-schema extensions for the consumer's own context.
/// <see cref="VerifyAuditSchemaAsync(AuditingDbContext, CancellationToken)"/> checks at
/// startup that the database holds the audit schema version this build writes. Installing
/// and upgrading the schema is a deployment step for the <c>audittrail migrate</c> command,
/// not something the application does while it starts.
/// </summary>
public static class DbContextAuditSchemaExtensions
{
    /// <summary>
    /// Creates or upgrades the audit-schema tables in the database backing
    /// <paramref name="context"/>. Idempotent — calling on an already-current
    /// schema is a no-op.
    /// </summary>
    /// <remarks>
    /// Obsolete: an application should not change its schema while it starts (concurrent
    /// replicas race each other, and the application's database login needs DDL rights).
    /// Run <c>audittrail migrate</c> as a deployment step instead, and call
    /// <see cref="VerifyAuditSchemaAsync(AuditingDbContext, CancellationToken)"/> at
    /// startup. This method will be removed in a later minor release.
    /// </remarks>
    /// <param name="context">
    /// The consumer's <see cref="AuditingDbContext"/>. Its
    /// <see cref="AuditOptions"/> and provider-configured connection are reused.
    /// </param>
    /// <param name="dryRun">
    /// When <c>true</c>, returns the SQL that would be executed without
    /// touching the database.
    /// </param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>
    /// The generated migration script when <paramref name="dryRun"/> is
    /// <c>true</c>; <see cref="string.Empty"/> otherwise.
    /// </returns>
    /// <exception cref="ArgumentNullException">If <paramref name="context"/> is <c>null</c>.</exception>
    /// <exception cref="InvalidOperationException">
    /// If <paramref name="context"/> is configured with a non-relational EF Core
    /// provider (e.g. the in-memory provider). The schema migrator depends on
    /// the provider's <c>IMigrationsSqlGenerator</c>.
    /// </exception>
    // S1133: deprecated on purpose; removal follows in a later minor release, and
    // callers get the warning instead of a hard break until then.
#pragma warning disable S1133
    [Obsolete("Applications should not migrate the audit schema at startup. Run the 'audittrail migrate' command as a deployment step, and call VerifyAuditSchemaAsync() at startup to check the schema. This method will be removed in a later minor release.")]
#pragma warning restore S1133
    public static async Task<string> MigrateAuditSchemaAsync
    (
        this AuditingDbContext context,
        bool dryRun = false,
        CancellationToken cancellationToken = default
    )
    {
        ArgumentNullException.ThrowIfNull(context);

        // MA0004 false-positive on `await using var` — the disposal `await` cannot
        // be ConfigureAwait'd via that syntax. Use the explicit ConfiguredAsyncDisposable
        // form so both the construction and the implicit DisposeAsync run without
        // resuming on the captured SynchronizationContext.
        var migrationsContext = AuditSchemaCheck.CreateMigrationsContext(context, context.AuditOptions);
        await using (migrationsContext.ConfigureAwait(false))
        {
            return await AuditSchemaMigrator
                .RunAsync(migrationsContext, dryRun, cancellationToken)
                .ConfigureAwait(false);
        }
    }



    /// <summary>
    /// Checks that the database backing <paramref name="context"/> holds the audit schema
    /// version this build of the library writes. Call it at application startup so a
    /// database that <c>audittrail migrate</c> has not installed or upgraded fails there,
    /// rather than at the first audited save.
    /// </summary>
    /// <remarks>
    /// The first audited save runs the same check once per connection as a backstop, but it
    /// lets a database with no version table through (a schema created by
    /// <c>EnsureCreated</c> or owned by the application's own EF Core migrations). This
    /// explicit check does not: a database with no recorded version fails it.
    /// </remarks>
    /// <param name="context">
    /// The consumer's <see cref="AuditingDbContext"/>. Its <see cref="AuditOptions"/> and
    /// provider-configured connection are reused.
    /// </param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>A task that completes when the check has passed.</returns>
    /// <exception cref="ArgumentNullException">If <paramref name="context"/> is <c>null</c>.</exception>
    /// <exception cref="AuditSchemaVersionMismatchException">
    /// If the database records no audit schema version, or a different one. The message
    /// names both versions and the <c>audittrail migrate</c> command.
    /// </exception>
    /// <exception cref="InvalidOperationException">
    /// If <paramref name="context"/> is configured with a non-relational EF Core provider.
    /// </exception>
    public static Task VerifyAuditSchemaAsync
    (
        this AuditingDbContext context,
        CancellationToken cancellationToken = default
    )
    {
        ArgumentNullException.ThrowIfNull(context);

        return AuditSchemaCheck.VerifyAsync(context, context.AuditOptions, cancellationToken);
    }
}
#endif
