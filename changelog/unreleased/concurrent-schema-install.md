type: fix

Two `audittrail migrate` runs (or `AuditSchemaMigrator.RunAsync` calls) that start together against the same database no longer fail one of them with "table already exists": the run that loses the race reads the schema version again and succeeds when the other run brought it to the current version.
