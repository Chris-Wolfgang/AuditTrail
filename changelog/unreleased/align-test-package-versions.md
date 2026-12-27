type: internal
Test projects now use one EF Core 10 patch (10.0.11) for SQLite and InMemory, and the schema integration tests drop their `Microsoft.Data.SqlClient` 8.0.0 pin so they run on the SqlClient version the `audittrail` CLI ships (#617).
