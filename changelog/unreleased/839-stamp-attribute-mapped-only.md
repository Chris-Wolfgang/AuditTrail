type: docs

The `[CreatedAt]`, `[ModifiedAt]`, `[CreatedBy]` and `[ModifiedBy]` docs said any other use fails the first save. A property EF Core does not map is never seen by the check, so the docs now say it is ignored and never set. Behaviour is unchanged (#839).
