using System;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Entities;
#if NET8_0_OR_GREATER
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.DependencyInjection;
#endif

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// Library-internal <see cref="DbContext"/> whose model contains only the audit
/// entities — <see cref="Entities.AuditHeader"/>, <see cref="Entities.AuditDetail"/>,
/// and the version tracking row <see cref="AuditSchemaVersion"/>. Used by
/// <c>AuditSchemaMigrator</c> to install or upgrade the audit schema
/// without dragging the consumer's own entity model into the diff.
/// </summary>
/// <remarks>
/// Public so the CLI can construct it directly with a
/// <see cref="DbContextOptions{TContext}"/> configured for any EF Core provider
/// (SQL Server, PostgreSQL, MySQL, SQLite). Consumer applications normally never
/// touch this type — they install and upgrade the audit tables with the
/// <c>audittrail migrate</c> command, which uses it.
/// </remarks>
public sealed class AuditMigrationsDbContext : DbContext
{
    /// <summary>
    /// The schema-name / table-name overrides applied when the audit entities are
    /// configured on the model.
    /// </summary>
    public AuditOptions Options { get; }



    /// <summary>
    /// Constructs the migrations context with a provider-configured
    /// <see cref="DbContextOptions{TContext}"/> and the live
    /// <see cref="AuditOptions"/> that drive table/schema naming.
    /// </summary>
    public AuditMigrationsDbContext(DbContextOptions<AuditMigrationsDbContext> dbOptions, AuditOptions options)
        : this(dbOptions, options, new AuditMigrationsOptions())
    {
    }



    /// <summary>
    /// Constructs the migrations context with a provider-configured
    /// <see cref="DbContextOptions{TContext}"/>, the <see cref="AuditOptions"/> that drive
    /// table/schema naming, and the deployment-time <see cref="AuditMigrationsOptions"/>.
    /// </summary>
    /// <param name="dbOptions">The provider-configured options.</param>
    /// <param name="options">The schema and table names.</param>
    /// <param name="migrationsOptions">Deployment-time choices such as <see cref="AuditMigrationsOptions.SparseOccurredAtUtc"/>.</param>
    /// <exception cref="ArgumentNullException"><paramref name="options"/> or <paramref name="migrationsOptions"/> is <see langword="null"/>.</exception>
    public AuditMigrationsDbContext
    (
        DbContextOptions<AuditMigrationsDbContext> dbOptions,
        AuditOptions options,
        AuditMigrationsOptions migrationsOptions
    )
        // EF Core's own requirement (#303). The pragma quiets this build only: an application that
        // publishes trimmed or AOT still gets EF Core's warnings.
#pragma warning disable IL2026, IL3050
        : base(dbOptions)
#pragma warning restore IL2026, IL3050
    {
        Options = options ?? throw new ArgumentNullException(nameof(options));
        MigrationsOptions = migrationsOptions ?? throw new ArgumentNullException(nameof(migrationsOptions));
    }



    /// <summary>
    /// The deployment-time choices applied when the audit tables are created.
    /// </summary>
    public AuditMigrationsOptions MigrationsOptions { get; }



#if NET8_0_OR_GREATER
    /// <summary>
    /// Replaces the default <see cref="IModelCacheKeyFactory"/> with one that
    /// folds <see cref="AuditOptions.Schema"/> / <see cref="AuditOptions.HeaderTableName"/>
    /// / <see cref="AuditOptions.DetailTableName"/> into the cache key. Without
    /// this, two contexts with different table-name overrides would share the
    /// first instance's cached model and route DDL + queries to the wrong tables.
    /// </summary>
    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        ArgumentNullException.ThrowIfNull(optionsBuilder);
        base.OnConfiguring(optionsBuilder);
        optionsBuilder.ReplaceService<IModelCacheKeyFactory, AuditMigrationsModelCacheKeyFactory>();
    }
#endif



    /// <inheritdoc />
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        ArgumentNullException.ThrowIfNull(modelBuilder);
        base.OnModelCreating(modelBuilder);

        // Audit entities exactly as the consumer's AuditingDbContext sees them.
        modelBuilder.ApplyAuditing(Options);

        // Storage-only: the annotation EF's SQL Server provider writes as SPARSE. Set only
        // for that provider, so no other provider's model carries a foreign annotation.
        if (MigrationsOptions.SparseOccurredAtUtc
            && string.Equals(Database.ProviderName, AuditMigrationsOptions.SqlServerProviderName, StringComparison.Ordinal))
        {
            modelBuilder
                .Entity<AuditHeader>()
                .Property(h => h.OccurredAtUtc)
                .HasAnnotation(AuditMigrationsOptions.SqlServerSparseAnnotation, value: true);
        }

        // Version-tracking row. Single-row table; key is the constant 1.
        modelBuilder.Entity<AuditSchemaVersion>(b =>
        {
            b.ToTable(AuditSchemaConstants.VersionTableName, string.IsNullOrWhiteSpace(Options.Schema) ? null : Options.Schema);
            b.HasKey(v => v.Id);
            b.Property(v => v.Id).ValueGeneratedNever();
            b.Property(v => v.Version).IsRequired();
        });
    }
}
