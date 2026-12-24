using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Npgsql.Tests.Integration.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Npgsql.Tests.Integration;



/// <summary>
/// That a save above the bulk threshold really goes through COPY, and that the COPY rows
/// belong to the save's transaction (#612). Without the count, every other test here would
/// also pass if the save quietly fell back to EF Core's insert path.
/// </summary>
public sealed class NpgsqlCopyAuditBulkWriterTransactionTests : IClassFixture<PostgresFixture>, IAsyncLifetime
{
    private readonly PostgresFixture _fixture;

    private readonly CountingBulkWriter _writer = new(new NpgsqlCopyAuditBulkWriter());



    public NpgsqlCopyAuditBulkWriterTransactionTests(PostgresFixture fixture)
    {
        _fixture = fixture;
    }



    public Task InitializeAsync() => _fixture.TruncateAllTablesAsync();

    public Task DisposeAsync() => Task.CompletedTask;



    [Fact]
    public async Task A_save_at_the_threshold_writes_the_audit_rows_through_COPY()
    {
        await using (var context = CreateContext())
        {
            AddCustomers(context, 3);
            await context.SaveChangesAsync();
        }

        Assert.Equal(1, _writer.Writes);
        await using var verify = CreateContext();
        Assert.Equal(3, await verify.Set<AuditHeader>().CountAsync());
    }



    [Fact]
    public async Task A_save_below_the_threshold_does_not_use_COPY()
    {
        await using (var context = CreateContext())
        {
            AddCustomers(context, 2);
            await context.SaveChangesAsync();
        }

        Assert.Equal(0, _writer.Writes);
    }



    [Fact]
    public async Task Rolling_back_the_callers_transaction_removes_the_COPY_rows_with_the_data()
    {
        await using (var context = CreateContext())
        {
            await using var transaction = await context.Database.BeginTransactionAsync();
            AddCustomers(context, 3);
            await context.SaveChangesAsync();

            Assert.Equal(1, _writer.Writes);
            Assert.Equal(3, await context.Set<AuditHeader>().CountAsync());

            await transaction.RollbackAsync();
        }

        await using var verify = CreateContext();
        Assert.Equal(0, await verify.Customers.CountAsync());
        Assert.Equal(0, await verify.Set<AuditHeader>().CountAsync());
        Assert.Equal(0, await verify.Set<AuditDetail>().CountAsync());
    }



    [Fact]
    public void Rolling_back_the_callers_transaction_removes_the_COPY_rows_on_the_sync_path()
    {
        using (var context = CreateContext())
        {
            using var transaction = context.Database.BeginTransaction();
            AddCustomers(context, 3);
            context.SaveChanges();

            Assert.Equal(1, _writer.Writes);

            transaction.Rollback();
        }

        using var verify = CreateContext();
        Assert.Equal(0, verify.Customers.Count());
        Assert.Equal(0, verify.Set<AuditHeader>().Count());
        Assert.Equal(0, verify.Set<AuditDetail>().Count());
    }



    private TestDbContext CreateContext()
    {
        var options = new AuditOptions { BulkInsertRowThreshold = 3 };
        return new TestDbContext(_fixture.CreateContextOptions(), new StaticAuditUserProvider("copy-tests"), options, _writer);
    }



    private static void AddCustomers(TestDbContext context, int count)
    {
        for (var i = 0; i < count; i++)
        {
            context.Customers.Add(new Customer { Name = $"Customer{i}", Email = $"c{i}@example.com" });
        }
    }



    /// <summary>Passes every call to the real writer and counts the writes.</summary>
    private sealed class CountingBulkWriter : IAuditBulkWriter
    {
        private readonly IAuditBulkWriter _inner;



        public CountingBulkWriter(IAuditBulkWriter inner)
        {
            _inner = inner;
        }



        public int Writes { get; private set; }



        public bool CanHandle(DbContext context) => _inner.CanHandle(context);



        public void Write(DbContext context, IReadOnlyList<AuditHeader> headers)
        {
            Writes++;
            _inner.Write(context, headers);
        }



        public Task WriteAsync(DbContext context, IReadOnlyList<AuditHeader> headers, CancellationToken cancellationToken)
        {
            Writes++;
            return _inner.WriteAsync(context, headers, cancellationToken);
        }
    }
}
