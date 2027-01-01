type: fix

`audittrail migrate` auto-detection sent a PostgreSQL string written with `Server=`/`Port=5432`/`User Id=`, and a SQLite `Data Source=file:...` string, to SQL Server. `Host=` or port 5432 now means PostgreSQL and a `file:` data source means SQLite. The CLI also prints the detected provider and how to override it (#843).
