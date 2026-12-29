#if NET8_0_OR_GREATER
using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Internal;

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// Audit tables that exist with no schema version recorded (#594): created before the
/// version table existed, by <c>EnsureCreated</c>, by the obsolete
/// <c>AuditSchemaInstaller</c>, or by the application's own EF migration.
/// </summary>
/// <remarks>
/// Version 1 is the only layout that predates the version table, so tables whose columns
/// are exactly version 1's are adopted as version 1 and upgraded from there. Any other
/// layout cannot be told apart safely (a later version that changed a column's length but
/// not its name looks the same), so the migrator stops and says what it found rather than
/// guessing.
/// </remarks>
internal static class UnversionedAuditTables
{
    // Columns a later schema version added to AuditHeader; version 1 has none of them.
    private static readonly string[] HeaderColumnsAddedAfterVersion1 =
    {
        nameof(AuditHeader.Ordinal),
        nameof(AuditHeader.OccurredAtUtc),
        nameof(AuditHeader.AuditSeq),
    };



    /// <summary>
    /// <c>false</c> when there are no audit tables (a fresh install), <c>true</c> when they
    /// have exactly version 1's columns.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// The audit tables exist but do not have version 1's columns.
    /// </exception>
    public static async Task<bool> AreVersion1Async(AuditMigrationsDbContext context, CancellationToken cancellationToken)
    {
        var header = TableOf(context, typeof(AuditHeader));
        var detail = TableOf(context, typeof(AuditDetail));

        var headerExists = await VersionTableProbe.ExistsAsync(context, header.Name, header.Schema, cancellationToken).ConfigureAwait(false);
        var detailExists = await VersionTableProbe.ExistsAsync(context, detail.Name, detail.Schema, cancellationToken).ConfigureAwait(false);
        if (!headerExists && !detailExists)
        {
            return false;
        }

        var expectedHeader = header.Columns.Except(HeaderColumnsAddedAfterVersion1, StringComparer.OrdinalIgnoreCase).ToList();
        var foundHeader = headerExists ? await ReadColumnsAsync(context, header, cancellationToken).ConfigureAwait(false) : new List<string>();
        var foundDetail = detailExists ? await ReadColumnsAsync(context, detail, cancellationToken).ConfigureAwait(false) : new List<string>();

        if (SameColumns(expectedHeader, foundHeader) && SameColumns(detail.Columns, foundDetail))
        {
            return true;
        }

        throw new InvalidOperationException
        (
            "The audit tables exist but no audit schema version is recorded, and their columns are not " +
            "version 1's, the only layout that predates version tracking, so the migrator cannot tell which " +
            "version they are. " +
            $"Expected {header.Name}: {Describe(expectedHeader)}; found: {Describe(foundHeader)}. " +
            $"Expected {detail.Name}: {Describe(detail.Columns)}; found: {Describe(foundDetail)}. " +
            "If the tables were created by this release (EnsureCreated or your own migration), they are already " +
            $"at version {AuditSchemaConstants.LatestSchemaVersion}: record that version in the " +
            $"{AuditSchemaConstants.VersionTableName} table (Id 1) instead of running the migrator over them."
        );
    }



    private static bool SameColumns(IReadOnlyCollection<string> expected, IReadOnlyCollection<string> found)
    {
        return expected.Count == found.Count
            && expected.All(column => found.Contains(column, StringComparer.OrdinalIgnoreCase));
    }



    private static string Describe(IEnumerable<string> columns)
    {
        var list = string.Join(", ", columns.OrderBy(c => c, StringComparer.OrdinalIgnoreCase));
        return list.Length == 0 ? "(no table)" : list;
    }



    private static AuditTable TableOf
    (
        AuditMigrationsDbContext context,
        [DynamicallyAccessedMembers(EntityTypeMembers.Required)] Type clrType
    )
    {
        var entityType = context.Model.FindEntityType(clrType)!;
        var name = entityType.GetTableName()!;
        var schema = entityType.GetSchema();
        var store = StoreObjectIdentifier.Table(name, schema);
        var columns = entityType
            .GetProperties()
            .Select(p => p.GetColumnName(store))
            .OfType<string>()
            .ToList();

        return new AuditTable(name, schema, columns);
    }



    // Reads the column names from an empty result, which every ADO.NET provider describes
    // the same way; no catalog query differs per provider.
    private static async Task<List<string>> ReadColumnsAsync
    (
        AuditMigrationsDbContext context,
        AuditTable table,
        CancellationToken cancellationToken
    )
    {
        var helper = context.GetService<ISqlGenerationHelper>();
        var database = context.Database;
        await database.OpenConnectionAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            var command = database.GetDbConnection().CreateCommand();
            await using (command.ConfigureAwait(false))
            {
#pragma warning disable S2077 // Identifiers come from the EF model, delimited by the provider; no user input. Identifiers cannot be parameterized.
                command.CommandText = "SELECT * FROM " + AuditSchemaVersionStore.Delimit(helper, table.Name, table.Schema) + " WHERE 1 = 0";
#pragma warning restore S2077
                command.Transaction = database.CurrentTransaction?.GetDbTransaction();

                var reader = await command.ExecuteReaderAsync(cancellationToken).ConfigureAwait(false);
                await using (reader.ConfigureAwait(false))
                {
                    return Enumerable.Range(0, reader.FieldCount).Select(reader.GetName).ToList();
                }
            }
        }
        finally
        {
            await database.CloseConnectionAsync().ConfigureAwait(false);
        }
    }



    private sealed record AuditTable(string Name, string? Schema, IReadOnlyList<string> Columns);
}
#endif
