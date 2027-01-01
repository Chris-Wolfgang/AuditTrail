using Microsoft.Extensions.Logging.Abstractions;
using Wolfgang.AuditTrail.Cli.Command;
using Wolfgang.AuditTrail.Cli.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Cli.Tests.Unit;



/// <summary>
/// Provider auto-detection decides on connection-string keys. These are the
/// strings a substring test used to misclassify.
/// </summary>
public class ProviderDetectionTests
{
    [Theory]
    [InlineData(@"Server=.;AttachDbFilename=C:\data\app.mdf;Integrated Security=true", "SqlServer")]
    [InlineData("Server=sql01;Database=orders.db;Integrated Security=true",            "SqlServer")]
    [InlineData("Data Source=:memory:",                                                "Sqlite")]
    [InlineData("Data Source=app.sqlite3",                                             "Sqlite")]
    // Other spellings of a PostgreSQL or SQLite string, which must not be taken for SQL Server (#843).
    [InlineData("Server=pg01;Port=5432;Database=orders;User Id=app;Password=x",        "PostgreSql")]
    [InlineData("Host=pg01;Database=orders",                                           "PostgreSql")]
    [InlineData("Data Source=file:audit?mode=memory&cache=shared",                     "Sqlite")]
    public async Task The_provider_is_detected_from_the_connection_string_keys(string connectionString, string expectedName)
    {
        var runner = new CapturingMigrateRunner();
        using var console = new StringConsole();
        var migrate = new Migrate { ConnectionString = connectionString };

        var exit = await migrate.OnExecuteAsync(console, NullLogger<Migrate>.Instance, runner, CancellationToken.None);

        Assert.Equal(ExitCode.Success, exit);
        Assert.Equal(expectedName, runner.CapturedOptions!.Provider.ToString());
    }



    [Theory]
    [InlineData("Server=pg01;Port=5432;Database=orders;User Id=app;Password=x", "PostgreSql")]
    [InlineData("Host=pg01;Database=orders",                                    "PostgreSql")]
    [InlineData("Data Source=file:audit?mode=memory&cache=shared",              "Sqlite")]
    public async Task A_PostgreSQL_or_SQLite_string_in_another_spelling_is_not_taken_for_SQL_Server(string connectionString, string expectedName)
    {
        var runner = new CapturingMigrateRunner();
        using var console = new StringConsole();
        var migrate = new Migrate { ConnectionString = connectionString };

        var exit = await migrate.OnExecuteAsync(console, NullLogger<Migrate>.Instance, runner, CancellationToken.None);

        Assert.Equal(ExitCode.Success, exit);
        Assert.Equal(expectedName, runner.CapturedOptions!.Provider.ToString());
    }



    [Fact]
    public async Task A_detected_provider_is_named_with_the_way_to_override_it()
    {
        var runner = new CapturingMigrateRunner();
        using var console = new StringConsole();
        var migrate = new Migrate { ConnectionString = "Data Source=:memory:" };

        await migrate.OnExecuteAsync(console, NullLogger<Migrate>.Instance, runner, CancellationToken.None);

        Assert.Contains("auto-detected as Sqlite; pass --provider to override", console.StdErr, StringComparison.Ordinal);
    }



    [Fact]
    public async Task An_explicit_provider_is_not_reported_as_detected()
    {
        var runner = new CapturingMigrateRunner();
        using var console = new StringConsole();
        var migrate = new Migrate { ConnectionString = "Data Source=:memory:", Provider = "sqlite" };

        await migrate.OnExecuteAsync(console, NullLogger<Migrate>.Instance, runner, CancellationToken.None);

        Assert.DoesNotContain("auto-detected", console.StdErr, StringComparison.Ordinal);
    }



    [Fact]
    public async Task A_detected_provider_is_named_with_the_way_to_override_it()
    {
        var runner = new CapturingMigrateRunner();
        using var console = new StringConsole();
        var migrate = new Migrate { ConnectionString = "Data Source=:memory:" };

        await migrate.OnExecuteAsync(console, NullLogger<Migrate>.Instance, runner, CancellationToken.None);

        Assert.Contains("auto-detected as Sqlite; pass --provider to override", console.StdErr, StringComparison.Ordinal);
    }



    [Fact]
    public async Task An_explicit_provider_is_not_reported_as_detected()
    {
        var runner = new CapturingMigrateRunner();
        using var console = new StringConsole();
        var migrate = new Migrate { ConnectionString = "Data Source=:memory:", Provider = "sqlite" };

        await migrate.OnExecuteAsync(console, NullLogger<Migrate>.Instance, runner, CancellationToken.None);

        Assert.DoesNotContain("auto-detected", console.StdErr, StringComparison.Ordinal);
    }



    [Fact]
    public async Task A_string_that_is_neither_key_value_pairs_nor_a_sqlite_file_is_not_detected()
    {
        var runner = new CapturingMigrateRunner();
        using var console = new StringConsole();
        var migrate = new Migrate { ConnectionString = "just-some-text" };

        var exit = await migrate.OnExecuteAsync(console, NullLogger<Migrate>.Instance, runner, CancellationToken.None);

        Assert.Equal(ExitCode.ApplicationError, exit);
        Assert.Equal(0, runner.CallCount);
        Assert.Contains("could not auto-detect provider", console.StdErr, StringComparison.Ordinal);
    }
}
