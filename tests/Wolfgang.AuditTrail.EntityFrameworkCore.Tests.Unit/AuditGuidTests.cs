using System;
using System.Globalization;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Internal;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// The default <c>HeaderId</c> / <c>TransactionId</c> generator is time-ordered GUID v7 (#569).
/// Checked through the string form, which reads the same on every target framework.
/// </summary>
public sealed class AuditGuidTests
{
    private static readonly DateTimeOffset Moment = new(2026, 12, 21, 23, 15, 30, 123, TimeSpan.Zero);



    [Fact]
    public void A_v7_value_carries_the_timestamp_version_and_variant()
    {
        var value = AuditGuid.CreateVersion7(Moment).ToString("N");

        Assert.Equal
        (
            (Moment.ToUnixTimeMilliseconds().ToString("x12", CultureInfo.InvariantCulture), '7', true),
            (value[..12], value[12], "89ab".Contains(value[16], StringComparison.Ordinal))
        );
    }



    [Fact]
    public void Values_made_later_sort_after_earlier_ones()
    {
        var values = Enumerable
            .Range(0, 50)
            .Select(i => AuditGuid.CreateVersion7(Moment.AddMilliseconds(i)).ToString())
            .ToList();

        Assert.Equal(values, values.OrderBy(v => v, StringComparer.Ordinal).ToList());
    }



    [Fact]
    public void Values_made_in_the_same_millisecond_are_still_unique()
    {
        var values = Enumerable.Range(0, 1000).Select(_ => AuditGuid.CreateVersion7(Moment)).ToHashSet();

        Assert.Equal(1000, values.Count);
    }



    [Fact]
    public void A_timestamp_before_the_Unix_epoch_is_rejected()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => AuditGuid.CreateVersion7(DateTimeOffset.UnixEpoch.AddMilliseconds(-1)));
    }



    [Fact]
    public void The_generator_stamps_each_value_with_the_time_provider_clock()
    {
        var generate = AuditGuid.Version7(new FixedTimeProvider(Moment));

        Assert.StartsWith(Moment.ToUnixTimeMilliseconds().ToString("x12", CultureInfo.InvariantCulture), generate().ToString("N"), StringComparison.Ordinal);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task With_no_guid_provider_both_save_paths_write_v7_ids_from_the_time_provider(bool interceptor)
    {
        var auditOptions = new AuditOptions
        {
            ValueSerializer = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };
        var userProvider = new StaticAuditUserProvider("test-user");
        var clock = new FixedTimeProvider(Moment);

        await using var connection = new SqliteConnection("Filename=:memory:");
        await connection.OpenAsync();
        var options = new DbContextOptionsBuilder<TestDbContext>().UseSqlite(connection).Options;
        await using (var seed = new TestDbContext(options, userProvider, auditOptions))
        {
            await seed.Database.EnsureCreatedAsync();
        }

        if (interceptor)
        {
            var interceptorOptions = new DbContextOptionsBuilder<InterceptorTestDbContext>()
                .UseSqlite(connection)
                .AddInterceptors(new AuditSaveChangesInterceptor(userProvider, auditOptions, bulkWriter: null, clock, guidProvider: null))
                .Options;
            await using var context = new InterceptorTestDbContext(interceptorOptions, auditOptions);
            context.Customers.Add(new Customer { Name = "Alice" });
            await context.SaveChangesAsync();
        }
        else
        {
            await using var context = new TestDbContext(options, userProvider, auditOptions, clock, guidProvider: null);
            context.Customers.Add(new Customer { Name = "Alice" });
            await context.SaveChangesAsync();
        }

        await using var verify = new TestDbContext(options, userProvider, auditOptions);
        var header = await verify.Set<AuditHeader>().SingleAsync();
        var prefix = Moment.ToUnixTimeMilliseconds().ToString("x12", CultureInfo.InvariantCulture);
        Assert.Equal
        (
            (prefix, '7', prefix, '7'),
            (header.HeaderId.ToString("N")[..12], header.HeaderId.ToString("N")[12], header.TransactionId.ToString("N")[..12], header.TransactionId.ToString("N")[12])
        );
    }



    private sealed class FixedTimeProvider : TimeProvider
    {
        private readonly DateTimeOffset _now;



        public FixedTimeProvider(DateTimeOffset now) => _now = now;



        public override DateTimeOffset GetUtcNow() => _now;
    }
}
