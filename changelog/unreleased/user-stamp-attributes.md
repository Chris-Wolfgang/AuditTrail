type: feature

Add `[CreatedBy]` and `[ModifiedBy]` (fluent: `.IsCreatedBy()`, `.IsModifiedBy()`): AuditTrail sets the marked `string` properties to the current user, the `UserId` from `IAuditUserProvider`, on insert and update, before it records the change.
