type: feature

`AuditHeader.OccurredAtUtc` (nullable) records when a change happened at its source, separately from `AuditedAtUtc`, when this store recorded the row. Audit capture leaves it null; an import of another store's history sets it. Audit schema version 4 adds the column (nullable, no default, so existing rows read null); run `audittrail migrate` to upgrade. The Npgsql bulk writer writes it too.
