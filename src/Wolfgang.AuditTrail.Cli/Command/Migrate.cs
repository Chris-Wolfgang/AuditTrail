using System.Data.Common;
using System.Globalization;
using McMaster.Extensions.CommandLineUtils;
using Microsoft.Extensions.Logging;
using Wolfgang.AuditTrail.Cli.Framework;
using Wolfgang.AuditTrail.Cli.Model;
using Wolfgang.AuditTrail.Cli.Service;
using Wolfgang.AuditTrail.Schema;

namespace Wolfgang.AuditTrail.Cli.Command;



[Command
(
    Name = "migrate",
    Description = "Apply pending audit-schema migrations to the target database. Idempotent: running twice is a no-op once the schema is current.",
    ResponseFileHandling = ResponseFileHandling.ParseArgsAsLineSeparated
)]
internal class Migrate
{
    [Option("-c|--connection-string <CONN>", Description = "ADO.NET connection string for the target database. Mutually exclusive with --connection-string-env.")]
    public string? ConnectionString { get; set; }



    [Option("--connection-string-env <ENV_VAR>", Description = "Name of an environment variable holding the connection string. Use this instead of --connection-string to keep secrets out of shell history.")]
    public string? ConnectionStringEnv { get; set; }



    [Option("-p|--provider <PROVIDER>", Description = "Database provider: sqlserver | postgresql | sqlite (mysql is recognised but not yet supported). Auto-detected from the connection string when possible.")]
    public string? Provider { get; set; }



    [Option("--schema <SCHEMA>", Description = "Schema to install the audit tables under. Defaults to the provider's default (dbo for SQL Server, public for PostgreSQL, none for SQLite/MySQL).")]
    public string? Schema { get; set; }



    [Option("--header-table <NAME>", Description = "Override the audit-header table name (default: AuditHeader).")]
    public string HeaderTable { get; set; } = "AuditHeader";



    [Option("--detail-table <NAME>", Description = "Override the audit-detail table name (default: AuditDetail).")]
    public string DetailTable { get; set; } = "AuditDetail";



    [Option("--sparse-occurred-at", Description = "SQL Server only: create AuditHeader.OccurredAtUtc as a SPARSE column (0 bytes when NULL, 12 when set). Pays off when fewer than about two thirds of the rows are imported history. Applies when the column is created; other providers ignore it.")]
    public bool SparseOccurredAt { get; set; }

    [Option("--compress <MODE>", Description = "Compress the audit tables and their indexes: row | page. SQL Server uses DATA_COMPRESSION; MySQL/MariaDB use ROW_FORMAT=COMPRESSED; other providers ignore it. Rebuilds a table that is not yet compressed, which can take a long time on a large table.")]
    public string? Compress { get; set; }

    [Option("--recluster-header", Description = "SQL Server only: move an upgraded header table's clustered index from HeaderId to AuditSeq, the layout a fresh install has. Rebuilds the table offline in one transaction, which blocks audited saves until it is done; run it in a maintenance window. Does nothing to a table that already has the layout; other providers ignore it.")]
    public bool ReclusterHeader { get; set; }

    [Option("--dry-run", Description = "Print the complete SQL script to stdout, version-row write included, but do not apply it.")]
    public bool DryRun { get; set; }



    internal async Task<int> OnExecuteAsync
    (
        IConsole console,
        ILogger<Migrate> logger,
        IMigrateRunner runner,
        CancellationToken cancellationToken
    )
    {
        logger.LogDebug("Starting {Command}", GetType().Name);

        try
        {
            var options = ResolveOptions(console);
            if (options is null)
            {
                return ExitCode.ApplicationError;
            }

            await runner.RunAsync(options, console, cancellationToken).ConfigureAwait(false);
        }
        catch (OperationCanceledException e) when (cancellationToken.IsCancellationRequested)
        {
            logger.LogWarning(e, "{Command} cancelled", GetType().Name);
            WriteError(console, "Cancelled.");
            return ExitCode.Cancelled;
        }
        catch (Exception e)
        {
            logger.LogCritical(e, "Unhandled error: {Message}", e.Message);
            WriteError(console, $"Error: {e.Message}");
            return ExitCode.ApplicationError;
        }

        logger.LogDebug("Completed {Command}", GetType().Name);
        return ExitCode.Success;
    }



    private MigrateOptions? ResolveOptions(IConsole console)
    {
        var connectionString = ResolveConnectionString(console);
        if (connectionString is null)
        {
            return null;
        }

        var provider = ResolveProvider(console, connectionString);
        if (provider is null)
        {
            return null;
        }

        var compression = ResolveCompression(console);
        if (compression is null)
        {
            return null;
        }

        return new MigrateOptions
        (
            ConnectionString:  connectionString,
            Provider:          provider.Value,
            Schema:            string.IsNullOrWhiteSpace(Schema) ? null : Schema,
            HeaderTableName:   HeaderTable,
            DetailTableName:   DetailTable,
            DryRun:            DryRun,
            SparseOccurredAtUtc: SparseOccurredAt,
            Compression:       compression.Value,
            ReclusterHeader:   ReclusterHeader
        );
    }



    private AuditTableCompression? ResolveCompression(IConsole console)
    {
        if (Compress is null)
        {
            return AuditTableCompression.None;
        }

        switch (Compress.Trim().ToUpperInvariant())
        {
            case "ROW":
                return AuditTableCompression.Row;
            case "PAGE":
                return AuditTableCompression.Page;
            default:
                WriteError(console, $"Error: unrecognized --compress mode '{Compress}'. Valid values: row, page.");
                return null;
        }
    }



