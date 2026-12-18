type: fix

When the audit pass of an `AuditingDbContext` save fails, its audit rows are no longer left tracked on the context, so a later `SaveChanges` on the same context can no longer insert audit rows for the rolled-back change.
