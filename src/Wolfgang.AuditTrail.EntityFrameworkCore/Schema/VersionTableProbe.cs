using System;
using System.Data;
using System.Data.Common;
using System.Globalization;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// Asks the database catalog whether the version table exists, instead of querying the
/// table and reading the error text. Error text is localized (a German SQL Server login
/// reports error 208 in German), and PostgreSQL's "does not exist" also covers a missing
/// role or database; a catalog query answers the question directly, and a connection,
/// login, role or database failure surfaces as the error it is.
/// </summary>
internal static class VersionTableProbe
{
    /// <summary>
    /// Returns <c>true</c> when the table <paramref name="table"/> exists in
    /// <paramref name="schema"/> (or the connection's default schema when
    /// <paramref name="schema"/> is <c>null</c>).
    /// </summary>
    public static async Task<bool> ExistsAsync
    (
        DbContext context,
        string table,
        string? schema,
        CancellationToken cancellationToken
    )
    {
        ArgumentNullException.ThrowIfNull(context);

        var database = context.Database;
        await database.OpenConnectionAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            var command = CreateCommand(context, table, schema);
            await using (command.ConfigureAwait(false))
            {
                var result = await command.ExecuteScalarAsync(cancellationToken).ConfigureAwait(false);
                return Convert.ToInt64(result, CultureInfo.InvariantCulture) > 0;
            }
        }
        finally
        {
            await database.CloseConnectionAsync().ConfigureAwait(false);
        }
    }



    /// <summary>Synchronous <see cref="ExistsAsync"/>, for the synchronous save path.</summary>
    public static bool Exists(DbContext context, string table, string? schema)
    {
        ArgumentNullException.ThrowIfNull(context);

        var database = context.Database;
        database.OpenConnection();
        try
        {
            using var command = CreateCommand(context, table, schema);
            var result = command.ExecuteScalar();
            return Convert.ToInt64(result, CultureInfo.InvariantCulture) > 0;
        }
        finally
        {
            database.CloseConnection();
        }
    }



    private static readonly CatalogQuery SqlServer = new
    (
        "SELECT COUNT(*) FROM sys.tables t JOIN sys.schemas s ON s.schema_id = t.schema_id " +
        "WHERE t.name = @p0 AND s.name = COALESCE(@p1, SCHEMA_NAME())",
        "@p0",
        "@p1"
    );

    private static readonly CatalogQuery PostgreSql = new
    (
        "SELECT COUNT(*) FROM pg_catalog.pg_tables " +
        "WHERE tablename = @p0 AND schemaname = COALESCE(CAST(@p1 AS text), current_schema())",
        "p0",
        "p1"
    );

    // A MySQL schema is a database. Pomelo does not create the table in another
    // database by default, so the table lives in the connection's database.
    private static readonly CatalogQuery MySql = new
    (
        "SELECT COUNT(*) FROM information_schema.tables WHERE table_name = @p0 AND table_schema = DATABASE()",
        "@p0",
        SchemaParameter: null
    );

    // SQLite has no schemas in the EF Core sense.
    private static readonly CatalogQuery Sqlite = new
    (
        "SELECT COUNT(*) FROM sqlite_master WHERE type = 'table' AND name = @p0",
        "@p0",
        SchemaParameter: null
    );

    // ODP.NET binds by position unless told otherwise; the markers appear in order.
    private static readonly CatalogQuery Oracle = new
    (
        "SELECT COUNT(*) FROM ALL_TABLES " +
        "WHERE TABLE_NAME = :p0 AND OWNER = COALESCE(:p1, SYS_CONTEXT('USERENV', 'CURRENT_SCHEMA'))",
        "p0",
        "p1"
    );

    // Db2 binds positional markers in order.
    private static readonly CatalogQuery Db2 = new
    (
        "SELECT COUNT(*) FROM SYSCAT.TABLES " +
        "WHERE TABNAME = ? AND TABSCHEMA = COALESCE(CAST(? AS VARCHAR(128)), CURRENT SCHEMA)",
        "p0",
        "p1"
    );

    // Any other relational provider: the SQL-standard catalog view.
    private static readonly CatalogQuery Standard = new
    (
        "SELECT COUNT(*) FROM information_schema.tables WHERE table_name = @p0 AND (@p1 IS NULL OR table_schema = @p1)",
        "@p0",
        "@p1"
    );



    /// <summary>
    /// The catalog query for <paramref name="providerName"/>, using the provider's own
    /// parameter markers. The first parameter is the table name; the second, when the
    /// query has one, is the schema, bound as <see cref="DBNull"/> to mean the
    /// connection's default schema.
    /// </summary>
    internal static CatalogQuery QueryFor(string? providerName)
    {
        providerName ??= string.Empty;

        bool Names(string fragment) => providerName.Contains(fragment, StringComparison.OrdinalIgnoreCase);

        if (Names("SqlServer"))
        {
            return SqlServer;
        }

        if (Names("Npgsql") || Names("PostgreSQL"))
        {
            return PostgreSql;
        }

        if (Names("MySql") || Names("MariaDb"))
        {
            return MySql;
        }

        if (Names("Sqlite"))
        {
            return Sqlite;
        }

        if (Names("Oracle"))
        {
            return Oracle;
        }

        return Names("Db2") || Names("IBM.") ? Db2 : Standard;
    }



    private static DbCommand CreateCommand(DbContext context, string table, string? schema)
    {
        var query    = QueryFor(context.Database.ProviderName);
        var command  = context.Database.GetDbConnection().CreateCommand();

        command.CommandText = query.Sql;
        command.Transaction = context.Database.CurrentTransaction?.GetDbTransaction();
        command.Parameters.Add(CreateParameter(command, query.TableParameter, table));
        if (query.SchemaParameter is not null)
        {
            command.Parameters.Add(CreateParameter(command, query.SchemaParameter, schema));
        }

        return command;
    }



    private static DbParameter CreateParameter(DbCommand command, string name, string? value)
    {
        var parameter = command.CreateParameter();
        parameter.ParameterName = name;
        parameter.DbType        = DbType.String;
        parameter.Value         = (object?)value ?? DBNull.Value;
        return parameter;
    }



    /// <summary>
    /// A provider's catalog query and the names of its parameters. <c>SchemaParameter</c>
    /// is <c>null</c> for a provider whose query takes no schema.
    /// </summary>
    internal sealed record CatalogQuery(string Sql, string TableParameter, string? SchemaParameter);
}
