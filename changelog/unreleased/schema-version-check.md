type: feature

The library no longer expects applications to migrate the audit schema at startup: install and upgrade it with `audittrail migrate`, check it at startup with the new `VerifyAuditSchemaAsync()`, and the first audited save on each connection runs the same check as a backstop; a recorded version that differs from the one this build writes throws the new `AuditSchemaVersionMismatchException`, whose message names both versions and the `audittrail migrate` command. `MigrateAuditSchemaAsync()` is now obsolete and will be removed in a later minor release.
