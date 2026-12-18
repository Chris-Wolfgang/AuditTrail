using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Npgsql.Tests.Unit.TestSupport;
using Wolfgang.AuditTrail.Serializers;
using Xunit;

namespace Wolfgang.AuditTrail.Npgsql.Tests.Unit;

/// <summary>
/// A schema or table name may contain a double quote in PostgreSQL. The COPY
/// statement must escape it by doubling, as EF's own SQL does (#590).
/// </summary>
public sealed class NpgsqlCopyAuditBulkWriterIdentifierQuotingTests
{
    [Fact]
    public void Write_doubles_a_double_quote_inside_the_schema_and_table_names()
    {
        var options = new DbContextOptionsBuilder<TestDbContext>()
            .UseNpgsql("Host=unused;Database=unused")
            .Options;
        var auditOptions = new AuditOptions
        {
            Schema = "audit\"s",
            HeaderTableName = "Audit\"Header",
            DetailTableName = "Audit\"Detail",
            ValueSerializer = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };
        using var context = new QuotedNamesDbContext(options, new StaticAuditUserProvider("unit-tests@example.com"), auditOptions);
        var factory = new FakeNpgsqlBinaryImporterFactory();

        new NpgsqlCopyAuditBulkWriter(factory).Write(context, [NewHeader()]);

        Assert.StartsWith("COPY \"audit\"\"s\".\"Audit\"\"Header\" (", factory.CopyCommands[0], StringComparison.Ordinal);
        Assert.StartsWith("COPY \"audit\"\"s\".\"Audit\"\"Detail\" (", factory.CopyCommands[1], StringComparison.Ordinal);
    }



    private static AuditHeader NewHeader()
    {
        var header = new AuditHeader
        {
            HeaderId = Guid.NewGuid(),
            TransactionId = Guid.NewGuid(),
            AuditedAtUtc = new DateTime(2026, 12, 18, 12, 0, 0, DateTimeKind.Utc),
            UserId = "unit-tests@example.com",
            EntityType = "Customer",
            EntityTable = "Customers",
            EntityKey = "1",
            Operation = AuditOperation.Insert,
        };
        header.Details.Add(new AuditDetail
        {
            HeaderId = header.HeaderId,
            ColumnName = "Name",
            ValueText = "Widget",
            ValueType = "String",
        });
        return header;
    }



    /// <summary>
    /// Its own type, so EF builds (and caches) a model with these table names rather
    /// than reusing the model of another <see cref="TestDbContext"/>.
    /// </summary>
    private sealed class QuotedNamesDbContext
    (
        DbContextOptions<TestDbContext> options,
        IAuditUserProvider userProvider,
        AuditOptions auditOptions
    ) : TestDbContext(options, userProvider, auditOptions);
}
