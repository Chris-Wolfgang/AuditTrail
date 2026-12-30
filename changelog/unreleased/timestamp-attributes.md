type: feature

Add `[CreatedAt]` and `[ModifiedAt]` (fluent: `.IsCreatedAt()`, `.IsModifiedAt()`): AuditTrail sets the marked `DateTimeOffset` or `DateTime` properties to the current UTC time on insert and update, before it records the change. An `AuditingDbContext` constructor now takes a `TimeProvider` together with `IAuditRowsWrittenHook`s.
