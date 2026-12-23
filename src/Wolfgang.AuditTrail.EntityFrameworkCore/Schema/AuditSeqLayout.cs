#if NET8_0_OR_GREATER
using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// Finishes <see cref="AuditHeader.AuditSeq"/> on the providers whose model cannot number it
/// (#571): MySQL/MariaDB and SQLite. Runs after every install or upgrade and on every migrate,
/// like <see cref="AuditTableCompressor"/>, so tables created by <c>EnsureCreated</c> or the
/// application's own migrations are finished the next time <c>audittrail migrate</c> runs.
/// </summary>
/// <remarks>
/// <para>
/// Both cases first number the rows in the order they were written: (AuditedAtUtc,
/// TransactionId, Ordinal). Until this runs they all hold the model's default, 0.
/// </para>
/// <para>
/// MySQL/MariaDB: InnoDB clusters on the primary key, so AuditSeq becomes the
/// AUTO_INCREMENT primary key and HeaderId a unique key. This rebuilds the table. The EF
/// model keeps HeaderId as its key, which EF needs only to be unique.
/// </para>
/// <para>
/// SQLite numbers only an INTEGER PRIMARY KEY, so an AFTER INSERT trigger copies the new
/// row's rowid into AuditSeq. A rowid is above every existing one, so new numbers follow the
/// ones given to the rows already there.
/// </para>
/// </remarks>
internal static class AuditSeqLayout
{
    public static async Task<IReadOnlyList<string>> GenerateAsync
    (
        AuditMigrationsDbContext context,
        CancellationToken cancellationToken
    )
    {
        var names    = AuditSchemaUpgradeContext.FromModel(context.GetService<IDesignTimeModel>().Model);
        var sql      = context.GetService<ISqlGenerationHelper>();
        var provider = context.Database.ProviderName ?? string.Empty;
        var seq      = sql.DelimitIdentifier(nameof(AuditHeader.AuditSeq));
        var id       = sql.DelimitIdentifier(nameof(AuditHeader.HeaderId));

        if (provider.Contains("MySql", StringComparison.OrdinalIgnoreCase))
        {
            if (await IsMySqlAutoIncrementAsync(context, names.Schema, names.HeaderTable, cancellationToken).ConfigureAwait(false))
            {
                return Array.Empty<string>();
            }

            var table  = sql.DelimitIdentifier(names.HeaderTable, names.Schema);
            var unique = sql.DelimitIdentifier(Truncate("UX_" + names.HeaderTable + "_HeaderId", 64));

            return new[]
            {
                $"UPDATE {table} AS t JOIN (SELECT {id}, ROW_NUMBER() OVER (ORDER BY {AuditSchemaUpgrades.OrderBy(sql)}) AS n FROM {table}) AS numbered ON t.{id} = numbered.{id} SET t.{seq} = numbered.n;",
                $"ALTER TABLE {table} DROP PRIMARY KEY, ADD UNIQUE INDEX {unique} ({id}), ADD PRIMARY KEY ({seq}), MODIFY {seq} bigint NOT NULL AUTO_INCREMENT;",
            };
        }

        if (provider.Contains("Sqlite", StringComparison.OrdinalIgnoreCase))
        {
            var triggerName = names.HeaderTable + "_AuditSeq";
            if (await SqliteTriggerExistsAsync(context, triggerName, cancellationToken).ConfigureAwait(false))
            {
                return Array.Empty<string>();
            }

            // SQLite has one schema per attached database and a trigger's statements may not
            // qualify their table, so the names stay unqualified.
            var table   = sql.DelimitIdentifier(names.HeaderTable);
            var trigger = sql.DelimitIdentifier(triggerName);

            return new[]
            {
                $"UPDATE {table} SET {seq} = numbered.n FROM (SELECT {id}, ROW_NUMBER() OVER (ORDER BY {AuditSchemaUpgrades.OrderBy(sql)}) AS n FROM {table}) AS numbered WHERE {table}.{id} = numbered.{id};",
                $"CREATE TRIGGER IF NOT EXISTS {trigger} AFTER INSERT ON {table} FOR EACH ROW WHEN NEW.{seq} = 0 BEGIN UPDATE {table} SET {seq} = NEW.rowid WHERE rowid = NEW.rowid; END;",
            };
        }

        return Array.Empty<string>();
    }



    private static string Truncate(string name, int length) => name.Length <= length ? name : name.Substring(0, length);



    private static async Task<bool> IsMySqlAutoIncrementAsync
    (
        AuditMigrationsDbContext context,
        string? schema,
        string table,
        CancellationToken cancellationToken
    )
    {
        // A MySQL schema is a database; no schema means the connection's own database. No
        // row (the table does not exist yet, as in a dry run of a fresh install) reads as
        // "not done", so the statements go into the script.
        var extras = schema is null
            ? context.Database.SqlQuery<string>($"SELECT EXTRA AS Value FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = {table} AND COLUMN_NAME = {nameof(AuditHeader.AuditSeq)}")
            : context.Database.SqlQuery<string>($"SELECT EXTRA AS Value FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = {schema} AND TABLE_NAME = {table} AND COLUMN_NAME = {nameof(AuditHeader.AuditSeq)}");

        var extra = await extras.FirstOrDefaultAsync(cancellationToken).ConfigureAwait(false);
        return extra is not null && extra.Contains("auto_increment", StringComparison.OrdinalIgnoreCase);
    }



    private static async Task<bool> SqliteTriggerExistsAsync
    (
        AuditMigrationsDbContext context,
        string trigger,
        CancellationToken cancellationToken
    )
    {
        var count = await context.Database
            .SqlQuery<int>($"SELECT COUNT(*) AS Value FROM sqlite_master WHERE type = 'trigger' AND name = {trigger}")
            .FirstAsync(cancellationToken)
            .ConfigureAwait(false);

        return count > 0;
    }
}
#endif
