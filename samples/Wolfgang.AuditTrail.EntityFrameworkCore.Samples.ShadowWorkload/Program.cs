using System.Diagnostics;
using System.Globalization;
using System.Text.Json;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail;
using Wolfgang.AuditTrail.Samples.ShadowWorkload;

// Realistic mixed-traffic workload for shadow-testing (#43) -- distinct from
// benchmarks/ (curated micro-benchmarks graphed on every push to main): this
// replays END-TO-END scenarios (varying batch sizes, sync AND async save
// paths, concurrent callers) and reports mean latency + mean allocated bytes
// per scenario, comparable across two runs of this same program (see the
// csproj's UseBaselinePackage/BaselineVersion toggle and shadow.yaml).
//
// NOT exercised: retry/backoff under transient failures. SQLite has no
// practical way to inject the kind of transient fault EnableRetryOnFailure
// targets (that needs a real network-backed provider, e.g. SQL Server behind
// a fault-injecting proxy) -- deliberately out of scope for this iteration,
// not silently dropped.

var outputPath = args.Length > 0 ? args[0] : "shadow-results.json";
var iterations = args.Length > 1 && int.TryParse(args[1], NumberStyles.Integer, CultureInfo.InvariantCulture, out var n) ? n : 100;
const int WarmupIterations = 5;
const int ConcurrentCallers = 20;

var results = new Dictionary<string, ScenarioResult>(StringComparer.Ordinal);

results["SingleInsert"] = await MeasureAsync("SingleInsert", iterations, SingleInsertAsync).ConfigureAwait(false);
results["BatchInsert50"] = await MeasureAsync("BatchInsert50", iterations, BatchInsert50Async).ConfigureAwait(false);
results["UpdateThenDelete"] = await MeasureAsync("UpdateThenDelete", iterations, UpdateThenDeleteAsync).ConfigureAwait(false);
results["SyncSave"] = await MeasureAsync("SyncSave", iterations, SyncSaveAsync).ConfigureAwait(false);
results["ConcurrentSaves20"] = await MeasureConcurrentAsync("ConcurrentSaves20", iterations, ConcurrentCallers, SingleInsertAsync).ConfigureAwait(false);

var report = new ShadowReport
(
    DateTime.UtcNow,
    typeof(AuditingDbContext).Assembly.GetName().Version?.ToString() ?? "unknown",
    results
);

var json = JsonSerializer.Serialize(report, ShadowJsonContext.Default.ShadowReport);
await File.WriteAllTextAsync(outputPath, json).ConfigureAwait(false);
Console.WriteLine($"Wrote {outputPath} ({results.Count} scenarios, {iterations} iterations each, library {report.LibraryVersion}).");

return 0;



// The database is created once per scenario, outside the timed region, so each
// measured iteration is the scenario's own saves (and the context they need),
// not EnsureCreated plus a file delete. Rows accumulate across iterations.
// Timing uses Stopwatch, not DateTime.UtcNow (coarse and not monotonic).
// Allocations use GC.GetTotalAllocatedBytes: the awaits below may resume on
// another thread, which makes a per-thread counter delta meaningless.
static async Task<ScenarioResult> MeasureAsync(string name, int iterationCount, Func<string, Task> operation)
{
    var dbPath = await NewDatabaseAsync().ConfigureAwait(false);
    try
    {
        for (var i = 0; i < WarmupIterations; i++)
        {
            await operation(dbPath).ConfigureAwait(false);
        }

        var elapsedMs = new double[iterationCount];
        var allocatedBytes = new long[iterationCount];

        for (var i = 0; i < iterationCount; i++)
        {
            var allocatedBefore = GC.GetTotalAllocatedBytes(precise: false);
            var startedAt = Stopwatch.GetTimestamp();

            await operation(dbPath).ConfigureAwait(false);

            elapsedMs[i] = Stopwatch.GetElapsedTime(startedAt).TotalMilliseconds;
            allocatedBytes[i] = GC.GetTotalAllocatedBytes(precise: false) - allocatedBefore;
        }

        Console.WriteLine($"{name}: {iterationCount} iterations done.");
        return new ScenarioResult(iterationCount, elapsedMs.Average(), allocatedBytes.Average());
    }
    finally
    {
        DeleteDatabase(dbPath);
    }
}



