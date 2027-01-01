type: fix

`NpgsqlCopyAuditBulkWriter.CanHandle` checked only the provider name and then cast the connection to `NpgsqlConnection`, so a context over a wrapping connection failed once a save reached the bulk threshold. `CanHandle` now also requires an `NpgsqlConnection`; other connections use the EF insert path (#848).
