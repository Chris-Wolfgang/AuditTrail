#if NET8_0_OR_GREATER
using System;
using System.Collections.Concurrent;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// Compares the audit schema version recorded in a database with the version this build
/// writes. The library never migrates the schema itself: a mismatch is an
/// <see cref="AuditSchemaVersionMismatchException"/> that points at <c>audittrail migrate</c>.
/// </summary>
/// <remarks>
/// <para>
/// <see cref="VerifyAsync"/> is the explicit startup check
/// (<c>VerifyAuditSchemaAsync</c>). It is strict: a database with no recorded version fails.
/// </para>
/// <para>
/// <see cref="EnsureCurrent"/> / <see cref="EnsureCurrentAsync"/> are the backstop that the
/// first audited save runs. They read the version once per context model and connection
/// string and remember a passing result for the life of the process, so later saves cost a
/// dictionary lookup. A failing result is not remembered, so the application recovers
/// without a restart once the schema has been migrated. The backstop passes when the
/// database has no version table at all: that schema was not installed by
/// <c>audittrail migrate</c> (it was created with <c>EnsureCreated</c>, or the
/// application's own EF Core migrations own the audit tables), so there is no recorded
/// version to compare. It is skipped inside a transaction the caller opened, where a
/// failed probe could abort the caller's transaction on some providers; the next save
/// outside one runs it.
/// </para>
/// </remarks>
internal static class AuditSchemaCheck
{
    private static readonly ConcurrentDictionary<(IModel Model, string ConnectionString), bool> Verified = new();



    /// <summary>
    /// Throws <see cref="AuditSchemaVersionMismatchException"/> unless the database records
    /// exactly <see cref="AuditSchemaConstants.CurrentSchemaVersion"/>.
    /// </summary>
    public static async Task VerifyAsync(DbContext context, AuditOptions options, CancellationToken cancellationToken)
    {
        var migrationsContext = CreateMigrationsContext(context, options);
        await using (migrationsContext.ConfigureAwait(false))
        {
            var installed = await AuditSchemaVersionStore
                .ReadInstalledVersionOrNullAsync(migrationsContext, cancellationToken)
                .ConfigureAwait(false);

            ThrowIfMismatched(installed ?? 0);
        }
    }



    /// <summary>
    /// The first-audited-save backstop for the synchronous save path. See the class remarks.
    /// </summary>
    public static void EnsureCurrent(DbContext context, AuditOptions options)
    {
        if (!TryGetCacheKey(context, out var key))
        {
            return;
        }

        using var migrationsContext = CreateMigrationsContext(context, options);
        var installed = AuditSchemaVersionStore.ReadInstalledVersionOrNull(migrationsContext);

        if (installed is not null)
        {
            ThrowIfMismatched(installed.Value);
        }

        Verified.TryAdd(key, value: true);
    }



    /// <summary>
    /// The first-audited-save backstop for the asynchronous save path. See the class remarks.
    /// </summary>
    public static async Task EnsureCurrentAsync(DbContext context, AuditOptions options, CancellationToken cancellationToken)
    {
        if (!TryGetCacheKey(context, out var key))
        {
            return;
        }

        var migrationsContext = CreateMigrationsContext(context, options);
        await using (migrationsContext.ConfigureAwait(false))
        {
            var installed = await AuditSchemaVersionStore
                .ReadInstalledVersionOrNullAsync(migrationsContext, cancellationToken)
                .ConfigureAwait(false);

            if (installed is not null)
            {
                ThrowIfMismatched(installed.Value);
            }
        }

        Verified.TryAdd(key, value: true);
    }



    /// <summary>
    /// Builds an <see cref="AuditMigrationsDbContext"/> on the same provider and connection
    /// as <paramref name="context"/>, so the audit tables and the version table can be read
    /// and written without the consumer's own entity model.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// If <paramref name="context"/> is configured with a non-relational provider.
    /// </exception>
    public static AuditMigrationsDbContext CreateMigrationsContext(DbContext context, AuditOptions options)
    {
        // IDbContextOptions is the interface EF Core's internal container
        // always registers; the concrete DbContextOptions is only resolvable
        // when the context was built through AddDbContext (it gets registered
        // as part of that pipeline). Going through the interface works for
        // both new-up'd contexts and DI-provided ones.
        var sourceOptions = context.GetService<IDbContextOptions>();
        var builder       = new DbContextOptionsBuilder<AuditMigrationsDbContext>();

        // Carry over only the provider-specific relational extension (the one
        // that knows how to UseSqlServer / UseNpgsql / UseSqlite / UseMySql).
        // The base CoreOptionsExtension is synthesised fresh by the new builder
        // so it binds to AuditMigrationsDbContext, not the consumer's context
        // type.
        var relationalExtension = sourceOptions.Extensions
            .OfType<RelationalOptionsExtension>()
            .FirstOrDefault();

        if (relationalExtension is null)
        {
            throw new InvalidOperationException(
                "Audit schema migration requires a relational provider " +
                "(UseSqlServer, UseNpgsql, UseSqlite, or UseMySql). The supplied " +
                $"{context.GetType().Name} is configured with a non-relational provider.");
        }

        ((IDbContextOptionsBuilderInfrastructure)builder).AddOrUpdateExtension(relationalExtension);

        return new AuditMigrationsDbContext(builder.Options, options);
    }



    /// <summary>
    /// <c>false</c> when the backstop has nothing to do: a non-relational provider (no
    /// schema to check), a transaction the caller opened, or a model and connection string
    /// already verified.
    /// </summary>
    private static bool TryGetCacheKey(DbContext context, out (IModel Model, string ConnectionString) key)
    {
        key = default;

        if (!context.Database.IsRelational() || context.Database.CurrentTransaction is not null)
        {
            return false;
        }

        key = (context.Model, context.Database.GetConnectionString() ?? string.Empty);
        return !Verified.ContainsKey(key);
    }



    private static void ThrowIfMismatched(int installedVersion)
    {
        if (installedVersion != AuditSchemaConstants.CurrentSchemaVersion)
        {
            throw new AuditSchemaVersionMismatchException(installedVersion, AuditSchemaConstants.CurrentSchemaVersion);
        }
    }
}
#endif
