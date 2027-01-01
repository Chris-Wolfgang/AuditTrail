type: fix

`audittrail migrate` and `MigrateAuditSchemaAsync` failed on every run when `__AuditSchemaVersion` existed with no row and the audit tables did not: the install script tried to create the version table again. The install now leaves the version table out when it is already there (#836).
