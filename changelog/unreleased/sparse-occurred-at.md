type: feature

`audittrail migrate --sparse-occurred-at` (SQL Server only) creates `AuditHeader.OccurredAtUtc` as a `SPARSE` column, on a fresh install or the upgrade to schema version 4; other providers ignore it with a message. The library side is the new `AuditMigrationsOptions.SparseOccurredAtUtc`, passed to a new `AuditMigrationsDbContext` constructor; it is deployment-only, so the runtime `AuditOptions` is unchanged.
