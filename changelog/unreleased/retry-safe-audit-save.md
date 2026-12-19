type: fix

An `AuditingDbContext` save that a retrying execution strategy (`EnableRetryOnFailure`) retries after a transient failure in the audit pass or the commit now saves the user's changes again with exactly one set of audit rows, instead of saving no user rows and two audit sets and reporting success.
