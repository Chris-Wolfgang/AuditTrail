using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;
using Npgsql;
using NpgsqlTypes;
using Wolfgang.AuditTrail.Entities;

namespace Wolfgang.AuditTrail.Npgsql;

/// <summary>
/// <see cref="IAuditBulkWriter"/> implementation that writes <see cref="AuditHeader"/> /
/// <see cref="AuditDetail"/> rows via PostgreSQL's binary <c>COPY</c> protocol
/// (<see cref="NpgsqlConnection.BeginBinaryImportAsync(string, System.Threading.CancellationToken)"/>),
/// bypassing EF Core's per-entity insert for large audit batches.
/// </summary>
/// <remarks>
/// Writes over the <see cref="DbContext"/>'s own connection, so the copy participates
/// in whatever transaction <c>SaveChanges</c>/<c>SaveChangesAsync</c> already has open
/// — no separate transaction is started or committed here. Table and schema names are
/// read from the context's own EF model (via <see cref="RelationalEntityTypeExtensions.GetTableName"/> /
/// <see cref="RelationalEntityTypeExtensions.GetSchema"/>) rather than a duplicated
/// configuration surface, so a consumer's <c>AuditOptions.HeaderTableName</c> /
/// <c>DetailTableName</c> / <c>Schema</c> customization is honored automatically.
/// </remarks>
public sealed class NpgsqlCopyAuditBulkWriter : IAuditBulkWriter
{
    // Properties in the order WriteHeaderRow / WriteDetailRow write them. The column
    // names are read from the context's EF model (GetCopyCommand), so a naming
    // convention (e.g. UseSnakeCaseNamingConvention) or a HasColumnName override that
    // the EF insert path honors is honored by COPY too.
    private static readonly string[] HeaderProperties =
    [
        nameof(AuditHeader.HeaderId),
        nameof(AuditHeader.TransactionId),
        nameof(AuditHeader.Ordinal),
        nameof(AuditHeader.AuditedAtUtc),
        nameof(AuditHeader.UserId),
        nameof(AuditHeader.OnBehalfOfUserId),
        nameof(AuditHeader.EntityType),
        nameof(AuditHeader.EntityTable),
        nameof(AuditHeader.EntityKey),
        nameof(AuditHeader.Operation),

        // Last, so adding it (schema version 4) left every earlier column's position alone.
        nameof(AuditHeader.OccurredAtUtc),
    ];

    // DetailId is intentionally excluded from the column list -- it's a DB-generated
    // identity column (ValueGeneratedOnAdd), and COPY leaves any column absent from
    // the target list to its default/identity generator.
    private static readonly string[] DetailProperties =
    [
        nameof(AuditDetail.HeaderId),
        nameof(AuditDetail.ColumnName),
        nameof(AuditDetail.ValueText),
        nameof(AuditDetail.ValueType),
    ];

    private readonly INpgsqlBinaryImporterFactory _importerFactory;



    /// <summary>
    /// Initializes a new <see cref="NpgsqlCopyAuditBulkWriter"/>.
    /// </summary>
    public NpgsqlCopyAuditBulkWriter() : this(new NpgsqlBinaryImporterFactory())
    {
    }



    // Test-only injection seam -- see NpgsqlBinaryImporterWrapper/NpgsqlBinaryImporterFactory's
    // [ExcludeFromCodeCoverage] doc comments for why the real Npgsql-facing implementations
    // aren't unit-tested directly.
    internal NpgsqlCopyAuditBulkWriter(INpgsqlBinaryImporterFactory importerFactory)
    {
        _importerFactory = importerFactory;
    }



    /// <inheritdoc />
    public bool CanHandle(DbContext context)
    {
        ArgumentNullException.ThrowIfNull(context);

        // The COPY runs on the NpgsqlConnection itself, so a connection that only wraps one
        // (a profiler or a resilience wrapper) is left to the EF insert path.
        return context.Database.ProviderName?.Contains("Npgsql", StringComparison.OrdinalIgnoreCase) == true
            && context.Database.GetDbConnection() is NpgsqlConnection;
    }



    /// <inheritdoc />
    public void Write(DbContext context, IReadOnlyList<AuditHeader> headers)
    {
        ArgumentNullException.ThrowIfNull(context);
        ArgumentNullException.ThrowIfNull(headers);

        if (headers.Count == 0)
        {
            return;
        }

        var connection = (NpgsqlConnection)context.Database.GetDbConnection();

        using (var writer = _importerFactory.BeginBinaryImport(connection, GetCopyCommand<AuditHeader>(context, HeaderProperties)))
        {
            foreach (var header in headers)
            {
                writer.StartRow();
                WriteHeaderRow(writer, header);
            }

            writer.Complete();
        }

        using (var writer = _importerFactory.BeginBinaryImport(connection, GetCopyCommand<AuditDetail>(context, DetailProperties)))
        {
            foreach (var header in headers)
            {
                foreach (var detail in header.Details)
                {
                    writer.StartRow();
                    WriteDetailRow(writer, detail);
                }
            }

            writer.Complete();
        }
    }



