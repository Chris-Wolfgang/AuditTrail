using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// Reads and writes the single row in <c>__AuditSchemaVersion</c> that records
/// the installed audit-schema version. The row is read and written with EF Core
/// LINQ, which is provider-agnostic; whether the table exists is a per-provider
/// catalog query (<see cref="VersionTableProbe"/>).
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
    /// <remarks>
    /// Whether the table exists is asked of the database catalog
    /// (<see cref="VersionTableProbe"/>), not read from the error a query of the missing
    /// table raises: that text is localized and, on PostgreSQL, also covers a missing role
    /// or database. A connection, login, role or database failure therefore propagates
    /// instead of being taken for a fresh install.
    /// </remarks>
    public static async Task<int?> ReadInstalledVersionOrNullAsync
    (
        AuditMigrationsDbContext context,
        CancellationToken cancellationToken
    )
    {
        ArgumentNullException.ThrowIfNull(context);

        var (table, schema) = VersionTable(context);
        if (!await VersionTableProbe.ExistsAsync(context, table, schema, cancellationToken).ConfigureAwait(false))
        {
            return null;
        }

        // The table exists, so any error from here on (permissions, a dropped
        // connection) is a real failure and propagates.
        var row = await context.Set<AuditSchemaVersion>()
            .AsNoTracking()
            .OrderByDescending(v => v.Version)
            .FirstOrDefaultAsync(cancellationToken)
            .ConfigureAwait(false);

        return row?.Version ?? 0;
    }



    /// <summary>
    /// Synchronous <see cref="ReadInstalledVersionOrNullAsync"/>, for the synchronous
    /// <c>SaveChanges</c> path.
    /// </summary>
    public static int? ReadInstalledVersionOrNull(AuditMigrationsDbContext context)
    {
        ArgumentNullException.ThrowIfNull(context);

        var (table, schema) = VersionTable(context);
        if (!VersionTableProbe.Exists(context, table, schema))
        {
            return null;
        }

        var row = context.Set<AuditSchemaVersion>()
            .AsNoTracking()
            .OrderByDescending(v => v.Version)
            .FirstOrDefault();

        return row?.Version ?? 0;
    }



    /// <summary>The version table's name and schema, as the model maps them.</summary>
    private static (string Table, string? Schema) VersionTable(AuditMigrationsDbContext context)
    {
        var entityType = context.Model.FindEntityType(typeof(AuditSchemaVersion))!;
        return (entityType.GetTableName()!, entityType.GetSchema());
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
