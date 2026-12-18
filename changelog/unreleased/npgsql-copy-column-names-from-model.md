type: fix

`NpgsqlCopyAuditBulkWriter` reads the audit column names from the EF model instead of hard-coding them, so bulk `COPY` saves work when a naming convention (such as `UseSnakeCaseNamingConvention()`) or a `HasColumnName` override renames the audit columns.