// Each concurrent caller gets its own database, created once before timing
// (callers sharing one SQLite file would measure lock contention, not the
// library). Concurrent scenarios report wall-clock latency only: a process-wide
// allocation counter cannot attribute bytes to one caller.
static async Task<ScenarioResult> MeasureConcurrentAsync
(
    string name,
    int iterationCount,
    int concurrentCallers,
    Func<string, Task> operation
)
{
    var dbPaths = new string[concurrentCallers];
    for (var c = 0; c < concurrentCallers; c++)
    {
        dbPaths[c] = await NewDatabaseAsync().ConfigureAwait(false);
    }

    try
    {
        for (var i = 0; i < WarmupIterations; i++)
        {
            await operation(dbPaths[0]).ConfigureAwait(false);
        }

        var elapsedMs = new double[iterationCount];

        for (var i = 0; i < iterationCount; i++)
        {
            var startedAt = Stopwatch.GetTimestamp();

            var tasks = new Task[concurrentCallers];
            for (var c = 0; c < concurrentCallers; c++)
            {
                tasks[c] = operation(dbPaths[c]);
            }

            await Task.WhenAll(tasks).ConfigureAwait(false);

            elapsedMs[i] = Stopwatch.GetElapsedTime(startedAt).TotalMilliseconds;
        }

        Console.WriteLine($"{name}: {iterationCount} iterations of {concurrentCallers} concurrent callers done.");
        return new ScenarioResult(iterationCount, elapsedMs.Average(), AllocatedBytesMean: null);
    }
    finally
    {
        foreach (var dbPath in dbPaths)
        {
            DeleteDatabase(dbPath);
        }
    }
}



static AppDbContext OpenContext(string dbPath)
{
    var auditOptions = new AuditOptions
    {
        CaptureDeletedValues = true,
    };
    var userProvider = new StaticAuditUserProvider("shadow-workload@example.com");
    var options = new DbContextOptionsBuilder<AppDbContext>()
        .UseSqlite($"Data Source={dbPath}")
        .Options;

    return new AppDbContext(options, userProvider, auditOptions);
}



static async Task<string> NewDatabaseAsync()
{
    var dbPath = Path.Combine(Path.GetTempPath(), $"shadow-workload-{Guid.NewGuid():N}.db");
    await using var setup = OpenContext(dbPath);
    await setup.Database.EnsureCreatedAsync().ConfigureAwait(false);
    return dbPath;
}



static void DeleteDatabase(string dbPath)
{
    // A pooled connection keeps the file open after its context is disposed, and on
    // Windows the delete then fails. Every context of this scenario is disposed by now.
    SqliteConnection.ClearAllPools();

    try
    {
        File.Delete(dbPath);
    }
    catch (IOException)
    {
        // Best-effort cleanup of a per-scenario temp SQLite file; a handle something
        // else still holds is not worth failing the run over.
    }
}



static async Task SingleInsertAsync(string dbPath)
{
    await using var ctx = OpenContext(dbPath);
    ctx.Products.Add(new Product { Name = "Widget", Price = 9.99m });
    await ctx.SaveChangesAsync().ConfigureAwait(false);
}



static async Task BatchInsert50Async(string dbPath)
{
    await using var ctx = OpenContext(dbPath);
    for (var i = 0; i < 50; i++)
    {
        ctx.Products.Add(new Product { Name = $"Widget {i.ToString(CultureInfo.InvariantCulture)}", Price = 9.99m + i });
    }

    await ctx.SaveChangesAsync().ConfigureAwait(false);
}



static async Task UpdateThenDeleteAsync(string dbPath)
{
    int productId;
    await using (var ctx = OpenContext(dbPath))
    {
        var widget = new Product { Name = "Widget", Price = 9.99m };
        ctx.Products.Add(widget);
        await ctx.SaveChangesAsync().ConfigureAwait(false);
        productId = widget.ProductId;
    }

    await using (var ctx = OpenContext(dbPath))
    {
        var widget = await ctx.Products.SingleAsync(p => p.ProductId == productId).ConfigureAwait(false);
        widget.Price = 12.49m;
        await ctx.SaveChangesAsync().ConfigureAwait(false);

        ctx.Products.Remove(widget);
        await ctx.SaveChangesAsync().ConfigureAwait(false);
    }
}



static Task SyncSaveAsync(string dbPath)
{
    // Only the save itself exercises the synchronous SaveChanges() API path,
    // which is the point of this scenario. It returns a Task so it fits the
    // same measuring loop as the other scenarios.
    using var ctx = OpenContext(dbPath);
    ctx.Products.Add(new Product { Name = "Widget", Price = 9.99m });

    // CA1849/S6966: this scenario's entire point is measuring the synchronous
    // SaveChanges() API path, not a bug to fix.
#pragma warning disable CA1849, S6966
    ctx.SaveChanges();
#pragma warning restore CA1849, S6966

    return Task.CompletedTask;
}
