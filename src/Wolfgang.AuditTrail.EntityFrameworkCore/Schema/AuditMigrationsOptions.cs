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
}
