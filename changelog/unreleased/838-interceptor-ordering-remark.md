type: docs

The `AuditSaveChangesInterceptor` remarks said `AuditingDbContext` has no interceptor ordering requirement. That holds only in the default two-pass mode; the remark now says so and points to `AuditOptions.SaveMode` (#838).
