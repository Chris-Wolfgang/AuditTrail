using System;
using System.Data.Common;
using System.Globalization;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Storage;

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// Reads and writes the single row in <c>__AuditSchemaVersion</c> that records
/// the installed audit-schema version. Whether the table exists is a per-provider
/// catalog query (<see cref="VersionTableProbe"/>). The version is then read with a raw
/// command whose identifiers the provider delimits, not with LINQ: EF Core aliases the
/// table by the first letter of its name, <c>_</c>, and Db2 rejects that bare alias
/// (SQL0007N).
/// </summary>
internal static class AuditSchemaVersionStore
{
    /// <summary>The primary key of the single version row.</summary>
    public const int VersionRowId = 1;



    /// <summary>
    /// Returns the installed schema version, or <c>0</c> if the version table
    /// does not exist (fresh database) or has no row.
    /// </summary>
    public static async Task<int> ReadInstalledVersionAsync
    (
        AuditMigrationsDbContext context,
        CancellationToken cancellationToken
    )
    {
        return await ReadInstalledVersionOrNullAsync(context, cancellationToken).ConfigureAwait(false) ?? 0;
    }



    /// <summary>
    /// Returns the installed schema version, <c>0</c> if the version table exists but
    /// has no row, or <c>null</c> if the version table does not exist.
    /// </summary>
    /// <remarks>
    /// Whether the table exists is asked of the database catalog
    /// (<see cref="VersionTableProbe"/>), not read from the error a query of the missing
    /// table raises: that text is localized and, on PostgreSQL, also covers a missing role
    /// or database. A connection, login, role or database failure therefore propagates
    /// instead of being taken for a fresh install.
    /// </remarks>
    public static async Task<int?> ReadInstalledVersionOrNullAsync
    (
        AuditMigrationsDbContext context,
        CancellationToken cancellationToken
    )
    {
        ArgumentNullException.ThrowIfNull(context);

        var (table, schema) = VersionTable(context);
        if (!await VersionTableProbe.ExistsAsync(context, table, schema, cancellationToken).ConfigureAwait(false))
        {
            return null;
        }

        // The table exists, so any error from here on (permissions, a dropped
        // connection) is a real failure and propagates.
        var database = context.Database;
        await database.OpenConnectionAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            using var command = CreateReadCommand(context);
            return ToVersion(await command.ExecuteScalarAsync(cancellationToken).ConfigureAwait(false));
        }
        finally
        {
            await database.CloseConnectionAsync().ConfigureAwait(false);
        }
    }



    /// <summary>
    /// Synchronous <see cref="ReadInstalledVersionOrNullAsync"/>, for the synchronous
    /// <c>SaveChanges</c> path.
    /// </summary>
    public static int? ReadInstalledVersionOrNull(AuditMigrationsDbContext context)
    {
        ArgumentNullException.ThrowIfNull(context);

        var (table, schema) = VersionTable(context);
        if (!VersionTableProbe.Exists(context, table, schema))
        {
            return null;
        }

        var database = context.Database;
        database.OpenConnection();
        try
        {
            using var command = CreateReadCommand(context);
            return ToVersion(command.ExecuteScalar());
        }
        finally
        {
            database.CloseConnection();
        }
    }



    /// <summary>
    /// The command that reads the highest recorded version: <c>SELECT MAX(Version)</c>
    /// over the version table, with the table, schema and column named as the model maps
    /// them and delimited by the provider. It joins the context's current transaction.
    /// </summary>
    private static DbCommand CreateReadCommand(AuditMigrationsDbContext context)
    {
        var entityType = context.Model.FindEntityType(typeof(AuditSchemaVersion))!;
        var table      = entityType.GetTableName()!;
        var schema     = entityType.GetSchema();
        var column     = entityType.FindProperty(nameof(AuditSchemaVersion.Version))!
            .GetColumnName(StoreObjectIdentifier.Table(table, schema))!;
        var helper     = context.GetService<ISqlGenerationHelper>();

        var command = context.Database.GetDbConnection().CreateCommand();
#pragma warning disable S2077 // Identifiers come from the EF model, delimited by the provider's ISqlGenerationHelper or SQL-standard quotes; no user input. Identifiers cannot be parameterized.
        command.CommandText = "SELECT MAX(" + Delimit(helper, column) + ") FROM " + Delimit(helper, table, schema);
#pragma warning restore S2077
        command.Transaction = context.Database.CurrentTransaction?.GetDbTransaction();
        return command;
    }



    /// <summary>
    /// <paramref name="identifier"/> delimited by the provider, or in SQL-standard double
    /// quotes when the provider leaves it bare. IBM's Db2 provider does not delimit, and
    /// the default name <c>__AuditSchemaVersion</c> is only valid on Db2 as a delimited
    /// identifier: bare, Db2 reads the leading underscores as a conditional-compilation
    /// directive (SQL20521N).
    /// </summary>
    internal static string Delimit(ISqlGenerationHelper helper, string identifier)
    {
        var delimited = helper.DelimitIdentifier(identifier);
        return IsBare(delimited, identifier) ? Quote(identifier) : delimited;
    }



    /// <summary>
    /// The table <paramref name="table"/> in <paramref name="schema"/>, named as the
    /// provider names it: a provider without schemas (SQLite) leaves the schema out. For
    /// a provider that leaves identifiers bare, both parts go in SQL-standard double
    /// quotes, as <see cref="Delimit(ISqlGenerationHelper, string)"/> does.
    /// </summary>
    internal static string Delimit(ISqlGenerationHelper helper, string table, string? schema)
    {
        if (!IsBare(helper.DelimitIdentifier(table), table))
        {
            return helper.DelimitIdentifier(table, schema);
        }

        return schema is null ? Quote(table) : Quote(schema) + "." + Quote(table);
    }



    private static bool IsBare(string delimited, string identifier)
        => string.Equals(delimited, identifier, StringComparison.Ordinal);



    private static string Quote(string identifier)
        => "\"" + identifier.Replace("\"", "\"\"", StringComparison.Ordinal) + "\"";



    /// <summary><c>0</c> for an empty table (<c>MAX</c> over no rows is <c>NULL</c>), else the version.</summary>
    private static int ToVersion(object? value)
    {
        return value is DBNull ? 0 : Convert.ToInt32(value, CultureInfo.InvariantCulture);
    }



    /// <summary>The version table's name and schema, as the model maps them.</summary>
    private static (string Table, string? Schema) VersionTable(AuditMigrationsDbContext context)
    {
        var entityType = context.Model.FindEntityType(typeof(AuditSchemaVersion))!;
        return (entityType.GetTableName()!, entityType.GetSchema());
    }



    /// <summary>
    /// Upserts the version row to <paramref name="version"/>. The migrator writes the
    /// row through a generated command instead, so its dry-run script carries it; this
    /// stays for tests that stamp a version directly.
    /// </summary>
    public static async Task UpsertInstalledVersionAsync
    (
        AuditMigrationsDbContext context,
        int version,
        CancellationToken cancellationToken
    )
    {
        ArgumentNullException.ThrowIfNull(context);

        var existing = await context.Set<AuditSchemaVersion>()
            .FirstOrDefaultAsync(cancellationToken)
            .ConfigureAwait(false);

        if (existing is null)
        {
            // VSTHRD103: DbSet.Add is the recommended API. EF Core's AddAsync exists
            // only to support special value generators (HiLo / sequences) and is not
            // recommended for normal use — Add does not block. Suppress the false positive.
#pragma warning disable VSTHRD103
            context.Set<AuditSchemaVersion>().Add(new AuditSchemaVersion
            {
                Id      = VersionRowId,
                Version = version,
            });
#pragma warning restore VSTHRD103
        }
        else
        {
            existing.Version = version;
        }

        await context.SaveChangesAsync(cancellationToken).ConfigureAwait(false);
    }
}
