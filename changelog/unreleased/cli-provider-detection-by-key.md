type: fix

`audittrail migrate` now detects the provider from the connection string's keys: `AttachDbFilename=` and `Database=orders.db` are SQL Server, and `Data Source=:memory:` is SQLite.
