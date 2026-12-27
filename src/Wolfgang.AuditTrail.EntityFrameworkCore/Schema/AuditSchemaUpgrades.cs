#if NET8_0_OR_GREATER
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Migrations.Operations;
using Wolfgang.AuditTrail.Entities;

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// The upgrade steps this build of the library ships.
/// </summary>
/// <remarks>
/// <para>
/// Adding a schema version is two edits: bump
/// <see cref="AuditSchemaConstants.CurrentSchemaVersion"/>, and add the arm to
/// <see cref="StepFrom"/> that takes the previous version to the new one. The
/// test <c>Every_version_below_current_has_an_upgrade_step</c> fails if only the
/// first edit is made.
/// </para>
/// <para>
/// Steps are written as explicit <see cref="MigrationOperation"/>s rather than
/// derived from a model diff. A diff needs a faithful snapshot of every past
/// version to compare against, and nothing would detect a snapshot that drifted
/// from what that version actually shipped. An explicit step is readable,
/// reviewable, and testable on its own. EF Core's
/// <see cref="Microsoft.EntityFrameworkCore.Migrations.IMigrationsSqlGenerator"/>
/// still turns the operations into provider-appropriate DDL, so no
/// hand-written per-provider SQL is involved.
/// </para>
/// </remarks>
internal sealed class AuditSchemaUpgrades : IAuditSchemaUpgrades
{
    /// <summary>The instance <see cref="AuditSchemaMigrator"/> uses in production.</summary>
    public static readonly AuditSchemaUpgrades Instance = new();



    /// <inheritdoc />
    public int CurrentVersion => AuditSchemaConstants.CurrentSchemaVersion;



    /// <inheritdoc />
    /// <exception cref="ArgumentNullException">If <paramref name="context"/> is <c>null</c>.</exception>
    public IReadOnlyList<MigrationOperation> StepFrom(int fromVersion, AuditSchemaUpgradeContext context)
    {
        ArgumentNullException.ThrowIfNull(context);

        return fromVersion switch
        {
            1 => AddHeaderOrdinal(context),
            2 => WidenDetailValueType(context),
            3 => AddHeaderOccurredAtUtc(context),
            _ => throw new NotSupportedException
            (
                $"No upgrade step is defined from audit schema version {fromVersion}. " +
                $"This build installs audit schema version {CurrentVersion}."),
        };
    }



    private static IReadOnlyList<MigrationOperation> AddHeaderOrdinal(AuditSchemaUpgradeContext context)
    {
        // Version 2 adds AuditHeader.Ordinal: the 0-based position of a header within
        // its transaction. Table and Schema come from the context rather than from
        // AuditOptions, because the caller may have renamed either since install.
        //
        // The column is a plain NOT NULL int with a default, not a database-generated
        // one, and both halves of that matter. The default is required at all: the
        // target is an existing, populated table, and ADD COLUMN NOT NULL without one
        // fails on every row already there. And generation must stay client-side --
        // marking the property ValueGeneratedOnAdd and letting each provider emit its
        // own identity syntax looks portable and is not. Measured against SQL Server,
        // PostgreSQL, MySQL and SQLite: MySQL rejects a non-key AUTO_INCREMENT column
        // outright, even on a fresh CREATE TABLE; SQLite has no identity concept for a
        // non-primary-key column, so EF omits it from INSERTs expecting generation that
        // never happens and the write fails at runtime; and PostgreSQL does backfill
        // existing rows, but not in insert order, so historical rows would get values
        // that misstate their order rather than merely being absent. AuditCapture
        // assigns it instead, beside HeaderId.
        //
        // Existing rows therefore read 0, which is why AuditHeader.Ordinal documents 0
        // as "unknown" as much as "first" on pre-upgrade data.
        return new MigrationOperation[]
        {
            new AddColumnOperation
            {
                Table      = context.HeaderTable,
                Schema     = context.Schema,
                Name       = nameof(AuditHeader.Ordinal),
                ClrType    = typeof(int),
                IsNullable = false,

                // Also backfills every pre-existing row.
                DefaultValue = 0,
            },

            // Matches the model's (TransactionId, Ordinal) index so an upgraded
            // database can replay a save in order without a sort, exactly as a
            // fresh install can. The name is read from the model rather than
            // rebuilt from EF's convention: EF truncates a name longer than the
            // provider's identifier limit (64 on MySQL, 63 on PostgreSQL), so a
            // long header-table name would otherwise produce a name the database
            // rejects, after the column above is already committed.
            new CreateIndexOperation
            {
                Table   = context.HeaderTable,
                Schema  = context.Schema,
                Name    = OrdinalIndexName(context),
                Columns = new[] { nameof(AuditHeader.TransactionId), nameof(AuditHeader.Ordinal) },
            },
        };
    }



