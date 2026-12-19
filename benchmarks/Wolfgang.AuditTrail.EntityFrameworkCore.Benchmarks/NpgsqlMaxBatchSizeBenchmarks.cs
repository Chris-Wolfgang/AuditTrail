#if NET10_0_OR_GREATER
using System.Threading.Tasks;
using BenchmarkDotNet.Attributes;
using Microsoft.EntityFrameworkCore;
using Testcontainers.PostgreSql;
using Wolfgang.AuditTrail.Serializers;

namespace Wolfgang.AuditTrail.Benchmarks;



/// <summary>
/// Measures how Npgsql's <c>MaxBatchSize</c> changes the cost of an audited save on
/// PostgreSQL (#601). <see cref="MaxBatchSize"/> <c>0</c> leaves the provider default in
/// place; any other value is passed to <c>UseNpgsql(..., o =&gt; o.MaxBatchSize(n))</c>.
/// </summary>
/// <remarks>
/// <para>
/// A class of its own rather than another <c>[Params]</c> on
/// <see cref="ProviderSaveChangesBenchmarks"/>: the main-push trend chart
/// (<c>benchmarks.yaml</c>) selects that class's cases by their exact parameter list,
/// so an added parameter would either drop every case from the chart or double them
/// and rename the charted series. Neither CI filter selects this class; it runs locally:
/// </para>
/// <code>
/// dotnet run -c Release --project benchmarks/Wolfgang.AuditTrail.EntityFrameworkCore.Benchmarks -f net10.0 -- --filter '*NpgsqlMaxBatchSizeBenchmarks*' --job short
/// </code>
/// <para>Docker is required: PostgreSQL runs in the same pinned image as
/// <see cref="ProviderSaveChangesBenchmarks"/>.</para>
/// </remarks>
[MemoryDiagnoser]
public class NpgsqlMaxBatchSizeBenchmarks
{
    private PostgreSqlContainer? _container;
    private string _connectionString = string.Empty;
    private AuditOptions _options = null!;
    private StaticAuditUserProvider _userProvider = null!;



    [Params(10, 50)]
    public int BatchSize { get; set; }


    /// <summary><c>0</c> means the provider default (not set).</summary>
    [Params(0, 10, 100)]
    public int MaxBatchSize { get; set; }



    [GlobalSetup]
    public async Task GlobalSetup()
    {
        _options = new AuditOptions
        {
            ValueSerializer = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };
        _userProvider = new StaticAuditUserProvider();

        _container = new PostgreSqlBuilder("postgres:16.4-alpine3.20")
            .WithDatabase("auditbench")
            .Build();
        await _container.StartAsync().ConfigureAwait(false);
        _connectionString = _container.GetConnectionString();

        using var seed = CreateAuditedContext();
        await seed.Database.EnsureCreatedAsync().ConfigureAwait(false);
    }



    [GlobalCleanup]
    public async Task GlobalCleanup()
    {
        if (_container is not null)
        {
            await _container.DisposeAsync().ConfigureAwait(false);
        }
    }



    [IterationSetup]
    public void ResetTables()
    {
        using var ctx = CreateUnauditedContext();
#pragma warning disable EF1002, S2077 // Static SQL, hardcoded table names.
        ctx.Database.ExecuteSqlRaw("DELETE FROM \"AuditDetail\"");
        ctx.Database.ExecuteSqlRaw("DELETE FROM \"AuditHeader\"");
        ctx.Database.ExecuteSqlRaw("DELETE FROM \"Customers\"");
#pragma warning restore EF1002, S2077
    }



    [Benchmark(Baseline = true)]
    public async Task Insert_without_audit()
    {
        using var ctx = CreateUnauditedContext();
        for (var i = 0; i < BatchSize; i++)
        {
            ctx.Customers.Add(new Customer { Name = $"User{i}", Email = $"u{i}@x.com", LoyaltyPoints = i });
        }
        await ctx.SaveChangesAsync().ConfigureAwait(false);
    }



    [Benchmark]
    public async Task Insert_with_audit()
    {
        using var ctx = CreateAuditedContext();
        for (var i = 0; i < BatchSize; i++)
        {
            ctx.Customers.Add(new Customer { Name = $"User{i}", Email = $"u{i}@x.com", LoyaltyPoints = i });
        }
        await ctx.SaveChangesAsync().ConfigureAwait(false);
    }



    private AuditedBenchmarkDbContext CreateAuditedContext()
    {
        var builder = new DbContextOptionsBuilder<AuditedBenchmarkDbContext>();
        ApplyNpgsql(builder);
        return new AuditedBenchmarkDbContext(builder.Options, _userProvider, _options);
    }



    private UnauditedBenchmarkDbContext CreateUnauditedContext()
    {
        var builder = new DbContextOptionsBuilder<UnauditedBenchmarkDbContext>();
        ApplyNpgsql(builder);
        return new UnauditedBenchmarkDbContext(builder.Options);
    }



    private void ApplyNpgsql<TContext>(DbContextOptionsBuilder<TContext> builder)
        where TContext : DbContext
    {
        builder.UseNpgsql
        (
            _connectionString,
            npgsql =>
            {
                if (MaxBatchSize > 0)
                {
                    npgsql.MaxBatchSize(MaxBatchSize);
                }
            }
        );
    }
}
#endif
