type: breaking

Audit schema version is now 3: `AuditDetail.ValueType` is widened from 256 to 1024 characters, so the `Enum:` type name of an enum nested in a generic type no longer fails the save on providers that enforce the length; run `audittrail migrate` after upgrading, or the schema version check throws `AuditSchemaVersionMismatchException`. Existing rows are unchanged.
