using Microsoft.Data.SqlClient;
using Microsoft.Data.Sqlite;
using Npgsql;
using Wolfgang.AuditTrail.Cli.Model;
using Wolfgang.AuditTrail.Cli.Service;
using Wolfgang.AuditTrail.Cli.Tests.Unit.TestSupport;
using Wolfgang.AuditTrail.Schema;
using Xunit;

namespace Wolfgang.AuditTrail.Cli.Tests.Unit;



/// <summary>
/// Runs the real <see cref="SchemaMigrateRunner"/>, the production
/// implementation of <c>audittrail migrate</c>, against a temporary SQLite file.
/// No container is needed: SQLite exercises the whole apply / dry-run path, and
/// the SQL Server and PostgreSQL arms are told apart by the exception their own
/// client throws for a closed local port.
/// </summary>
public sealed class SchemaMigrateRunnerTests : IDisposable
{
    private const string HeaderTable = "AuditHeader";
    private const string DetailTable = "AuditDetail";

    private readonly string _dbPath = Path.Combine(Path.GetTempPath(), $"audittrail-cli-migrate-{Guid.NewGuid():N}.db");



    public void Dispose()
    {
        SqliteConnection.ClearAllPools();
        File.Delete(_dbPath);
    }



    private MigrateOptions SqliteOptions(bool dryRun) => new
    (
        ConnectionString: $"Data Source={_dbPath}",
        Provider: DatabaseProvider.Sqlite,
        Schema: null,
        HeaderTableName: HeaderTable,
        DetailTableName: DetailTable,
        DryRun: dryRun
    );



    private async Task<List<string>> TableNamesAsync()
    {
        var connection = new SqliteConnection($"Data Source={_dbPath}");
        await using (connection.ConfigureAwait(false))
        {
            await connection.OpenAsync().ConfigureAwait(false);
            var command = connection.CreateCommand();
            await using (command.ConfigureAwait(false))
            {
                command.CommandText = "SELECT name FROM sqlite_master WHERE type = 'table'";
                var names = new List<string>();
                var reader = await command.ExecuteReaderAsync().ConfigureAwait(false);
                await using (reader.ConfigureAwait(false))
                {
                    while (await reader.ReadAsync().ConfigureAwait(false))
                    {
                        names.Add(reader.GetString(0));
                    }
                }

                return names;
            }
        }
    }



    private static async Task RunAsync(MigrateOptions options, StringConsole console) =>
        await new SchemaMigrateRunner()
            .RunAsync(options, console, CancellationToken.None)
            .ConfigureAwait(false);



    // EF Core may wrap the client's connection failure (e.g. in its transient-failure
    // InvalidOperationException), so look for the client's exception in the chain.
    private static async Task AssertFailsWithAsync<TClientException>(MigrateOptions options)
        where TClientException : Exception
    {
        using var console = new StringConsole();

        var ex = await Assert.ThrowsAnyAsync<Exception>(() => RunAsync(options, console));

        var chain = new List<Exception>();
        for (var current = ex; current is not null; current = current.InnerException)
        {
            chain.Add(current);
        }

        Assert.Contains(chain, e => e is TClientException);
    }



    [Fact]
    public async Task Applying_against_an_empty_sqlite_database_creates_the_audit_tables()
    {
        using var console = new StringConsole();

        await RunAsync(SqliteOptions(dryRun: false), console);

        var tables = await TableNamesAsync();
        Assert.Contains(HeaderTable, tables);
        Assert.Contains(DetailTable, tables);
        Assert.Contains("Migrations applied", console.StdOut, StringComparison.Ordinal);
    }



