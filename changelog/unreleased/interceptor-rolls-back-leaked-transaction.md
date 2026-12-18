type: fix

When another interceptor registered after `AuditSaveChangesInterceptor` throws from `SavingChanges`, the transaction the audit interceptor opened is now rolled back by the next `SaveChanges` on that context instead of being joined and committed by it.
