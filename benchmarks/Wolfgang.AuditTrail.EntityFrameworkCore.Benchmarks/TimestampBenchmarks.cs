using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Threading.Tasks;
using BenchmarkDotNet.Attributes;
using BenchmarkDotNet.Configs;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Testcontainers.MsSql;
using Wolfgang.AuditTrail.Serializers;

namespace Wolfgang.AuditTrail.Benchmarks;

/// <summary>
/// Measures what <c>[CreatedAt]</c> and <c>[ModifiedAt]</c> cost on their own. The same entity, with the
/// same two time columns, is saved three ways: with no auditing and the application setting both times
/// (the baseline), with AuditTrail setting them on a <c>[NotAudited]</c> entity, so no audit rows are
/// written, and with AuditTrail setting them and recording the change.
/// </summary>
/// <remarks>
/// Each invocation does <see cref="SavesPerInvoke"/> saves, each on its own context, because one small
/// save is too short to time reliably. Results are per save. Run it with
/// <c>dotnet run -c Release -f net10.0 -- --filter *TimestampBenchmarks*</c>. The SQL Server cases need Docker.
/// </remarks>
[MemoryDiagnoser]
[CategoriesColumn]
[GroupBenchmarksBy(BenchmarkLogicalGroupRule.ByCategory, BenchmarkLogicalGroupRule.ByParams)]
public class TimestampBenchmarks
{
    private const int SavesPerInvoke = 16;

    private SqliteConnection? _sqliteConnection;
    private MsSqlContainer? _sqlServerContainer;
    private string _connectionString = string.Empty;
    private AuditOptions _options = null!;
    private StaticAuditUserProvider _userProvider = null!;
    private List<int> _seededIds = null!;
    private int _revision;



    [Params(BenchmarkProvider.Sqlite, BenchmarkProvider.SqlServer)]
    public BenchmarkProvider Provider { get; set; }



    [Params(1, 10, 50)]
    public int BatchSize { get; set; }



    [GlobalSetup]
    public async Task GlobalSetup()
    {
        _options = new AuditOptions
        {
            ValueSerializer = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };
        _userProvider = new StaticAuditUserProvider();

        if (Provider == BenchmarkProvider.SqlServer)
        {
            // Same pinned image as ProviderSaveChangesBenchmarks and the integration tests.
            _sqlServerContainer = new MsSqlBuilder("mcr.microsoft.com/mssql/server:2022-CU14-ubuntu-22.04")
                .Build();
            await _sqlServerContainer.StartAsync().ConfigureAwait(false);
            _connectionString = _sqlServerContainer.GetConnectionString();
        }
        else
        {
            _sqliteConnection = new SqliteConnection("Filename=:memory:");
            await _sqliteConnection.OpenAsync().ConfigureAwait(false);
        }

        using var context = CreateAuditedContext();
        await context.Database.EnsureCreatedAsync().ConfigureAwait(false);
    }



    [GlobalCleanup]
    public async Task GlobalCleanup()
    {
        if (_sqliteConnection is not null)
        {
            await _sqliteConnection.DisposeAsync().ConfigureAwait(false);
        }

        if (_sqlServerContainer is not null)
        {
            await _sqlServerContainer.DisposeAsync().ConfigureAwait(false);
        }
    }



    /// <summary>
    /// Empties every table and seeds the rows the update benchmarks change, so each iteration starts from
    /// the same state and the audit tables do not grow across iterations.
    /// </summary>
    [IterationSetup]
    public void ResetTables()
    {
        using var context = CreateAppSetContext();
        context.Database.ExecuteSqlRaw("DELETE FROM TimedCustomers");
        context.Database.ExecuteSqlRaw("DELETE FROM AuditDetail");
        context.Database.ExecuteSqlRaw("DELETE FROM AuditHeader");

        var rows = new List<TimedCustomer>(BatchSize);
        for (var i = 0; i < BatchSize; i++)
        {
            rows.Add(CreateCustomer(i, DateTimeOffset.UnixEpoch));
        }

        context.Customers.AddRange(rows);
        context.SaveChanges();
        _seededIds = rows.ConvertAll(r => r.TimedCustomerId);
    }



    [Benchmark(Baseline = true, OperationsPerInvoke = SavesPerInvoke)]
    [BenchmarkCategory("Insert")]
    public Task Insert_app_sets_times() => InsertAsync(CreateAppSetContext, appSetsTimes: true);



    [Benchmark(OperationsPerInvoke = SavesPerInvoke)]
    [BenchmarkCategory("Insert")]
    public Task Insert_timestamps_only() => InsertAsync(CreateTimestampOnlyContext, appSetsTimes: false);



    [Benchmark(OperationsPerInvoke = SavesPerInvoke)]
    [BenchmarkCategory("Insert")]
    public Task Insert_timestamps_and_audit() => InsertAsync(CreateAuditedContext, appSetsTimes: false);



    [Benchmark(Baseline = true, OperationsPerInvoke = SavesPerInvoke)]
    [BenchmarkCategory("Update")]
    public Task Update_app_sets_times() => UpdateAsync(CreateAppSetContext, appSetsTimes: true);



    [Benchmark(OperationsPerInvoke = SavesPerInvoke)]
    [BenchmarkCategory("Update")]
    public Task Update_timestamps_only() => UpdateAsync(CreateTimestampOnlyContext, appSetsTimes: false);



