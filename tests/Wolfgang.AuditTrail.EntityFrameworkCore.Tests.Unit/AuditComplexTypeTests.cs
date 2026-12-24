#if NET8_0_OR_GREATER
using System;
using System.Data.Common;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// Members of an EF Core complex type (<c>ComplexProperty</c>) are columns of the entity's
/// own table, but <c>EntityEntry.Properties</c> does not list them (#343).
/// </summary>
public sealed class AuditComplexTypeTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");

    private readonly AuditOptions _options = new() { CaptureDeletedValues = true };

    private readonly FailFirstCommit _commit = new();



    public AuditComplexTypeTests()
    {
        _connection.Open();

        using var seed = CreateContext();
        seed.Database.EnsureCreated();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Fact]
    public async Task An_insert_records_every_audited_complex_member_under_its_column_name()
    {
        await AddParcelAsync();

        Assert.Equal
        (
            new[]
            {
                "Name=Box",
                "Size_Unit_Symbol=cm",
                "Size_Width=10",
                "height_cm=20",
            },
            LatestDetails(AuditOperation.Insert)
        );
    }



    [Fact]
    public async Task An_update_of_one_complex_member_records_that_member_only()
    {
        await AddParcelAsync();

        await UpdateParcelAsync(p => p.Size.Width = 11);

        Assert.Equal(new[] { "Size_Width=11" }, LatestDetails(AuditOperation.Update));
    }



    [Fact]
    public async Task An_update_of_a_nested_complex_member_is_recorded()
    {
        await AddParcelAsync();

        await UpdateParcelAsync(p => p.Size.Unit.Symbol = "in");

        Assert.Equal(new[] { "Size_Unit_Symbol=in" }, LatestDetails(AuditOperation.Update));
    }



    [Fact]
    public async Task An_update_of_not_audited_complex_members_only_records_nothing()
    {
        await AddParcelAsync();

        await UpdateParcelAsync(p =>
        {
            p.Size.Note = "changed";
            p.Internal.Bin = "changed";
            p.Secret.Code = "changed";
        });

        Assert.Empty(LatestDetails(AuditOperation.Update));
    }



    [Fact]
    public async Task A_delete_records_the_last_value_of_every_audited_complex_member()
    {
        await AddParcelAsync();

        await using (var context = CreateContext())
        {
            context.Parcels.Remove(await context.Parcels.SingleAsync());
            await context.SaveChangesAsync();
        }

        Assert.Equal
        (
            new[]
            {
                "Name=Box",
                "Size_Unit_Symbol=cm",
                "Size_Width=10",
                "height_cm=20",
            },
            LatestDetails(AuditOperation.Delete)
        );
    }



    [Fact]
    public async Task The_interceptor_records_complex_members_too()
    {
        var options = new DbContextOptionsBuilder<PlainParcelContext>()
            .UseSqlite(_connection)
            .AddInterceptors(new AuditSaveChangesInterceptor(new StaticAuditUserProvider("test-user"), _options))
            .Options;

        await AddParcelAsync();
        await using (var context = new PlainParcelContext(options))
        {
            (await context.Set<Parcel>().SingleAsync()).Size.Width = 12;
            await context.SaveChangesAsync();
        }

        Assert.Equal(new[] { "Size_Width=12" }, LatestDetails(AuditOperation.Update));
    }



    [Fact]
    public async Task A_retried_save_still_writes_a_change_made_only_to_a_complex_member()
    {
        await AddParcelAsync();
        _commit.Armed = true;

        await UpdateParcelAsync(p => p.Size.Width = 13);

        Assert.False(_commit.Armed);
        await using var verify = CreateContext();
        Assert.Equal(13, (await verify.Parcels.SingleAsync()).Size.Width);
        Assert.Equal(new[] { "Size_Width=13" }, LatestDetails(AuditOperation.Update));
    }



    [Fact]
    public async Task Excluded_complex_members_are_still_saved_and_load_back()
    {
        await AddParcelAsync();

        await using var context = CreateContext();
        var parcel = await context.Parcels.SingleAsync();

        Assert.Equal
        (
            "1|Box|note|cm|A1|s3",
            string.Join("|", parcel.Id, parcel.Name, parcel.Size.Note, parcel.Size.Unit.Symbol, parcel.Internal.Bin, parcel.Secret.Code)
        );
    }



    private ParcelContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<ParcelContext>()
            .UseSqlite(_connection)
            .AddInterceptors(_commit)
            .ReplaceService<IExecutionStrategyFactory, RetryOnceStrategyFactory>()
            .Options;
        return new ParcelContext(options, new StaticAuditUserProvider("test-user"), _options);
    }



    private async Task AddParcelAsync()
    {
        await using var context = CreateContext();
        context.Parcels.Add(new Parcel { Id = 1 });
        await context.SaveChangesAsync();
    }



    private async Task UpdateParcelAsync(Action<Parcel> change)
    {
        await using var context = CreateContext();
        change(await context.Parcels.SingleAsync());
        await context.SaveChangesAsync();
    }



    /// <summary>The details of the one header for <paramref name="operation"/>, as sorted "column=value" text.</summary>
    private string[] LatestDetails(AuditOperation operation)
    {
        using var context = CreateContext();
        return context.Set<AuditHeader>()
            .Include(h => h.Details)
            .AsEnumerable()
            .Where(h => h.Operation == operation)
            .SelectMany(h => h.Details)
            .Select(d => $"{d.ColumnName}={d.ValueText}")
            .OrderBy(text => text, StringComparer.Ordinal)
            .ToArray();
    }



    private static void ConfigureParcel(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Parcel>(parcel =>
        {
            parcel.ToTable("Parcels");
            parcel.ComplexProperty(p => p.Size, size =>
            {
                size.Property(s => s.Height).HasColumnName("height_cm");
                size.ComplexProperty(s => s.Unit);
            });
            parcel.ComplexProperty(p => p.Internal);
            parcel.ComplexProperty(p => p.Secret);
        });
    }



    private sealed class ParcelContext : AuditingDbContext
    {
        public ParcelContext(DbContextOptions<ParcelContext> options, IAuditUserProvider provider, AuditOptions auditOptions)
            : base(options, provider, auditOptions)
        {
        }



        public DbSet<Parcel> Parcels => Set<Parcel>();



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            ConfigureParcel(modelBuilder);
        }
    }



    private sealed class PlainParcelContext : DbContext
    {
        public PlainParcelContext(DbContextOptions<PlainParcelContext> options)
            : base(options)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyAuditing(new AuditOptions());
            ConfigureParcel(modelBuilder);
        }
    }



    private sealed class Parcel
    {
        public int Id { get; set; }

        public string Name { get; set; } = "Box";

        public Size Size { get; set; } = new();

        [NotAudited]
        public Location Internal { get; set; } = new();

        public Secret Secret { get; set; } = new();
    }



    private sealed class Size
    {
        public int Width { get; set; } = 10;

        public int Height { get; set; } = 20;

        [NotAudited]
        public string Note { get; set; } = "note";

        public Unit Unit { get; set; } = new();
    }



    private sealed class Unit
    {
        public string Symbol { get; set; } = "cm";
    }



    private sealed class Location
    {
        public string Bin { get; set; } = "A1";
    }



    [NotAudited]
    private sealed class Secret
    {
        public string Code { get; set; } = "s3";
    }



    /// <summary>Thrown by <see cref="FailFirstCommit"/>; the test strategy retries on it.</summary>
    public sealed class CommitFailedException : Exception
    {
        public CommitFailedException()
            : base("Injected transient failure.")
        {
        }
    }



    private sealed class FailFirstCommit : DbTransactionInterceptor
    {
        public bool Armed { get; set; }



        public override ValueTask<InterceptionResult> TransactionCommittingAsync
        (
            DbTransaction transaction,
            TransactionEventData eventData,
            InterceptionResult result,
            CancellationToken cancellationToken = default
        )
        {
            if (Armed)
            {
                Armed = false;
                throw new CommitFailedException();
            }

            return ValueTask.FromResult(result);
        }
    }



    private sealed class RetryOnceStrategy : ExecutionStrategy
    {
        public RetryOnceStrategy(DbContext context)
            : base(context, maxRetryCount: 1, maxRetryDelay: TimeSpan.Zero)
        {
        }



        protected override bool ShouldRetryOn(Exception exception) => exception is CommitFailedException;
    }



    private sealed class RetryOnceStrategyFactory : IExecutionStrategyFactory
    {
        private readonly ICurrentDbContext _current;



        public RetryOnceStrategyFactory(ICurrentDbContext current)
        {
            _current = current;
        }



        public IExecutionStrategy Create() => new RetryOnceStrategy(_current.Context);
    }
}
#endif