    /// <inheritdoc />
    public async Task WriteAsync(DbContext context, IReadOnlyList<AuditHeader> headers, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(context);
        ArgumentNullException.ThrowIfNull(headers);

        if (headers.Count == 0)
        {
            return;
        }

        var connection = (NpgsqlConnection)context.Database.GetDbConnection();

        // MA0004 false-positive on `await using var` -- the disposal `await` cannot be
        // ConfigureAwait'd via that syntax. Use the explicit ConfiguredAsyncDisposable
        // form so both the construction and the implicit DisposeAsync run without
        // resuming on the captured SynchronizationContext.
        var headerWriter = await _importerFactory.BeginBinaryImportAsync(
            connection, GetCopyCommand<AuditHeader>(context, HeaderProperties), cancellationToken).ConfigureAwait(false);
        await using (headerWriter.ConfigureAwait(false))
        {
            foreach (var header in headers)
            {
                await headerWriter.StartRowAsync(cancellationToken).ConfigureAwait(false);
                await WriteHeaderRowAsync(headerWriter, header, cancellationToken).ConfigureAwait(false);
            }

            await headerWriter.CompleteAsync(cancellationToken).ConfigureAwait(false);
        }

        var detailWriter = await _importerFactory.BeginBinaryImportAsync(
            connection, GetCopyCommand<AuditDetail>(context, DetailProperties), cancellationToken).ConfigureAwait(false);
        await using (detailWriter.ConfigureAwait(false))
        {
            foreach (var header in headers)
            {
                foreach (var detail in header.Details)
                {
                    await detailWriter.StartRowAsync(cancellationToken).ConfigureAwait(false);
                    await WriteDetailRowAsync(detailWriter, detail, cancellationToken).ConfigureAwait(false);
                }
            }

            await detailWriter.CompleteAsync(cancellationToken).ConfigureAwait(false);
        }
    }



    private static void WriteHeaderRow(INpgsqlBinaryImporter writer, AuditHeader header)
    {
        writer.Write(header.HeaderId, NpgsqlDbType.Uuid);
        writer.Write(header.TransactionId, NpgsqlDbType.Uuid);
        writer.Write(header.Ordinal, NpgsqlDbType.Integer);
        writer.Write(header.AuditedAtUtc, NpgsqlDbType.TimestampTz);
        writer.Write(header.UserId, NpgsqlDbType.Text);
        WriteNullableText(writer, header.OnBehalfOfUserId);
        writer.Write(header.EntityType, NpgsqlDbType.Text);
        writer.Write(header.EntityTable, NpgsqlDbType.Text);
        writer.Write(header.EntityKey, NpgsqlDbType.Text);
        writer.Write(EncodeOperation(header.Operation), NpgsqlDbType.Text);
        WriteNullableTimestamp(writer, header.OccurredAtUtc);
    }



    private static async Task WriteHeaderRowAsync(INpgsqlBinaryImporter writer, AuditHeader header, CancellationToken cancellationToken)
    {
        await writer.WriteAsync(header.HeaderId, NpgsqlDbType.Uuid, cancellationToken).ConfigureAwait(false);
        await writer.WriteAsync(header.TransactionId, NpgsqlDbType.Uuid, cancellationToken).ConfigureAwait(false);
        await writer.WriteAsync(header.Ordinal, NpgsqlDbType.Integer, cancellationToken).ConfigureAwait(false);
        await writer.WriteAsync(header.AuditedAtUtc, NpgsqlDbType.TimestampTz, cancellationToken).ConfigureAwait(false);
        await writer.WriteAsync(header.UserId, NpgsqlDbType.Text, cancellationToken).ConfigureAwait(false);
        await WriteNullableTextAsync(writer, header.OnBehalfOfUserId, cancellationToken).ConfigureAwait(false);
        await writer.WriteAsync(header.EntityType, NpgsqlDbType.Text, cancellationToken).ConfigureAwait(false);
        await writer.WriteAsync(header.EntityTable, NpgsqlDbType.Text, cancellationToken).ConfigureAwait(false);
        await writer.WriteAsync(header.EntityKey, NpgsqlDbType.Text, cancellationToken).ConfigureAwait(false);
        await writer.WriteAsync(EncodeOperation(header.Operation), NpgsqlDbType.Text, cancellationToken).ConfigureAwait(false);
        await WriteNullableTimestampAsync(writer, header.OccurredAtUtc, cancellationToken).ConfigureAwait(false);
    }



