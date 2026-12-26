using Microsoft.EntityFrameworkCore;
using NpgsqlTypes;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Npgsql.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Npgsql.Tests.Unit;



/// <summary>
/// The <see cref="NpgsqlDbType"/> each COPY column is written with, and that every importer
/// is disposed whether the write succeeds or fails (#613). A wrong type fails only on a real
/// server, so it is pinned here, against the column types the schema installs.
/// </summary>
public sealed class NpgsqlCopyAuditBulkWriterColumnTypeTests
{
    private static readonly NpgsqlDbType?[] HeaderTypes =
    {
        NpgsqlDbType.Uuid,        // HeaderId
        NpgsqlDbType.Uuid,        // TransactionId
        NpgsqlDbType.Integer,     // Ordinal
        NpgsqlDbType.TimestampTz, // AuditedAtUtc
        NpgsqlDbType.Text,        // UserId
        NpgsqlDbType.Text,        // OnBehalfOfUserId
        NpgsqlDbType.Text,        // EntityType
        NpgsqlDbType.Text,        // EntityTable
        NpgsqlDbType.Text,        // EntityKey
        NpgsqlDbType.Text,        // Operation
        NpgsqlDbType.TimestampTz, // OccurredAtUtc
    };

    private static readonly NpgsqlDbType?[] DetailTypes =
    {
        NpgsqlDbType.Uuid, // HeaderId
        NpgsqlDbType.Text, // ColumnName
        NpgsqlDbType.Text, // ValueText
        NpgsqlDbType.Text, // ValueType
    };



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task Every_header_and_detail_column_is_written_with_its_PostgreSQL_type(bool useAsync)
    {
        using var context = CreateContext();
        var factory = new FakeNpgsqlBinaryImporterFactory();

        var header = NewHeader("on-behalf", "Widget");
        header.OccurredAtUtc = new DateTime(2026, 12, 1, 8, 30, 0, DateTimeKind.Utc);

        await WriteAsync(new NpgsqlCopyAuditBulkWriter(factory), context, useAsync, header);

        Assert.Equal(HeaderTypes, Assert.Single(factory.CreatedImporters[0].Types));
        Assert.Equal(DetailTypes, Assert.Single(factory.CreatedImporters[1].Types));
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task Null_optional_values_are_written_as_null_without_a_type(bool useAsync)
    {
        using var context = CreateContext();
        var factory = new FakeNpgsqlBinaryImporterFactory();

        await WriteAsync(new NpgsqlCopyAuditBulkWriter(factory), context, useAsync, NewHeader(onBehalfOf: null, valueText: null));

        var headerTypes = Assert.Single(factory.CreatedImporters[0].Types);
        Assert.Null(headerTypes[5]);
        Assert.Null(headerTypes[10]);
        Assert.Null(Assert.Single(factory.CreatedImporters[1].Types)[2]);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task Both_importers_are_completed_and_disposed_after_a_successful_write(bool useAsync)
    {
        using var context = CreateContext();
        var factory = new FakeNpgsqlBinaryImporterFactory();

        await WriteAsync(new NpgsqlCopyAuditBulkWriter(factory), context, useAsync, NewHeader("on-behalf", "Widget"));

        Assert.Equal(2, factory.CreatedImporters.Count);
        Assert.All(factory.CreatedImporters, importer => Assert.True(importer.Completed && importer.Disposed));
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_write_that_throws_disposes_the_importer_without_completing_it_and_stops(bool useAsync)
    {
        using var context = CreateContext();
        var factory = new FakeNpgsqlBinaryImporterFactory { FailOnWrite = 3 };

        var exception = await Assert.ThrowsAsync<InvalidOperationException>
        (
            () => WriteAsync(new NpgsqlCopyAuditBulkWriter(factory), context, useAsync, NewHeader("on-behalf", "Widget"))
        );

        Assert.Equal("Injected write failure.", exception.Message);
        var importer = Assert.Single(factory.CreatedImporters);
        Assert.True(importer.Disposed);
        Assert.False(importer.Completed);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_set_OccurredAtUtc_is_written_last_as_a_timestamptz(bool useAsync)
    {
        using var context = CreateContext();
        var factory = new FakeNpgsqlBinaryImporterFactory();
        var occurred = new DateTime(2026, 12, 1, 8, 30, 0, DateTimeKind.Utc);
        var header = NewHeader("on-behalf", "Widget");
        header.OccurredAtUtc = occurred;

        await WriteAsync(new NpgsqlCopyAuditBulkWriter(factory), context, useAsync, header);

        var importer = factory.CreatedImporters[0];
        Assert.Equal(occurred, Assert.Single(importer.Rows)[10]);
        Assert.Equal(NpgsqlDbType.TimestampTz, Assert.Single(importer.Types)[10]);
    }



    private static Task WriteAsync(NpgsqlCopyAuditBulkWriter writer, DbContext context, bool useAsync, AuditHeader header)
    {
        if (useAsync)
        {
            return writer.WriteAsync(context, [header], CancellationToken.None);
        }

        writer.Write(context, [header]);
        return Task.CompletedTask;
    }



    private static TestDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<TestDbContext>()
            .UseNpgsql("Host=unused;Database=unused")
            .Options;
        return new TestDbContext(options, new StaticAuditUserProvider("unit-tests@example.com"), new AuditOptions());
    }



    private static AuditHeader NewHeader(string? onBehalfOf, string? valueText)
    {
        var header = new AuditHeader
        {
            HeaderId = Guid.NewGuid(),
            TransactionId = Guid.NewGuid(),
            AuditedAtUtc = new DateTime(2026, 12, 21, 12, 0, 0, DateTimeKind.Utc),
            UserId = "unit-tests@example.com",
            OnBehalfOfUserId = onBehalfOf,
            EntityType = "Customer",
            EntityTable = "Customers",
            EntityKey = "1",
            Operation = AuditOperation.Update,
        };
        header.Details.Add(new AuditDetail
        {
            HeaderId = header.HeaderId,
            ColumnName = "Name",
            ValueText = valueText,
            ValueType = "String",
        });
        return header;
    }
}
