type: feature

`audittrail migrate --compress row|page` compresses the audit header and detail tables and their indexes: SQL Server `DATA_COMPRESSION` (rebuilt `ONLINE` on editions that support it), MySQL/MariaDB `ROW_FORMAT=COMPRESSED`; PostgreSQL and SQLite ignore it with a message. The library side is `AuditMigrationsOptions.Compression` (`AuditTableCompression.None|Row|Page`), which `AuditSchemaMigrator` applies after the schema commands on every run, including when the schema is already current, and includes in `--dry-run` scripts. A table already compressed that way is left alone.
