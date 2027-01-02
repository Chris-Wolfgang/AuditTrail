using System.Data.Common;
using Microsoft.Coyote;
using Microsoft.Coyote.Rewriting;
using Microsoft.Coyote.Runtime;
using Microsoft.Coyote.SystematicTesting;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Wolfgang.AuditTrail;
using Wolfgang.AuditTrail.Schema;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Concurrency;

/// <summary>
/// Systematic exploration of the schema-installer's first-time-install path
/// (#46) — the realistic production scenario is several replicas of the same
/// app starting up simultaneously against a shared, not-yet-provisioned
/// database, each racing to install the audit schema.
/// </summary>
public class ConcurrentSchemaInstallTests
{
    // This project is auto-discovered by pr.yaml's `find ./tests -name
    // *.csproj` test loop, so it runs on every PR with NO `coyote rewrite`
    // step — a real, if uncontrolled, execution of the concurrent scenario.
    // The dedicated coyote.yaml workflow rewrites both assemblies first (for
    // genuine systematic interleaving exploration) and overrides
    // COYOTE_ITERATIONS to a much larger budget. Default here is deliberately
    // modest — same convention as Tests.Fuzz's FUZZ_CASES — so the
    // auto-discovered run stays cheap and reliable rather than repeating an
    // uncontrolled scenario thousands of times for no extra coverage.
    private static readonly uint Iterations =
        uint.TryParse(Environment.GetEnvironmentVariable("COYOTE_ITERATIONS"), out var n) ? n : 5;



    [Fact]
    public void ConcurrentFirstTimeSchemaInstalls_do_not_throw()
    {
        // WithPotentialDeadlocksReportedAsBugs(false): this scenario does real
        // SQLite disk I/O, which Coyote can never control (it can only
        // rewrite managed .NET IL, not native P/Invoke calls) — its periodic
        // deadlock-detection heuristic mistakes normal I/O latency for a
        // hang. A failed install still fails the iteration: its exception comes out of
        // Task.WhenAll and Coyote counts it as a bug. This only disables the unreliable
        // heuristic.
        //
        // WithSystematicFuzzingEnabled when not rewritten (every PR run): Coyote then
        // can't control Task.Run and would report a deadlock on the first iteration.
        // Fuzzing mode only adds random delays, so the installs still really race.
        var config = Configuration.Create()
            .WithTestingIterations(Iterations)
            .WithPotentialDeadlocksReportedAsBugs(false)
            .WithSystematicFuzzingEnabled(!RewritingEngine.IsAssemblyRewritten(typeof(ConcurrentSchemaInstallTests).Assembly));
        var engine = TestingEngine.Create(config, RunConcurrentInstallsAsync);
        engine.Run();

        Assert.True(engine.TestReport.NumOfFoundBugs == 0, engine.TestReport.GetText(config));
    }



    private static async Task RunConcurrentInstallsAsync()
    {
        var dbPath = Path.Combine(Path.GetTempPath(), $"coyote-schema-install-{Guid.NewGuid():N}.db");
        // Pooling=False: each simulated replica owns its connection outright, as two
        // separate processes would (they never share an ADO.NET pool). It also means
        // disposing the context closes the native SQLite handle immediately, so the
        // cleanup below can delete the file without racing a pooled handle.
        var connectionString = $"Data Source={dbPath};Pooling=False";

        try
        {
            // Task.Run: Microsoft.Data.Sqlite completes its async calls synchronously, so
            // calling InstallAsync directly would finish the first install before the
            // second one starts.
            var first = Task.Run(() => InstallAsync(connectionString));
            var second = Task.Run(() => InstallAsync(connectionString));
            await Task.WhenAll(first, second).ConfigureAwait(false);
        }
        finally
        {
            File.Delete(dbPath);
        }
    }



    private static async Task InstallAsync(string connectionString)
    {
        var auditOptions = new AuditOptions();
        var dbOptions = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseSqlite(connectionString)
            .AddInterceptors(new InterleaveBeforeTransactionInterceptor())
            .Options;

        await using var context = new AuditMigrationsDbContext(dbOptions, auditOptions);
        await AuditSchemaMigrator.RunAsync(context, dryRun: false).ConfigureAwait(false);
    }



    /// <summary>
    /// Lets Coyote switch to the other install after this one has read the schema version and
    /// before it opens its transaction. SQLite's calls never yield, so without this there is no
    /// scheduling point inside an install and the race between two installs is never explored.
    /// </summary>
    private sealed class InterleaveBeforeTransactionInterceptor : DbTransactionInterceptor
    {
        public override ValueTask<InterceptionResult<DbTransaction>> TransactionStartingAsync
        (
            DbConnection connection,
            TransactionStartingEventData eventData,
            InterceptionResult<DbTransaction> result,
            CancellationToken cancellationToken = default
        )
        {
            SchedulingPoint.Interleave();
            return base.TransactionStartingAsync(connection, eventData, result, cancellationToken);
        }
    }
}
