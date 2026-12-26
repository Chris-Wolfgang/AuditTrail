type: feature

`modelBuilder.Entity<T>().NotAudited()` and `.Property(...).NotAudited()` exclude an entity type or a property from the audit without changing its class, alongside `[NotAudited]`. Either one excludes. The exclusion is a model annotation, so it is kept in compiled models (`dotnet ef dbcontext optimize`).
