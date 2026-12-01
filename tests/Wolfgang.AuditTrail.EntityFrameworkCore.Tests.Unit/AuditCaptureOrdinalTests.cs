using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// Pins <see cref="AuditHeader.Ordinal"/>: within one save, headers are numbered
/// 0, 1, 2, ... in the order the change tracker reported the audited entities,
/// entities that are not audited take no number, and the next save starts at 0
/// again. Covered for synchronous and asynchronous saves, on the tracked insert
/// path (read back from the database) and on the bulk-writer path (the headers
/// handed to the writer).
/// </summary>
public sealed class AuditCaptureOrdinalTests : IDisposable
{
    private readonly SqliteConnection _connection;
    private readonly StaticAuditUserProvider _userProvider = new("test-user");
    private readonly PipeDelimitedEntityKeySerializer _keySerializer = new();



    public AuditCaptureOrdinalTests()
    {
        _connection = new SqliteConnection("Filename=:memory:");
        _connection.Open();

        using var seed = CreateContext(NewOptions(threshold: null), bulkWriter: null);
        seed.Database.EnsureCreated();
    }



    public void Dispose() => _connection.Dispose();



    private static AuditOptions NewOptions(int? threshold) => new()
    {
        BulkInsertRowThreshold = threshold,
        ValueSerializer        = new StringAuditValueSerializer(),
        EntityKeySerializer    = new PipeDelimitedEntityKeySerializer(),
    };



    private TestDbContext CreateContext(AuditOptions options, IAuditBulkWriter? bulkWriter)
    {
        var builder = new DbContextOptionsBuilder<TestDbContext>().UseSqlite(_connection);
        return new TestDbContext(builder.Options, _userProvider, options, bulkWriter);
    }



    /// <summary>
    /// Adds five entities, one of them a <see cref="NotAuditedAttribute"/> type,
    /// interleaved so a skipped entity sits between audited ones.
    /// </summary>
    private static void AddMixedBatch(TestDbContext context)
    {
        context.Customers.Add(new Customer { Name = "A", Email = "a@x.com" });
        context.CacheEntries.Add(new CacheEntry { Payload = "not audited" });
        context.OrderLines.Add(new OrderLine { OrderId = 1, LineNumber = 1, Description = "first" });
        context.Customers.Add(new Customer { Name = "B", Email = "b@x.com" });
        context.OrderLines.Add(new OrderLine { OrderId = 1, LineNumber = 2, Description = "second" });
    }



    /// <summary>The audited entries, in the order the change tracker reports them.</summary>
    private static List<EntityEntry> AuditedEntries(TestDbContext context)
    {
        return context.ChangeTracker
            .Entries()
            .Where(e => e.Entity is not CacheEntry && e.Entity is not AuditHeader && e.Entity is not AuditDetail)
            .ToList();
    }



    /// <summary>(entity type, serialized key) for each entry, read after the save assigned keys.</summary>
    private List<(string Type, string Key)> Identities(IEnumerable<EntityEntry> entries)
    {
        return entries
            .Select
            (
                e =>
                (
                    e.Metadata.ClrType.FullName!,
                    _keySerializer.Serialize
                    (
                        e.Metadata.FindPrimaryKey()!.Properties
                            .Select(p => e.Property(p.Name).CurrentValue)
                            .ToList()
                    )
                )
            )
            .ToList();
    }



    private static List<(string Type, string Key)> InOrdinalOrder(IEnumerable<AuditHeader> headers)
    {
        return headers
            .OrderBy(h => h.Ordinal)
            .Select(h => (h.EntityType, h.EntityKey))
            .ToList();
    }



    private static async Task SaveAsync(TestDbContext context, bool useAsync)
    {
        if (useAsync)
        {
            await context.SaveChangesAsync();
        }
        else
        {
            context.SaveChanges();
        }
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task SaveChanges_numbers_headers_contiguously_in_change_tracker_order_skipping_unaudited_entities(bool useAsync)
    {
        var options = NewOptions(threshold: null);

        List<(string Type, string Key)> expected;
        await using (var context = CreateContext(options, bulkWriter: null))
        {
            AddMixedBatch(context);
            var entries = AuditedEntries(context);

            await SaveAsync(context, useAsync);

            expected = Identities(entries);
        }

        await using var verify = CreateContext(options, bulkWriter: null);
        var headers = await verify.Set<AuditHeader>().AsNoTracking().ToListAsync();

        Assert.Equal
        (
            Enumerable.Range(0, expected.Count),
            headers.Select(h => h.Ordinal).OrderBy(o => o)
        );
        Assert.Equal(expected, InOrdinalOrder(headers));
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task SaveChanges_when_called_again_restarts_the_ordinal_at_zero(bool useAsync)
    {
        var options = NewOptions(threshold: null);

        await using (var context = CreateContext(options, bulkWriter: null))
        {
            AddMixedBatch(context);
            await SaveAsync(context, useAsync);

            var customer = await context.Customers.SingleAsync(c => c.Name == "A");
            customer.Email = "a2@x.com";
            context.OrderLines.Remove(await context.OrderLines.SingleAsync(o => o.LineNumber == 2));
            await SaveAsync(context, useAsync);
        }

        await using var verify = CreateContext(options, bulkWriter: null);
        var transactions = (await verify.Set<AuditHeader>().AsNoTracking().ToListAsync())
            .GroupBy(h => h.TransactionId)
            .Select(g => g.Select(h => h.Ordinal).OrderBy(o => o).ToList())
            .OrderByDescending(o => o.Count)
            .ToList();

        Assert.Equal(2, transactions.Count);
        Assert.Equal(new[] { 0, 1, 2, 3 }, transactions[0]);
        Assert.Equal(new[] { 0, 1 }, transactions[1]);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task SaveChanges_on_the_bulk_path_hands_the_writer_contiguous_ordinals_in_change_tracker_order(bool useAsync)
    {
        var options = NewOptions(threshold: 1);
        var writer = new RecordingBulkWriter();

        await using var context = CreateContext(options, writer);
        AddMixedBatch(context);
        var entries = AuditedEntries(context);

        await SaveAsync(context, useAsync);

        Assert.Equal(1, useAsync ? writer.WriteAsyncCallCount : writer.WriteCallCount);
        var headers = Assert.IsAssignableFrom<IReadOnlyList<AuditHeader>>(writer.LastHeaders);

        Assert.Equal
        (
            Enumerable.Range(0, headers.Count),
            headers.Select(h => h.Ordinal)
        );
        Assert.Equal(Identities(entries), InOrdinalOrder(headers));
    }



    private sealed class RecordingBulkWriter : IAuditBulkWriter
    {
        public int WriteCallCount { get; private set; }

        public int WriteAsyncCallCount { get; private set; }

        public IReadOnlyList<AuditHeader>? LastHeaders { get; private set; }

        public bool CanHandle(DbContext context) => true;

        public void Write(DbContext context, IReadOnlyList<AuditHeader> headers)
        {
            WriteCallCount++;
            LastHeaders = headers;
        }

        public Task WriteAsync(DbContext context, IReadOnlyList<AuditHeader> headers, CancellationToken cancellationToken)
        {
            WriteAsyncCallCount++;
            LastHeaders = headers;
            return Task.CompletedTask;
        }
    }
}
