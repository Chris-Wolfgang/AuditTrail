namespace Wolfgang.AuditTrail.Schema;

/// <summary>
/// How <see cref="AuditMigrationsOptions.Compression"/> compresses the audit tables.
/// </summary>
public enum AuditTableCompression
{
    /// <summary>No compression is applied, and existing compression is left as it is.</summary>
    None = 0,

    /// <summary>
    /// SQL Server <c>DATA_COMPRESSION = ROW</c>; MySQL and MariaDB <c>ROW_FORMAT=COMPRESSED</c>.
    /// </summary>
    Row = 1,

    /// <summary>
    /// SQL Server <c>DATA_COMPRESSION = PAGE</c>; MySQL and MariaDB <c>ROW_FORMAT=COMPRESSED</c>.
    /// </summary>
    Page = 2,
}
