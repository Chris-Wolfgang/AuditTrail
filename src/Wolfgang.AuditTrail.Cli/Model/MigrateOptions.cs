using Wolfgang.AuditTrail.Schema;

namespace Wolfgang.AuditTrail.Cli.Model;



/// <summary>
/// Normalized inputs for the <c>migrate</c> subcommand, after CLI option parsing and
/// environment-variable resolution. Passed to <see cref="Service.IMigrateRunner"/>.
/// </summary>
/// <param name="ConnectionString">ADO.NET connection string; never null/empty by this point.</param>
/// <param name="Provider">Detected or user-specified provider; never <see cref="DatabaseProvider.Unknown"/>.</param>
/// <param name="Schema">
/// Audit-table schema. <c>null</c> means "use the provider default" — the EF Core
/// provider substitutes <c>dbo</c> / <c>public</c> / etc. as appropriate.
/// </param>
/// <param name="HeaderTableName">Override for the audit-header table name.</param>
/// <param name="DetailTableName">Override for the audit-detail table name.</param>
/// <param name="DryRun">If <c>true</c>, print SQL to stdout instead of executing.</param>
/// <param name="SparseOccurredAtUtc">
/// SQL Server only: create <c>AuditHeader.OccurredAtUtc</c> as a <c>SPARSE</c> column.
/// Other providers ignore it.
/// </param>
/// <param name="Compression">How to compress the audit tables; <see cref="AuditTableCompression.None"/> leaves them as they are.</param>
/// <param name="ReclusterHeader">
/// SQL Server only: cluster an upgraded header table on <c>AuditSeq</c>, as a fresh install
/// is. Other providers ignore it.
/// </param>
internal sealed record MigrateOptions
(
    string ConnectionString,
    DatabaseProvider Provider,
    string? Schema,
    string HeaderTableName,
    string DetailTableName,
    bool DryRun,
    bool SparseOccurredAtUtc = false,
    AuditTableCompression Compression = AuditTableCompression.None,
    bool ReclusterHeader = false
);
