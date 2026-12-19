type: fix

The `audittrail migrate --dry-run` script (and `AuditSchemaMigrator.RunAsync` with `dryRun: true`) now includes the statement that records the schema version, and the CLI writes its header to stderr, so the redirected output can be applied as-is and a later migrate finds the schema current instead of failing with "table already exists".
