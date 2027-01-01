using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Schema;

namespace Wolfgang.AuditTrail;

/// <summary>
/// EF Core model-configuration extensions that register the audit entity types on a
/// consumer's <see cref="DbContext"/>.
/// </summary>
public static class ModelBuilderExtensions
{
    /// <summary>
    /// Applies the <see cref="AuditHeader"/> and <see cref="AuditDetail"/> entity
    /// mappings using the supplied <see cref="AuditOptions"/>. Call from
    /// <c>OnModelCreating</c>.
    /// </summary>
    public static ModelBuilder ApplyAuditing(this ModelBuilder modelBuilder, AuditOptions options)
    {
        ArgumentNullException.ThrowIfNull(modelBuilder);
        ArgumentNullException.ThrowIfNull(options);

        modelBuilder.Entity<AuditHeader>(b => ConfigureAuditHeader(b, options));
        modelBuilder.Entity<AuditDetail>(b => ConfigureAuditDetail(b, options));

        return modelBuilder;
    }



    private static void ConfigureAuditHeader(EntityTypeBuilder<AuditHeader> builder, AuditOptions options)
    {
        // ToTable(name, schema: null) is equivalent to ToTable(name) -- both mean
        // "use the provider's default schema" -- so no branch is needed here.
        builder.ToTable(options.HeaderTableName, string.IsNullOrWhiteSpace(options.Schema) ? null : options.Schema);

        builder.HasKey(h => h.HeaderId);
        builder.Property(h => h.HeaderId).ValueGeneratedNever();
        ConfigureAuditSeq(builder, options);
        builder.Property(h => h.TransactionId).IsRequired();
        // The default matters for the v1 -> v2 upgrade, where ADD COLUMN NOT NULL has to
        // give existing rows a value. Declaring it here too keeps a fresh v2 install and
        // an upgraded v1 database on the same schema rather than differing by a default.
        builder.Property(h => h.Ordinal).IsRequired().HasDefaultValue(0);
        builder.Property(h => h.AuditedAtUtc).HasPrecision(6).IsRequired();
        // Nullable with no default (schema version 4): adding it to a populated table is
        // metadata-only on every supported provider, and existing rows read null.
        builder.Property(h => h.OccurredAtUtc).HasPrecision(6);
        builder.Property(h => h.UserId).HasMaxLength(256).IsRequired();
        builder.Property(h => h.OnBehalfOfUserId).HasMaxLength(256);
        // EntityType / EntityKey are indexed together (see HasIndex below) and
        // must fit inside the tightest cross-provider nonclustered key limit
        // — SQL Server's 1700 bytes for a nonclustered key. With nvarchar at
        // 2 bytes/char that gives an 850-char combined ceiling; with MySQL
        // InnoDB on utf8mb4 (4 bytes/char) that gives a 768-char ceiling. We
        // size each at 256 -> 512 chars combined = 1024 bytes nvarchar /
        // 2048 bytes utf8mb4. Comfortable headroom on every supported provider,
        // and still well above realistic upper bounds: CLR full type names are
        // typically <200 chars and serialized PKs <50 chars. EntityTable is
        // not part of any composite index and stays at 384.
        builder.Property(h => h.EntityType).HasMaxLength(256).IsRequired();
        builder.Property(h => h.EntityTable).HasMaxLength(384).IsRequired();
        builder.Property(h => h.EntityKey).HasMaxLength(256).IsRequired();

        // Store Operation as the literal character 'I' / 'U' / 'D' so the column
        // reads naturally when querying directly. The cast chain enum → byte →
        // char → string yields a 1-character string that SQLite stores as TEXT
        // (a bare char would be stored as INTEGER codepoint instead).
        builder.Property(h => h.Operation)
            .HasConversion(
                v => new string((char)(byte)v, 1),
                s => (AuditOperation)(byte)s[0])
            .HasMaxLength(1)
            .IsRequired();

        builder.HasIndex(h => h.TransactionId);
        // Serves "replay one save in order" without a sort. The TransactionId-only index
        // above is kept rather than widened: dropping it during the v1 -> v2 upgrade would
        // mean reconstructing the name EF gave it at v1-install time, which derives from
        // whichever header table name was configured then and is not recoverable from the
        // model now. Keeping both also means a fresh install and an upgrade agree.
        builder.HasIndex(h => new { h.TransactionId, h.Ordinal });
        builder.HasIndex(h => h.AuditedAtUtc);
        builder.HasIndex(h => new { h.EntityType, h.EntityKey });
    }



    // Model annotations the SQL Server and PostgreSQL providers set when the model is
    // initialized, before OnModelCreating runs: how ApplyAuditing tells them apart without a
    // reference to either provider.
    internal const string SqlServerModelMarker = "SqlServer:ValueGenerationStrategy";

