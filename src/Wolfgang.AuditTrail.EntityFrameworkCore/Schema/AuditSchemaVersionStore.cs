using System;
using System.Data.Common;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// Reads and writes the single row in <c>__AuditSchemaVersion</c> that records
/// the installed audit-schema version. Implemented via EF Core LINQ rather than
/// raw SQL so the queries stay provider-agnostic.
/// </summary>
internal static class AuditSchemaVersionStore
{
    /// <summary>The primary key of the single version row.</summary>
    public const int VersionRowId = 1;



    /// <summary>
    /// Returns the installed schema version, or <c>0</c> if the version table
    /// does not exist (fresh database) or has no row.
    /// </summary>
    public static async Task<int> ReadInstalledVersionAsync
    (
        AuditMigrationsDbContext context,
        CancellationToken cancellationToken
    )
    {
        return await ReadInstalledVersionOrNullAsync(context, cancellationToken).ConfigureAwait(false) ?? 0;
    }



    /// <summary>
    /// Returns the installed schema version, <c>0</c> if the version table exists but
    /// has no row, or <c>null</c> if the version table does not exist.
    /// </summary>
    public static async Task<int?> ReadInstalledVersionOrNullAsync
    (
        AuditMigrationsDbContext context,
        CancellationToken cancellationToken
    )
    {
        ArgumentNullException.ThrowIfNull(context);

        try
        {
            var row = await context.Set<AuditSchemaVersion>()
                .AsNoTracking()
                .OrderByDescending(v => v.Version)
                .FirstOrDefaultAsync(cancellationToken)
                .ConfigureAwait(false);

            return row?.Version ?? 0;
        }
        catch (DbException ex) when (TableNotFoundIndicators.IsTableNotFound(ex))
        {
            // Version table doesn't exist yet — treat as a fresh install. We
            // only swallow the narrow "table not found" case; permission
            // denied, network errors, or malformed SQL still propagate so a
            // misconfigured environment fails loudly instead of pretending the
            // schema is missing.
            return null;
        }
    }



    /// <summary>
    /// Synchronous <see cref="ReadInstalledVersionOrNullAsync"/>, for the synchronous
    /// <c>SaveChanges</c> path.
    /// </summary>
    public static int? ReadInstalledVersionOrNull(AuditMigrationsDbContext context)
    {
        ArgumentNullException.ThrowIfNull(context);

        try
        {
            var row = context.Set<AuditSchemaVersion>()
                .AsNoTracking()
                .OrderByDescending(v => v.Version)
                .FirstOrDefault();

            return row?.Version ?? 0;
        }
        catch (DbException ex) when (TableNotFoundIndicators.IsTableNotFound(ex))
        {
            return null;
        }
    }



    /// <summary>
    /// Upserts the version row to <paramref name="version"/>. The migrator writes the
    /// row through a generated command instead, so its dry-run script carries it; this
    /// stays for tests that stamp a version directly.
    /// </summary>
    public static async Task UpsertInstalledVersionAsync
    (
        AuditMigrationsDbContext context,
        int version,
        CancellationToken cancellationToken
    )
    {
        ArgumentNullException.ThrowIfNull(context);

        var existing = await context.Set<AuditSchemaVersion>()
            .FirstOrDefaultAsync(cancellationToken)
            .ConfigureAwait(false);

        if (existing is null)
        {
            // VSTHRD103: DbSet.Add is the recommended API. EF Core's AddAsync exists
            // only to support special value generators (HiLo / sequences) and is not
            // recommended for normal use — Add does not block. Suppress the false positive.
#pragma warning disable VSTHRD103
            context.Set<AuditSchemaVersion>().Add(new AuditSchemaVersion
            {
                Id      = VersionRowId,
                Version = version,
            });
#pragma warning restore VSTHRD103
        }
        else
        {
            existing.Version = version;
        }

        await context.SaveChangesAsync(cancellationToken).ConfigureAwait(false);
    }
}
