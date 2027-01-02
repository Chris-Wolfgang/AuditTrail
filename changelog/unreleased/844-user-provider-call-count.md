type: docs

`IAuditUserProvider` said `GetCurrentUser` is called once per save. A save that sets `[CreatedBy]` or `[ModifiedBy]` properties calls it a second time. The docs now say so and ask providers to return the same user for both calls. Behaviour is unchanged (#844).
