namespace Wolfgang.AuditTrail.Schema;

/// <summary>
/// Deployment-time choices for the audit tables that make no difference to reading or
/// writing them, so they live here rather than on the runtime <see cref="AuditOptions"/>.
/// The <c>audittrail migrate</c> command sets them from its options.
/// </summary>
/// <remarks>
/// Every deployment of one database must use the same values, and so must any migrations
/// you generate yourself for the audit tables: the same rule as the schema and table names.
/// </remarks>
public sealed class AuditMigrationsOptions
{
    /// <summary>The annotation EF Core's SQL Server provider reads for <c>IsSparse()</c>.</summary>
    internal const string SqlServerSparseAnnotation = "SqlServer:Sparse";

    /// <summary>The SQL Server provider's <see cref="Microsoft.EntityFrameworkCore.Infrastructure.DatabaseFacade.ProviderName"/>.</summary>
    internal const string SqlServerProviderName = "Microsoft.EntityFrameworkCore.SqlServer";



    /// <summary>
    /// On SQL Server, creates <c>AuditHeader.OccurredAtUtc</c> as a <c>SPARSE</c> column.
    /// Default <see langword="false"/>. Other providers ignore it.
    /// </summary>
    /// <remarks>
    /// <para>
    /// A nullable <c>datetime2</c> takes 8 bytes per row even when <c>NULL</c>. A sparse one
    /// takes 0 bytes when <c>NULL</c> and 12 when set, so it saves space while fewer than
    /// about two thirds of the rows have a value: an app that imports little history
    /// (#566) gains, one that imports most of it loses.
    /// </para>
    /// <para>
    /// It takes effect when the column is created: on a fresh install, or by the version
    /// 3 to 4 upgrade that adds the column. An existing column is not changed.
    /// </para>
    /// </remarks>
    public bool SparseOccurredAtUtc { get; set; }



    /// <summary>
    /// Compresses the audit header and detail tables and their indexes after they are
    /// created or upgraded. Default <see cref="AuditTableCompression.None"/>.
    /// </summary>
    /// <remarks>
    /// <para>
    /// Audit data is written once, read rarely and repetitive, so it compresses well, at a
    /// CPU cost on every write. SQL Server uses <c>DATA_COMPRESSION</c> (every edition since
    /// 2016 SP1); MySQL and MariaDB use <c>ROW_FORMAT=COMPRESSED</c> for either mode. Other
    /// providers (PostgreSQL, SQLite) have no table-level compression and ignore it.
    /// </para>
    /// <para>
    /// <b>Existing tables are rebuilt.</b> A table that is not yet compressed this way is
    /// rebuilt, which takes time on a large audit table and can block writes to it. SQL
    /// Server rebuilds <c>ONLINE</c> on editions that support it (Enterprise, Developer,
    /// Azure SQL). A table already compressed this way is left alone, so running the
    /// migrator again does nothing.
    /// </para>
    /// <para>
    /// It runs whether or not the schema version changed, outside the schema transaction.
    /// </para>
    /// </remarks>
    public AuditTableCompression Compression { get; set; }



    /// <summary>
    /// On SQL Server, moves an upgraded header table's clustered index from <c>HeaderId</c> to
    /// <c>AuditSeq</c>, the layout a fresh install has. Default <see langword="false"/>. Other
    /// providers ignore it.
    /// </summary>
    /// <remarks>
    /// <para>
    /// The upgrade to schema version 5 adds <c>AuditSeq</c> but leaves the table clustered on
    /// <c>HeaderId</c>. Clustered on <c>AuditSeq</c>, new rows always go at the end, so pages
    /// fill once and never split.
    /// </para>
    /// <para>
    /// <b>The table is rebuilt offline.</b> The primary key, the foreign key from the detail
    /// table and every index are rebuilt in one transaction, which blocks audited saves until
    /// it commits. Run it in a maintenance window, with a command timeout that fits the size
    /// of the table. If it fails, the table is as it was. A table that already has the layout
    /// is left alone, and compression is kept.
    /// </para>
    /// </remarks>
    public bool ReclusterHeader { get; set; }
}
