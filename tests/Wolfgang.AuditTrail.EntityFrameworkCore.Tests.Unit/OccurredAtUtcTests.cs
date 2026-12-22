using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// <see cref="AuditHeader.OccurredAtUtc"/> (#566): capture leaves it null, and an import
/// through a non-auditing context keeps the source time beside this store's record time.
/// </summary>
public sealed class OccurredAtUtcTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");



    public OccurredAtUtcTests()
    {
        _connection.Open();

        using var seed = CreateAuditingContext();
        seed.Database.EnsureCreated();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Fact]
    public async Task Captured_headers_leave_OccurredAtUtc_null()
    {
        await using (var context = CreateAuditingContext())
        {
            context.Customers.Add(new Customer { CustomerId = 1, Name = "Ann" });
            await context.SaveChangesAsync();
        }

        await using var verify = CreateAuditingContext();
        var header = await verify.Set<AuditHeader>().SingleAsync();
        Assert.Null(header.OccurredAtUtc);
    }



    [Fact]
    public async Task An_import_through_a_non_auditing_context_keeps_the_source_time_and_the_record_time()
    {
        var occurred = new DateTime(2026, 12, 14, 9, 15, 30, DateTimeKind.Utc);
        var recorded = new DateTime(2026, 12, 16, 17, 0, 0, DateTimeKind.Utc);

        await using (var import = CreateImportContext())
        {
            import.Set<AuditHeader>().Add(new AuditHeader
            {
                HeaderId      = Guid.NewGuid(),
                TransactionId = Guid.NewGuid(),
                AuditedAtUtc  = recorded,
                OccurredAtUtc = occurred,
                UserId        = "device-7",
                EntityType    = "Customer",
                EntityTable   = "Customers",
                EntityKey     = "1",
                Operation     = AuditOperation.Update,
            });
            await import.SaveChangesAsync();
        }

        await using var verify = CreateAuditingContext();
        var header = await verify.Set<AuditHeader>().SingleAsync();
        Assert.Equal
        (
            (recorded, (DateTime?)occurred),
            (DateTime.SpecifyKind(header.AuditedAtUtc, DateTimeKind.Utc), header.OccurredAtUtc is { } o ? DateTime.SpecifyKind(o, DateTimeKind.Utc) : null)
        );
    }



    private TestDbContext CreateAuditingContext()
    {
        var options = new DbContextOptionsBuilder<TestDbContext>()
            .UseSqlite(_connection)
            .Options;
        return new TestDbContext(options, new StaticAuditUserProvider("test-user"), new AuditOptions());
    }



    private ImportContext CreateImportContext()
    {
        var options = new DbContextOptionsBuilder<ImportContext>()
            .UseSqlite(_connection)
            .Options;
        return new ImportContext(options);
    }



    // A plain DbContext that maps the audit tables and captures nothing: the import shape
    // docs/importing-audit-rows.md recommends.
    private sealed class ImportContext : DbContext
    {
        public ImportContext(DbContextOptions<ImportContext> options)
            : base(options)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyAuditing(new AuditOptions());
        }
    }
}
