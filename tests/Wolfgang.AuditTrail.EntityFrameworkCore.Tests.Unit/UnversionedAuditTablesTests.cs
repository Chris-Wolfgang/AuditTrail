#if NET8_0_OR_GREATER
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Schema;
using Wolfgang.AuditTrail.Serializers;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// #594: audit tables that exist with no schema version recorded. Tables with exactly
/// version 1's columns are adopted as version 1 and upgraded; any other layout stops the
/// migrator with an explanation instead of failing on CREATE TABLE.
/// </summary>
public sealed class UnversionedAuditTablesTests : IDisposable
{
    private readonly SqliteConnection _connection = new("DataSource=:memory:");

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };



    public UnversionedAuditTablesTests()
    {
        _connection.Open();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task Version_1_tables_with_no_version_recorded_are_upgraded_and_keep_their_rows(bool emptyVersionTable)
    {
        await CreateVersion1TablesAsync(keepEmptyVersionTable: emptyVersionTable);
        var header = Guid.NewGuid();
        await ExecuteAsync
        (
            "INSERT INTO \"AuditHeader\" (\"HeaderId\", \"TransactionId\", \"AuditedAtUtc\", \"UserId\", " +
            "\"EntityType\", \"EntityTable\", \"EntityKey\", \"Operation\") VALUES " +
            $"('{header.ToString().ToUpperInvariant()}', '{Guid.NewGuid().ToString().ToUpperInvariant()}', '2025-01-01 00:00:00', 'old', 'Order', 'Orders', '1', 'I');"
        );

        await using (var context = CreateContext())
        {
            await AuditSchemaMigrator.RunAsync(context, dryRun: false, CancellationToken.None);
        }

        await using var verify = CreateContext();
        var row = await verify.Set<AuditHeader>().AsNoTracking().SingleAsync();
        Assert.Equal
        (
            (AuditSchemaConstants.LatestSchemaVersion, header, 0, (DateTime?)null),
            ((await verify.Set<AuditSchemaVersion>().AsNoTracking().SingleAsync()).Version, row.HeaderId, row.Ordinal, row.OccurredAtUtc)
        );
    }



    [Fact]
    public async Task A_dry_run_over_version_1_tables_creates_the_version_table_and_upgrades_from_version_1()
    {
        await CreateVersion1TablesAsync(keepEmptyVersionTable: false);

        string script;
        await using (var context = CreateContext())
        {
            script = await AuditSchemaMigrator.RunAsync(context, dryRun: true, CancellationToken.None);
        }

        Assert.Contains($"CREATE TABLE \"{AuditSchemaConstants.VersionTableName}\"", script, StringComparison.Ordinal);
        Assert.Contains("ADD \"Ordinal\"", script, StringComparison.Ordinal);
        Assert.DoesNotContain("CREATE TABLE \"AuditHeader\"", script, StringComparison.Ordinal);
        Assert.DoesNotContain(nameof(AuditHeader.Ordinal), await ColumnsAsync("AuditHeader"));
    }



    [Fact]
    public async Task Tables_already_at_the_current_layout_with_no_version_stop_the_migrator_with_an_explanation()
    {
        await using (var create = CreateContext())
        {
            await create.Database.EnsureCreatedAsync();
        }

        await ExecuteAsync($"DROP TABLE \"{AuditSchemaConstants.VersionTableName}\";");

        await using var context = CreateContext();
        var error = await Assert.ThrowsAsync<InvalidOperationException>(() => AuditSchemaMigrator.RunAsync(context, dryRun: false, CancellationToken.None));

        Assert.Contains("version 1", error.Message, StringComparison.Ordinal);
        Assert.Contains($"at version {AuditSchemaConstants.LatestSchemaVersion}", error.Message, StringComparison.Ordinal);
        Assert.Contains(nameof(AuditHeader.OccurredAtUtc), error.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task A_header_table_without_its_detail_table_stops_the_migrator()
    {
        await CreateVersion1TablesAsync(keepEmptyVersionTable: false);
        await ExecuteAsync("DROP TABLE \"AuditDetail\";");

        await using var context = CreateContext();
        var error = await Assert.ThrowsAsync<InvalidOperationException>(() => AuditSchemaMigrator.RunAsync(context, dryRun: false, CancellationToken.None));

        Assert.Contains("found: (no table)", error.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task A_detail_table_without_its_header_table_stops_the_migrator()
    {
        await CreateVersion1TablesAsync(keepEmptyVersionTable: false);
        await ExecuteAsync("DROP TABLE \"AuditDetail\"; DROP TABLE \"AuditHeader\"; CREATE TABLE \"AuditDetail\" (\"DetailId\" TEXT);");

        await using var context = CreateContext();
        var error = await Assert.ThrowsAsync<InvalidOperationException>(() => AuditSchemaMigrator.RunAsync(context, dryRun: false, CancellationToken.None));

        Assert.Contains("found: DetailId", error.Message, StringComparison.Ordinal);
    }



    // The current layout less what versions 2 to 4 added: no Ordinal column (nor its
    // index), no OccurredAtUtc, and no version table unless asked for an empty one.
    private async Task CreateVersion1TablesAsync(bool keepEmptyVersionTable)
    {
        await using (var create = CreateContext())
        {
            await create.Database.EnsureCreatedAsync();
        }

        var ordinalIndexes = new List<string>();
        await using (var command = _connection.CreateCommand())
        {
            command.CommandText = "SELECT name FROM sqlite_master WHERE type = 'index' AND (sql LIKE '%Ordinal%' OR sql LIKE '%AuditSeq%')";
            await using var reader = await command.ExecuteReaderAsync();
            while (await reader.ReadAsync())
            {
                ordinalIndexes.Add(reader.GetString(0));
            }
        }

        var versionTable = keepEmptyVersionTable
            ? string.Empty
            : $"DROP TABLE \"{AuditSchemaConstants.VersionTableName}\";";

        await ExecuteAsync
        (
            string.Concat(ordinalIndexes.Select(i => $"DROP INDEX \"{i}\";")) +
            "ALTER TABLE \"AuditHeader\" DROP COLUMN \"Ordinal\";" +
            "ALTER TABLE \"AuditHeader\" DROP COLUMN \"OccurredAtUtc\";" +
            "ALTER TABLE \"AuditHeader\" DROP COLUMN \"AuditSeq\";" +
            versionTable
        );
    }



    private async Task<List<string>> ColumnsAsync(string table)
    {
        var columns = new List<string>();
        await using var command = _connection.CreateCommand();
        command.CommandText = $"PRAGMA table_info(\"{table}\")";
        await using var reader = await command.ExecuteReaderAsync();
        while (await reader.ReadAsync())
        {
            columns.Add(reader.GetString(1));
        }

        return columns;
    }



    private async Task ExecuteAsync(string sql)
    {
        await using var command = _connection.CreateCommand();
        command.CommandText = sql;
        await command.ExecuteNonQueryAsync(CancellationToken.None);
    }



    private AuditMigrationsDbContext CreateContext() =>
        new(new DbContextOptionsBuilder<AuditMigrationsDbContext>().UseSqlite(_connection).Options, _options);
}
#endif