    private string? ResolveConnectionString(IConsole console)
    {
        var connectionString = ConnectionString;
        if (!string.IsNullOrWhiteSpace(ConnectionStringEnv))
        {
            if (!string.IsNullOrWhiteSpace(ConnectionString))
            {
                WriteError(console, "Error: --connection-string and --connection-string-env are mutually exclusive.");
                return null;
            }
            connectionString = Environment.GetEnvironmentVariable(ConnectionStringEnv);
            if (string.IsNullOrWhiteSpace(connectionString))
            {
                WriteError(console, $"Error: environment variable '{ConnectionStringEnv}' is not set or is empty.");
                return null;
            }
        }

        if (string.IsNullOrWhiteSpace(connectionString))
        {
            WriteError(console, "Error: one of --connection-string or --connection-string-env is required.");
            return null;
        }

        return connectionString;
    }



    private DatabaseProvider? ResolveProvider(IConsole console, string connectionString)
    {
        if (!string.IsNullOrWhiteSpace(Provider))
        {
            var explicitProvider = Provider.ToUpperInvariant() switch
            {
                "SQLSERVER" or "MSSQL" => DatabaseProvider.SqlServer,
                "POSTGRESQL" or "POSTGRES" or "PG" => DatabaseProvider.PostgreSql,
                "MYSQL" => DatabaseProvider.MySql,
                "SQLITE" => DatabaseProvider.Sqlite,
                _ => DatabaseProvider.Unknown,
            };

            if (explicitProvider == DatabaseProvider.Unknown)
            {
                WriteError(
                    console,
                    $"Error: unrecognized provider '{Provider}'. " +
                    "Valid values: sqlserver, postgresql, sqlite (mysql is recognised but not yet supported).");
                return null;
            }

            return explicitProvider;
        }

        var detected = DetectProvider(connectionString);
        if (detected == DatabaseProvider.Unknown)
        {
            WriteError(
                console,
                "Error: could not auto-detect provider from the connection string. " +
                "Specify --provider explicitly (sqlserver|postgresql|sqlite; mysql is not yet supported).");
            return null;
        }

        WriteError(console, $"Provider auto-detected as {detected}; pass --provider to override.");
        return detected;
    }



#pragma warning disable S125 // explanatory comment below reads as commented-out code to Sonar's heuristic
    // IConsole.Error is a synchronous TextWriter by design (McMaster.Extensions.CommandLineUtils);
    // there is no async CLI-error-output path to route through instead.
#pragma warning restore S125
#pragma warning disable CA1849, VSTHRD103, S6966
    private static void WriteError(IConsole console, string message) => console.Error.WriteLine(message);
#pragma warning restore CA1849, VSTHRD103, S6966



    private static readonly string[] SqliteFileExtensions = [".db", ".db3", ".sqlite", ".sqlite3"];



    // Decides on the connection string's KEYS, not substrings of the whole string:
    // a substring test matched `AttachDbFilename=` (SQL Server) as SQLite's
    // `Filename=`, and `Database=orders.db;` as a SQLite file.
    private static DatabaseProvider DetectProvider(string connectionString)
    {
        var builder = new DbConnectionStringBuilder();
        try
        {
            builder.ConnectionString = connectionString;
        }
        catch (ArgumentException)
        {
            // Not key=value at all: accept a bare SQLite file path.
            return IsSqliteFile(connectionString) ? DatabaseProvider.Sqlite : DatabaseProvider.Unknown;
        }

        var dataSource = Value(builder, "Data Source") ?? Value(builder, "DataSource");

        if (builder.ContainsKey("AttachDbFilename"))
        {
            return DatabaseProvider.SqlServer;
        }

        if (builder.ContainsKey("Filename")
            || string.Equals(dataSource, ":memory:", StringComparison.OrdinalIgnoreCase)
            || (dataSource is not null && IsSqliteFile(dataSource))
            || (dataSource is not null && dataSource.StartsWith("file:", StringComparison.OrdinalIgnoreCase)))
        {
            return DatabaseProvider.Sqlite;
        }

        // Host= is Npgsql's own key, and 5432 its default port: a PostgreSQL string written
        // with Server= and User Id= would otherwise fall through to SQL Server below.
        if (builder.ContainsKey("Host")
            || string.Equals(Value(builder, "Port"), "5432", StringComparison.Ordinal))
        {
            return DatabaseProvider.PostgreSql;
        }

        if (string.Equals(Value(builder, "Port"), "3306", StringComparison.Ordinal)
            || (builder.ContainsKey("Server") && builder.ContainsKey("Uid")))
        {
            return DatabaseProvider.MySql;
        }

        if (builder.ContainsKey("Server") || dataSource is not null)
        {
            return DatabaseProvider.SqlServer;
        }

        return DatabaseProvider.Unknown;
    }



    private static string? Value(DbConnectionStringBuilder builder, string key) =>
        builder.TryGetValue(key, out var value) ? Convert.ToString(value, CultureInfo.InvariantCulture)?.Trim() : null;



    private static bool IsSqliteFile(string path) =>
        Array.Exists(SqliteFileExtensions, extension => path.Trim().EndsWith(extension, StringComparison.OrdinalIgnoreCase));
}