    [Benchmark(OperationsPerInvoke = SavesPerInvoke)]
    [BenchmarkCategory("Update")]
    public Task Update_timestamps_and_audit() => UpdateAsync(CreateAuditedContext, appSetsTimes: false);



    private async Task InsertAsync(Func<ITimedCustomerContext> createContext, bool appSetsTimes)
    {
        for (var save = 0; save < SavesPerInvoke; save++)
        {
            using var context = createContext();
            var now = appSetsTimes ? DateTimeOffset.UtcNow : default;
            for (var i = 0; i < BatchSize; i++)
            {
                context.Customers.Add(CreateCustomer(i, now));
            }

            await context.SaveChangesAsync().ConfigureAwait(false);
        }
    }



    private async Task UpdateAsync(Func<ITimedCustomerContext> createContext, bool appSetsTimes)
    {
        for (var save = 0; save < SavesPerInvoke; save++)
        {
            using var context = createContext();
            var email = $"r{_revision++}@x.com";
            foreach (var id in _seededIds)
            {
                var customer = new TimedCustomer { TimedCustomerId = id, Name = "seeded" };
                context.Customers.Attach(customer);
                customer.Email = email;
                if (appSetsTimes)
                {
                    customer.ModifiedAt = DateTimeOffset.UtcNow;
                }
            }

            await context.SaveChangesAsync().ConfigureAwait(false);
        }
    }



    private static TimedCustomer CreateCustomer(int index, DateTimeOffset time) => new()
    {
        Name = $"User{index}",
        Email = $"u{index}@x.com",
        LoyaltyPoints = index,
        CreatedAt = time,
        ModifiedAt = time,
    };



    private AppSetTimesDbContext CreateAppSetContext() => new(CreateOptions<AppSetTimesDbContext>());



    private TimestampOnlyDbContext CreateTimestampOnlyContext() =>
        new(CreateOptions<TimestampOnlyDbContext>(), _userProvider, _options);



    private TimestampAndAuditDbContext CreateAuditedContext() =>
        new(CreateOptions<TimestampAndAuditDbContext>(), _userProvider, _options);



    private DbContextOptions<TContext> CreateOptions<TContext>()
        where TContext : DbContext
    {
        var builder = new DbContextOptionsBuilder<TContext>();
        if (Provider == BenchmarkProvider.SqlServer)
        {
            builder.UseSqlServer(_connectionString);
        }
        else
        {
            builder.UseSqlite(_sqliteConnection!);
        }

        return builder.Options;
    }
}



/// <summary>
/// What the benchmark needs from a context, so all three variants run the same code.
/// </summary>
internal interface ITimedCustomerContext : IDisposable
{
    DbSet<TimedCustomer> Customers { get; }



    Task<int> SaveChangesAsync(System.Threading.CancellationToken cancellationToken = default);
}



// The marks are set in each context's model, not with attributes, so all three contexts save the same class.
[ExcludeFromCodeCoverage]
public class TimedCustomer
{
    public int TimedCustomerId { get; set; }

    public string Name { get; set; } = string.Empty;

    public string? Email { get; set; }

    public int LoyaltyPoints { get; set; }

    public DateTimeOffset CreatedAt { get; set; }

    public DateTimeOffset ModifiedAt { get; set; }
}



[ExcludeFromCodeCoverage]
public sealed class AppSetTimesDbContext : DbContext, ITimedCustomerContext
{
    public AppSetTimesDbContext(DbContextOptions<AppSetTimesDbContext> options)
        : base(options)
    {
    }



    public DbSet<TimedCustomer> Customers => Set<TimedCustomer>();



    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        ArgumentNullException.ThrowIfNull(modelBuilder);

        modelBuilder.Entity<TimedCustomer>().ToTable("TimedCustomers");
    }
}



[ExcludeFromCodeCoverage]
public sealed class TimestampOnlyDbContext : AuditingDbContext, ITimedCustomerContext
{
    public TimestampOnlyDbContext
    (
        DbContextOptions<TimestampOnlyDbContext> options,
        IAuditUserProvider userProvider,
        AuditOptions auditOptions
    )
        : base(options, userProvider, auditOptions)
    {
    }



    public DbSet<TimedCustomer> Customers => Set<TimedCustomer>();



    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        ArgumentNullException.ThrowIfNull(modelBuilder);

        base.OnModelCreating(modelBuilder);
        modelBuilder.Entity<TimedCustomer>(customer =>
        {
            customer.ToTable("TimedCustomers");
            customer.NotAudited();
            customer.Property(c => c.CreatedAt).IsCreatedAt();
            customer.Property(c => c.ModifiedAt).IsModifiedAt();
        });
    }
}



[ExcludeFromCodeCoverage]
public sealed class TimestampAndAuditDbContext : AuditingDbContext, ITimedCustomerContext
{
    public TimestampAndAuditDbContext
    (
        DbContextOptions<TimestampAndAuditDbContext> options,
        IAuditUserProvider userProvider,
        AuditOptions auditOptions
    )
        : base(options, userProvider, auditOptions)
    {
    }



    public DbSet<TimedCustomer> Customers => Set<TimedCustomer>();



    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        ArgumentNullException.ThrowIfNull(modelBuilder);

        base.OnModelCreating(modelBuilder);
        modelBuilder.Entity<TimedCustomer>(customer =>
        {
            customer.ToTable("TimedCustomers");
            customer.Property(c => c.CreatedAt).IsCreatedAt();
            customer.Property(c => c.ModifiedAt).IsModifiedAt();
        });
    }
}