    private static void WriteDetailRow(INpgsqlBinaryImporter writer, AuditDetail detail)
    {
        writer.Write(detail.HeaderId, NpgsqlDbType.Uuid);
        writer.Write(detail.ColumnName, NpgsqlDbType.Text);
        WriteNullableText(writer, detail.ValueText);
        writer.Write(detail.ValueType, NpgsqlDbType.Text);
    }



    private static async Task WriteDetailRowAsync(INpgsqlBinaryImporter writer, AuditDetail detail, CancellationToken cancellationToken)
    {
        await writer.WriteAsync(detail.HeaderId, NpgsqlDbType.Uuid, cancellationToken).ConfigureAwait(false);
        await writer.WriteAsync(detail.ColumnName, NpgsqlDbType.Text, cancellationToken).ConfigureAwait(false);
        await WriteNullableTextAsync(writer, detail.ValueText, cancellationToken).ConfigureAwait(false);
        await writer.WriteAsync(detail.ValueType, NpgsqlDbType.Text, cancellationToken).ConfigureAwait(false);
    }



    private static void WriteNullableTimestamp(INpgsqlBinaryImporter writer, DateTime? value)
    {
        if (value is null)
        {
            writer.WriteNull();
        }
        else
        {
            writer.Write(value.Value, NpgsqlDbType.TimestampTz);
        }
    }



    private static Task WriteNullableTimestampAsync(INpgsqlBinaryImporter writer, DateTime? value, CancellationToken cancellationToken)
    {
        return value is null
            ? writer.WriteNullAsync(cancellationToken)
            : writer.WriteAsync(value.Value, NpgsqlDbType.TimestampTz, cancellationToken);
    }



    private static void WriteNullableText(INpgsqlBinaryImporter writer, string? value)
    {
        if (value is null)
        {
            writer.WriteNull();
        }
        else
        {
            writer.Write(value, NpgsqlDbType.Text);
        }
    }



    private static Task WriteNullableTextAsync(INpgsqlBinaryImporter writer, string? value, CancellationToken cancellationToken)
    {
        return value is null
            ? writer.WriteNullAsync(cancellationToken)
            : writer.WriteAsync(value, NpgsqlDbType.Text, cancellationToken);
    }



    // Mirrors the AuditOperation -> char conversion ModelBuilderExtensions configures
    // on the EF model (HasConversion), since COPY writes bypass that conversion path
    // entirely and must reproduce it manually.
    private static string EncodeOperation(AuditOperation operation) => new((char)(byte)operation, 1);



    private const DynamicallyAccessedMemberTypes EntityTypeMembers =
        DynamicallyAccessedMemberTypes.PublicConstructors
        | DynamicallyAccessedMemberTypes.NonPublicConstructors
        | DynamicallyAccessedMemberTypes.PublicFields
        | DynamicallyAccessedMemberTypes.NonPublicFields
        | DynamicallyAccessedMemberTypes.PublicProperties
        | DynamicallyAccessedMemberTypes.NonPublicProperties
        | DynamicallyAccessedMemberTypes.Interfaces;



    // IModel.FindEntityType(Type) carries EF's entity-type DynamicallyAccessedMembers
    // requirement; every caller passes AuditHeader or AuditDetail, which satisfies it (IL2087).
    private static string GetCopyCommand<[DynamicallyAccessedMembers(EntityTypeMembers)] TEntity>
    (
        DbContext context,
        string[] propertyNames
    )
    {
        var entityType = context.Model.FindEntityType(typeof(TEntity))
            ?? throw new InvalidOperationException(
                $"{typeof(TEntity).Name} is not part of {context.GetType().Name}'s model -- " +
                "was ModelBuilderExtensions.ApplyAuditing called from OnModelCreating?");

        var table = entityType.GetTableName()
            ?? throw new InvalidOperationException($"{typeof(TEntity).Name} has no mapped table name.");
        var schema = entityType.GetSchema();
        var storeObject = StoreObjectIdentifier.Table(table, schema);

        var columns = new string[propertyNames.Length];
        for (var i = 0; i < propertyNames.Length; i++)
        {
            // GetProperty throws when ApplyAuditing's mapping is missing the property.
            var column = entityType.GetProperty(propertyNames[i]).GetColumnName(storeObject);

            columns[i] = Quote(column ?? throw new InvalidOperationException($"{typeof(TEntity).Name}.{propertyNames[i]} has no column in table {table}."));
        }

        var tableFqn = schema is null
            ? Quote(table)
            : $"{Quote(schema)}.{Quote(table)}";

        return $"COPY {tableFqn} ({string.Join(", ", columns)}) FROM STDIN (FORMAT BINARY)";
    }



    // A PostgreSQL quoted identifier escapes an embedded double quote by doubling it,
    // as EF's own SQL generation does; without that a schema or table name containing
    // one produces a malformed COPY statement.
    private static string Quote(string identifier) => $"\"{identifier.Replace("\"", "\"\"", StringComparison.Ordinal)}\"";
}
