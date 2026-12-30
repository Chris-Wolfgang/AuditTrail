type: feature

`UseAuditing` now takes its clock from a `TimeProvider` registered in the service container, when there is one, for `AuditHeader.AuditedAtUtc`, the audit ids and `[CreatedAt]` / `[ModifiedAt]` properties. It always used the system clock before.
