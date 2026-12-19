type: fix

An `AuditingDbContext` update audit now includes columns that a `SavingChanges` interceptor or event handler sets during the save (for example a `ModifiedAt` / `ModifiedBy` stamp); before, those columns were written to the row but got no audit detail.