    [Fact]
    public async Task A_dry_run_prints_the_pending_script_and_creates_nothing()
    {
        using var console = new StringConsole();

        await RunAsync(SqliteOptions(dryRun: true), console);

        Assert.Contains("-- Dry run: pending migration script (not applied)", console.StdOut, StringComparison.Ordinal);
        Assert.Contains("CREATE TABLE", console.StdOut, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain(HeaderTable, await TableNamesAsync());
    }



    [Fact]
    public async Task A_dry_run_against_a_sqlite_file_that_does_not_exist_does_not_create_it()
    {
        using var console = new StringConsole();

        await RunAsync(SqliteOptions(dryRun: true), console);

        Assert.False(File.Exists(_dbPath));
        Assert.Contains("CREATE TABLE", console.StdOut, StringComparison.OrdinalIgnoreCase);
    }



    [Fact]
    public async Task A_dry_run_against_an_in_memory_database_still_prints_the_script()
    {
        using var console = new StringConsole();
        var options = SqliteOptions(dryRun: true) with { ConnectionString = "Data Source=:memory:" };

        await RunAsync(options, console);

        Assert.Contains("CREATE TABLE", console.StdOut, StringComparison.OrdinalIgnoreCase);
    }



    [Fact]
    public async Task A_dry_run_leaves_a_malformed_connection_string_for_the_provider_to_reject()
    {
        using var console = new StringConsole();
        var options = SqliteOptions(dryRun: true) with { ConnectionString = "not a connection string = = ;;" };

        await Assert.ThrowsAsync<ArgumentException>(() => RunAsync(options, console));
    }



    [Fact]
    public async Task A_dry_run_against_a_current_schema_reports_nothing_to_apply()
    {
        using (var applyConsole = new StringConsole())
        {
            await RunAsync(SqliteOptions(dryRun: false), applyConsole);
        }

        using var console = new StringConsole();

        await RunAsync(SqliteOptions(dryRun: true), console);

        Assert.Contains("-- (schema already current; nothing to apply)", console.StdOut, StringComparison.Ordinal);
    }



    [Fact]
    public async Task A_dry_run_writes_its_header_to_stderr_so_stdout_is_only_sql()
    {
        using var console = new StringConsole();

        await RunAsync(SqliteOptions(dryRun: true), console);

        Assert.Contains("audittrail migrate", console.StdErr, StringComparison.Ordinal);
        Assert.DoesNotContain("audittrail migrate", console.StdOut, StringComparison.Ordinal);
        Assert.DoesNotContain("Header table:", console.StdOut, StringComparison.Ordinal);
    }



    [Fact]
    public async Task Applying_the_dry_run_output_leaves_nothing_for_a_real_migrate_to_do()
    {
        using (var dryRunConsole = new StringConsole())
        {
            await RunAsync(SqliteOptions(dryRun: true), dryRunConsole);
            await ExecuteScriptAsync(dryRunConsole.StdOut);
        }

        using var console = new StringConsole();

        await RunAsync(SqliteOptions(dryRun: true), console);

        Assert.Contains("-- (schema already current; nothing to apply)", console.StdOut, StringComparison.Ordinal);
    }



    /// <summary>Applies redirected stdout to the database, as a DBA would apply the file.</summary>
    private async Task ExecuteScriptAsync(string script)
    {
        var connection = new SqliteConnection($"Data Source={_dbPath}");
        await using (connection.ConfigureAwait(false))
        {
            await connection.OpenAsync().ConfigureAwait(false);
            var command = connection.CreateCommand();
            await using (command.ConfigureAwait(false))
            {
                command.CommandText = script;
                await command.ExecuteNonQueryAsync().ConfigureAwait(false);
            }
        }
    }



    [Fact]
    public async Task The_sql_server_provider_connects_with_SqlClient()
    {
        var options = SqliteOptions(dryRun: true) with
        {
            Provider = DatabaseProvider.SqlServer,
            ConnectionString = "Server=tcp:127.0.0.1,1;Database=audit;Connect Timeout=2;ConnectRetryCount=0;Encrypt=true",
        };

        await AssertFailsWithAsync<SqlException>(options);
    }



    [Fact]
    public async Task A_sparse_request_on_sql_server_is_reported_in_the_header()
    {
        using var console = new StringConsole();
        var options = SqliteOptions(dryRun: true) with
        {
            Provider = DatabaseProvider.SqlServer,
            ConnectionString = "Server=tcp:127.0.0.1,1;Database=audit;Connect Timeout=2;ConnectRetryCount=0;Encrypt=true",
            SparseOccurredAtUtc = true,
        };

        await Assert.ThrowsAnyAsync<Exception>(() => RunAsync(options, console));

        Assert.Contains("Sparse:        AuditHeader.OccurredAtUtc", console.StdErr, StringComparison.Ordinal);
    }



    [Fact]
    public async Task A_sparse_request_on_sqlite_is_ignored_with_a_message_and_the_install_still_runs()
    {
        using var console = new StringConsole();
        var options = SqliteOptions(dryRun: false) with { SparseOccurredAtUtc = true };

        await RunAsync(options, console);

        Assert.Contains("ignored: --sparse-occurred-at applies to SQL Server only", console.StdErr, StringComparison.Ordinal);
        Assert.Contains(HeaderTable, await TableNamesAsync());
    }



    [Fact]
    public async Task A_compress_request_on_sql_server_is_reported_with_the_rebuild_warning()
    {
        using var console = new StringConsole();
        var options = SqliteOptions(dryRun: true) with
        {
            Provider = DatabaseProvider.SqlServer,
            ConnectionString = "Server=tcp:127.0.0.1,1;Database=audit;Connect Timeout=2;ConnectRetryCount=0;Encrypt=true",
            Compression = AuditTableCompression.Page,
        };

        await Assert.ThrowsAnyAsync<Exception>(() => RunAsync(options, console));

        Assert.Contains("Compression:   Page (a table not yet compressed this way is rebuilt", console.StdErr, StringComparison.Ordinal);
    }



    [Fact]
    public async Task A_compress_request_on_sqlite_is_ignored_with_a_message_and_the_install_still_runs()
    {
        using var console = new StringConsole();
        var options = SqliteOptions(dryRun: false) with { Compression = AuditTableCompression.Row };

        await RunAsync(options, console);

        Assert.Contains("Compression:   ignored: this provider has no table-level compression", console.StdErr, StringComparison.Ordinal);
        Assert.Contains(HeaderTable, await TableNamesAsync());
    }



    [Fact]
    public async Task A_recluster_request_on_sql_server_is_reported_with_the_offline_warning()
    {
        using var console = new StringConsole();
        var options = SqliteOptions(dryRun: true) with
        {
            Provider = DatabaseProvider.SqlServer,
            ConnectionString = "Server=tcp:127.0.0.1,1;Database=audit;Connect Timeout=2;ConnectRetryCount=0;Encrypt=true",
            ReclusterHeader = true,
        };

        await Assert.ThrowsAnyAsync<Exception>(() => RunAsync(options, console));

        Assert.Contains("Recluster:     header table on AuditSeq (a table not yet clustered this way is rebuilt offline", console.StdErr, StringComparison.Ordinal);
    }



    [Fact]
    public async Task A_recluster_request_on_sqlite_is_ignored_with_a_message_and_the_install_still_runs()
    {
        using var console = new StringConsole();
        var options = SqliteOptions(dryRun: false) with { ReclusterHeader = true };

        await RunAsync(options, console);

        Assert.Contains("ignored: --recluster-header applies to SQL Server only", console.StdErr, StringComparison.Ordinal);
        Assert.Contains(HeaderTable, await TableNamesAsync());
    }



    [Fact]
    public async Task The_postgresql_provider_connects_with_Npgsql()
    {
        var options = SqliteOptions(dryRun: true) with
        {
            Provider = DatabaseProvider.PostgreSql,
            ConnectionString = "Host=127.0.0.1;Port=1;Database=audit;Timeout=2",
        };

        await AssertFailsWithAsync<NpgsqlException>(options);
    }



    [Fact]
    public async Task The_mysql_provider_is_rejected_as_not_supported()
    {
        using var console = new StringConsole();
        var options = SqliteOptions(dryRun: false) with { Provider = DatabaseProvider.MySql };

        await Assert.ThrowsAsync<NotSupportedException>(() => RunAsync(options, console));
    }



    [Fact]
    public async Task An_unknown_provider_is_rejected()
    {
        using var console = new StringConsole();
        var options = SqliteOptions(dryRun: false) with { Provider = (DatabaseProvider)999 };

        var ex = await Assert.ThrowsAsync<ArgumentOutOfRangeException>(() => RunAsync(options, console));
        Assert.Equal("options", ex.ParamName);
    }
}