    private static IReadOnlyList<MigrationOperation> WidenDetailValueType(AuditSchemaUpgradeContext context)
    {
        // Version 3 widens AuditDetail.ValueType from 256 to 1024. The
        // StringAuditValueSerializer writes "Enum:" + the enum's assembly-qualified
        // name there, and an enum nested in a generic type carries the qualified name
        // of every type argument, which passes 256 and fails the save on a provider
        // that enforces the length (issue #608). Widening keeps every existing value
        // valid, so no data changes. OldColumn describes version 2's column so each
        // provider can emit its ALTER (SQLite, which does not enforce the length,
        // rebuilds the table from the current model instead).
        return new MigrationOperation[]
        {
            new AlterColumnOperation
            {
                Table      = context.DetailTable,
                Schema     = context.Schema,
                Name       = nameof(AuditDetail.ValueType),
                ClrType    = typeof(string),
                MaxLength  = AuditSchemaConstants.ValueTypeMaxLength,
                IsNullable = false,
                OldColumn  = new AddColumnOperation
                {
                    Table      = context.DetailTable,
                    Schema     = context.Schema,
                    Name       = nameof(AuditDetail.ValueType),
                    ClrType    = typeof(string),
                    MaxLength  = 256,
                    IsNullable = false,
                },
            },
        };
    }



    private static IReadOnlyList<MigrationOperation> AddHeaderOccurredAtUtc(AuditSchemaUpgradeContext context)
    {
        // Version 4 adds AuditHeader.OccurredAtUtc: when the change happened at its
        // source, for imported rows (#566). Nullable with no default, so existing rows
        // read null ("same as AuditedAtUtc") and adding it rewrites no data: a
        // metadata-only change on SQL Server, PostgreSQL, MySQL/MariaDB and SQLite.
        // Precision matches the model's HasPrecision(6), as AuditedAtUtc's does.
        var add = new AddColumnOperation
        {
            Table      = context.HeaderTable,
            Schema     = context.Schema,
            Name       = nameof(AuditHeader.OccurredAtUtc),
            ClrType    = typeof(DateTime),
            IsNullable = true,
            Precision  = 6,
        };

        // SPARSE on SQL Server when the deployment asked for it (#567): the model carries
        // it, so the upgraded column matches what a fresh install creates.
        var sparse = context.Model
            .FindEntityType(typeof(AuditHeader))
            ?.FindProperty(nameof(AuditHeader.OccurredAtUtc))
            ?.FindAnnotation(AuditMigrationsOptions.SqlServerSparseAnnotation);
        if (sparse is not null)
        {
            add.AddAnnotation(sparse.Name, sparse.Value);
        }

        return new MigrationOperation[] { add };
    }



    /// <summary>
    /// The provider-normalized database name of the model's
    /// (<see cref="AuditHeader.TransactionId"/>, <see cref="AuditHeader.Ordinal"/>)
    /// index: the same name a fresh install gives it.
    /// </summary>
    /// <exception cref="InvalidOperationException">If the model does not declare that index.</exception>
    private static string OrdinalIndexName(AuditSchemaUpgradeContext context)
    {
        var columns = new[] { nameof(AuditHeader.TransactionId), nameof(AuditHeader.Ordinal) };

        var index = context.Model.FindEntityType(typeof(AuditHeader))?
            .GetIndexes()
            .FirstOrDefault(i => i.Properties.Select(p => p.Name).SequenceEqual(columns, StringComparer.Ordinal));

        return index?.GetDatabaseName()
            ?? throw new InvalidOperationException
            (
                "The audit migrations model declares no (TransactionId, Ordinal) index on AuditHeader. " +
                "The model must be built through ApplyAuditing.");
    }
}
#endif
