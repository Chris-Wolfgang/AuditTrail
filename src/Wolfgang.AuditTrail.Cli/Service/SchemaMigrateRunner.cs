using McMaster.Extensions.CommandLineUtils;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail;
using Wolfgang.AuditTrail.Cli.Model;
using Wolfgang.AuditTrail.Schema;
using Wolfgang.AuditTrail.Serializers;

namespace Wolfgang.AuditTrail.Cli.Service;



/// <summary>
/// Real implementation of <see cref="IMigrateRunner"/> backed by
/// <see cref="AuditSchemaMigrator"/>. Picks the EF Core provider via a single
/// switch over <see cref="DatabaseProvider"/>; everything downstream of that
/// switch — model diffing, DDL generation, transactional apply, version
/// stamping — is provider-agnostic.
/// </summary>
/// <remarks>
/// Adding a new RDBMS = one new switch arm + one new <c>UseX()</c> PackageReference
/// in the csproj. No new service classes, no per-provider runners, no separate
/// migrations packages.
/// </remarks>
internal sealed class SchemaMigrateRunner : IMigrateRunner
{
    public async Task RunAsync(MigrateOptions options, IConsole console, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(options);
        ArgumentNullException.ThrowIfNull(console);

        var auditOptions = new AuditOptions
        {
            Schema              = options.Schema,
            HeaderTableName     = options.HeaderTableName,
            DetailTableName     = options.DetailTableName,
            // The migrator only touches schema; ApplyAuditing requires
            // serializers to be non-null, so seed defaults the consumer would
            // get from AddEfCoreAuditing<>(). They have no effect on DDL.
            ValueSerializer     = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };

        var dbContextOptions = BuildDbContextOptions(options);

        WriteHeader(options, console);

        // MA0004: `await using var` cannot ConfigureAwait the implicit DisposeAsync.
        // Use the explicit ConfiguredAsyncDisposable form so dispose doesn't resume
        // on a captured SynchronizationContext.
        var migrationsOptions = new AuditMigrationsOptions
        {
            SparseOccurredAtUtc = options.SparseOccurredAtUtc && options.Provider == DatabaseProvider.SqlServer,
            Compression         = options.Compression,
            ReclusterHeader     = options.ReclusterHeader,
        };
        var context = new AuditMigrationsDbContext(dbContextOptions, auditOptions, migrationsOptions);
        await using var configured = context.ConfigureAwait(false);
        var script = await AuditSchemaMigrator
            .RunAsync(context, options.DryRun, cancellationToken)
            .ConfigureAwait(false);

#pragma warning disable CA1849, VSTHRD103
        if (options.DryRun)
        {
            console.WriteLine("-- Dry run: pending migration script (not applied)");
            console.WriteLine(string.IsNullOrWhiteSpace(script)
                ? "-- (schema already current; nothing to apply)"
                : script);
        }
        else
        {
            console.WriteLine("Migrations applied (or already current).");
        }
#pragma warning restore CA1849, VSTHRD103, S6966
    }



    // The header goes to stderr so stdout holds only what the run produces: with
    // --dry-run that is the SQL script, which can be redirected to a file and applied.
    private static void WriteHeader(MigrateOptions options, IConsole console)
    {
#pragma warning disable CA1849, VSTHRD103, S6966 // McMaster IConsole has no async overloads
        console.Error.WriteLine($"audittrail migrate — provider: {options.Provider}");
        console.Error.WriteLine($"  Schema:        {options.Schema ?? "<provider default>"}");
        console.Error.WriteLine($"  Header table:  {options.HeaderTableName}");
        console.Error.WriteLine($"  Detail table:  {options.DetailTableName}");
        console.Error.WriteLine($"  Dry run:       {options.DryRun}");
        if (options.SparseOccurredAtUtc)
        {
            console.Error.WriteLine
            (
                options.Provider == DatabaseProvider.SqlServer
                    ? "  Sparse:        AuditHeader.OccurredAtUtc (applies when the column is created; an existing column is left as it is)"
                    : "  Sparse:        ignored: --sparse-occurred-at applies to SQL Server only"
            );
        }

        if (options.Compression != AuditTableCompression.None)
        {
            console.Error.WriteLine
            (
                options.Provider == DatabaseProvider.SqlServer
                    ? $"  Compression:   {options.Compression} (a table not yet compressed this way is rebuilt; on a large table that takes time and can block writes)"
                    : "  Compression:   ignored: this provider has no table-level compression"
            );
        }

        if (options.ReclusterHeader)
        {
            console.Error.WriteLine
            (
                options.Provider == DatabaseProvider.SqlServer
                    ? "  Recluster:     header table on AuditSeq (a table not yet clustered this way is rebuilt offline, which blocks audited saves until it is done)"
                    : "  Recluster:     ignored: --recluster-header applies to SQL Server only"
            );
        }

        console.Error.WriteLine();
#pragma warning restore CA1849, VSTHRD103, S6966
    }



    /// <summary>
    /// Opening a SQLite file that does not exist creates it, and a dry run must change
    /// nothing. A dry run against a missing file therefore plans against an empty in-memory
    /// database, which is what the new file would have been.
    /// </summary>
    private static string SqliteConnectionString(MigrateOptions options)
    {
        if (!options.DryRun)
        {
            return options.ConnectionString;
        }

        SqliteConnectionStringBuilder builder;
        try
        {
            builder = new SqliteConnectionStringBuilder(options.ConnectionString);
        }
        catch (ArgumentException)
        {
            // Not something this method understands: let the provider report it.
            return options.ConnectionString;
        }

        var dataSource = builder.DataSource;
        var isFile = !string.IsNullOrEmpty(dataSource)
            && builder.Mode != SqliteOpenMode.Memory
            && !string.Equals(dataSource, ":memory:", StringComparison.OrdinalIgnoreCase)
            && !dataSource.StartsWith("file:", StringComparison.OrdinalIgnoreCase);

        return isFile && !File.Exists(dataSource)
            ? "Data Source=:memory:"
            : options.ConnectionString;
    }



    private static DbContextOptions<AuditMigrationsDbContext> BuildDbContextOptions(MigrateOptions options)
    {
        var builder = new DbContextOptionsBuilder<AuditMigrationsDbContext>();

        // The giant switch — the *only* code that knows about specific
        // provider packages. Add a new RDBMS by adding an arm here plus its
        // PackageReference in the csproj.
        return options.Provider switch
        {
            DatabaseProvider.SqlServer  => builder.UseSqlServer(options.ConnectionString).Options,
            DatabaseProvider.PostgreSql => builder.UseNpgsql(options.ConnectionString).Options,
            DatabaseProvider.Sqlite     => builder.UseSqlite(SqliteConnectionString(options)).Options,
            DatabaseProvider.MySql      => throw new NotSupportedException(
                "MySQL is not yet wired into the CLI: Pomelo.EntityFrameworkCore.MySql is " +
                "capped at EF Core 9.x while the CLI is on EF Core 10. Will re-enable once " +
                "Pomelo ships an EF Core 10 release."),
            _ => throw new ArgumentOutOfRangeException(
                     nameof(options),
                     options.Provider,
                     $"Unsupported provider '{options.Provider}'. Expected one of: SqlServer, PostgreSql, Sqlite."),
        };
    }
}