    internal const string NpgsqlModelMarker = "Npgsql:ValueGenerationStrategy";



    // AuditSeq (schema version 5, #571): the insert order, numbered by the database. EF never
    // writes it and reads it back after an insert, as it does DetailId. How the database numbers
    // it depends on the provider, so a fresh install and an upgraded table agree:
    // - SQL Server: a sequence default. An existing column cannot become IDENTITY without
    //   rebuilding the table, so the upgrade uses a sequence, and so does a fresh install. The
    //   fresh table clusters on AuditSeq (pages fill once at the end and never split), with
    //   HeaderId a non-clustered primary key.
    // - PostgreSQL: an identity column (an existing column can become one).
    // - Anything else, MySQL/MariaDB and SQLite included: DEFAULT 0. MySQL accepts AUTO_INCREMENT
    //   only on a key column and EF creates indexes after the table, and SQLite numbers only an
    //   INTEGER PRIMARY KEY, so `audittrail migrate` finishes those tables itself
    //   (AuditSeqLayout). The index is not unique there, because rows hold 0 until it does.
    private static void ConfigureAuditSeq(EntityTypeBuilder<AuditHeader> builder, AuditOptions options)
    {
        var model    = builder.Metadata.Model;
        var property = builder.Property(h => h.AuditSeq).ValueGeneratedOnAdd();
        var index    = builder.HasIndex(h => h.AuditSeq);

        // The database numbers each row. A value already on the object (a header imported
        // from another store carries that store's number) is never sent, so it cannot
        // collide with, or get ahead of, this store's own numbering.
        property.Metadata.SetBeforeSaveBehavior(Microsoft.EntityFrameworkCore.Metadata.PropertySaveBehavior.Ignore);

        if (model.FindAnnotation(SqlServerModelMarker) is not null)
        {
            var schema = string.IsNullOrWhiteSpace(options.Schema) ? null : options.Schema;
            var name   = AuditSeqSequenceName(options.HeaderTableName);
            builder.Metadata.Model.AddSequence(name, schema).StartValue = 1;
            property.HasDefaultValueSql($"NEXT VALUE FOR {SqlServerName(schema, name)}");

            builder.Metadata.FindPrimaryKey()!.SetAnnotation(SqlServerClusteredAnnotation, value: false);
            index.IsUnique()
                .HasAnnotation(SqlServerClusteredAnnotation, value: true)
                .HasAnnotation(SqlServerFillFactorAnnotation, value: 100);
            return;
        }

        if (model.FindAnnotation(NpgsqlModelMarker) is not null)
        {
            index.IsUnique();
            return;
        }

        property.HasDefaultValue(0L);
    }



    private const string SqlServerClusteredAnnotation = "SqlServer:Clustered";

    private const string SqlServerFillFactorAnnotation = "SqlServer:FillFactor";



    /// <summary>The SQL Server sequence that numbers <see cref="AuditHeader.AuditSeq"/>.</summary>
    internal static string AuditSeqSequenceName(string headerTableName) => headerTableName + "_AuditSeq";



    /// <summary>A bracket-delimited SQL Server name, optionally schema-qualified.</summary>
    internal static string SqlServerName(string? schema, string name)
    {
        static string Delimit(string part) => "[" + part.Replace("]", "]]", StringComparison.Ordinal) + "]";

        return schema is null ? Delimit(name) : Delimit(schema) + "." + Delimit(name);
    }



    private static void ConfigureAuditDetail(EntityTypeBuilder<AuditDetail> builder, AuditOptions options)
    {
        builder.ToTable(options.DetailTableName, string.IsNullOrWhiteSpace(options.Schema) ? null : options.Schema);

        builder.HasKey(d => d.DetailId);
        builder.Property(d => d.DetailId).ValueGeneratedOnAdd();
        builder.Property(d => d.HeaderId).IsRequired();
        builder.Property(d => d.ColumnName).HasMaxLength(256).IsRequired();
        builder.Property(d => d.ValueText);
        // 1024 so the StringAuditValueSerializer's "Enum:<AssemblyQualifiedName>"
        // discriminator fits an enum nested in a generic type, whose name carries
        // the assembly-qualified name of every type argument and passes 256 in
        // practice (issue #608). Schema version 3 widened it from 256.
        builder.Property(d => d.ValueType).HasMaxLength(AuditSchemaConstants.ValueTypeMaxLength).IsRequired();

        builder.HasOne(d => d.Header)
            .WithMany(h => h.Details)
            .HasForeignKey(d => d.HeaderId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasIndex(d => d.HeaderId);

        // Standalone ColumnName index — the README positions the detail table
        // as queryable by changed column ("every change to Customer.Email").
        // Without this index, such queries full-scan AuditDetail at production
        // sizes. The HeaderId index alone serves only header-rooted queries.
        builder.HasIndex(d => d.ColumnName);
    }
}
