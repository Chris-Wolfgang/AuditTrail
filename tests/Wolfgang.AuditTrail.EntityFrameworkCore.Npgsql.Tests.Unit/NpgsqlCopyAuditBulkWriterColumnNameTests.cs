using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Npgsql.Tests.Unit.TestSupport;
using Wolfgang.AuditTrail.Serializers;
using Xunit;

namespace Wolfgang.AuditTrail.Npgsql.Tests.Unit;

/// <summary>
/// The COPY column lists come from the context's EF model, so they follow a naming
/// convention or a <c>HasColumnName</c> override exactly as the EF insert path does (#589).
/// </summary>
public sealed class NpgsqlCopyAuditBulkWriterColumnNameTests
{
    private const string DefaultHeaderCommand =
        "COPY \"AuditHeader\" (\"HeaderId\", \"TransactionId\", \"Ordinal\", \"AuditedAtUtc\", \"UserId\", " +
        "\"OnBehalfOfUserId\", \"EntityType\", \"EntityTable\", \"EntityKey\", \"Operation\", \"OccurredAtUtc\") FROM STDIN (FORMAT BINARY)";

    private const string DefaultDetailCommand =
        "COPY \"AuditDetail\" (\"HeaderId\", \"ColumnName\", \"ValueText\", \"ValueType\") FROM STDIN (FORMAT BINARY)";

    private const string SnakeCaseHeaderCommand =
        "COPY \"AuditHeader\" (\"header_id\", \"transaction_id\", \"ordinal\", \"audited_at_utc\", \"user_id\", " +
        "\"on_behalf_of_user_id\", \"entity_type\", \"entity_table\", \"entity_key\", \"operation\", \"occurred_at_utc\") FROM STDIN (FORMAT BINARY)";

    private const string SnakeCaseDetailCommand =
        "COPY \"AuditDetail\" (\"header_id\", \"column_name\", \"value_text\", \"value_type\") FROM STDIN (FORMAT BINARY)";



    [Fact]
    public void Write_uses_the_default_column_names_of_the_model()
    {
        using var context = CreateContext(snakeCase: false);
        var factory = new FakeNpgsqlBinaryImporterFactory();

        new NpgsqlCopyAuditBulkWriter(factory).Write(context, [NewHeader()]);

        Assert.Equal([DefaultHeaderCommand, DefaultDetailCommand], factory.CopyCommands);
    }



    [Fact]
    public void Write_uses_the_column_names_the_model_maps_when_they_are_renamed()
    {
        using var context = CreateContext(snakeCase: true);
        var factory = new FakeNpgsqlBinaryImporterFactory();

        new NpgsqlCopyAuditBulkWriter(factory).Write(context, [NewHeader()]);

        Assert.Equal([SnakeCaseHeaderCommand, SnakeCaseDetailCommand], factory.CopyCommands);
    }



    [Fact]
    public async Task WriteAsync_uses_the_column_names_the_model_maps_when_they_are_renamed()
    {
        await using var context = CreateContext(snakeCase: true);
        var factory = new FakeNpgsqlBinaryImporterFactory();

        await new NpgsqlCopyAuditBulkWriter(factory).WriteAsync(context, [NewHeader()], CancellationToken.None);

        Assert.Equal([SnakeCaseHeaderCommand, SnakeCaseDetailCommand], factory.CopyCommands);
    }



    private static TestDbContext CreateContext(bool snakeCase)
    {
        var options = new DbContextOptionsBuilder<TestDbContext>()
            .UseNpgsql("Host=unused;Database=unused;Username=unused;Password=unused")
            .Options;
        var auditOptions = new AuditOptions
        {
            ValueSerializer = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };
        var userProvider = new StaticAuditUserProvider("unit-tests@example.com");

        return snakeCase
            ? new SnakeCaseColumnsDbContext(options, userProvider, auditOptions)
            : new TestDbContext(options, userProvider, auditOptions);
    }



    private static AuditHeader NewHeader()
    {
        var header = new AuditHeader
        {
            HeaderId = Guid.NewGuid(),
            TransactionId = Guid.NewGuid(),
            AuditedAtUtc = new DateTime(2026, 8, 27, 12, 0, 0, DateTimeKind.Utc),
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
    /// Renames every audit column the way <c>UseSnakeCaseNamingConvention()</c> would,
    /// through plain <c>HasColumnName</c> so the test needs no extra package.
    /// </summary>
    private sealed class SnakeCaseColumnsDbContext : TestDbContext
    {
        public SnakeCaseColumnsDbContext
        (
            DbContextOptions<TestDbContext> options,
            IAuditUserProvider userProvider,
            AuditOptions auditOptions
        )
            : base(options, userProvider, auditOptions)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            var header = modelBuilder.Entity<AuditHeader>();
            header.Property(h => h.HeaderId).HasColumnName("header_id");
            header.Property(h => h.TransactionId).HasColumnName("transaction_id");
            header.Property(h => h.Ordinal).HasColumnName("ordinal");
            header.Property(h => h.AuditedAtUtc).HasColumnName("audited_at_utc");
            header.Property(h => h.OccurredAtUtc).HasColumnName("occurred_at_utc");
            header.Property(h => h.UserId).HasColumnName("user_id");
            header.Property(h => h.OnBehalfOfUserId).HasColumnName("on_behalf_of_user_id");
            header.Property(h => h.EntityType).HasColumnName("entity_type");
            header.Property(h => h.EntityTable).HasColumnName("entity_table");
            header.Property(h => h.EntityKey).HasColumnName("entity_key");
            header.Property(h => h.Operation).HasColumnName("operation");

            var detail = modelBuilder.Entity<AuditDetail>();
            detail.Property(d => d.HeaderId).HasColumnName("header_id");
            detail.Property(d => d.ColumnName).HasColumnName("column_name");
            detail.Property(d => d.ValueText).HasColumnName("value_text");
            detail.Property(d => d.ValueType).HasColumnName("value_type");
        }
    }
}
