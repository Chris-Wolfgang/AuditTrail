type: fix

An audited save whose `IAuditUserProvider` returns no `UserId` (null, empty or whitespace, including `default(AuditUser)`) now fails with an `InvalidOperationException` that names the provider, instead of a database NOT NULL error; as before, nothing from that save is committed.
