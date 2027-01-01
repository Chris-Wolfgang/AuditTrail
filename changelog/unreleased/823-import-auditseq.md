type: fix

A header added with `AuditSeq` already set (for example one imported from another store, as the import guide's loop does) wrote that number, which could collide with this store's numbering on SQL Server and PostgreSQL. The model now ignores a value set before an insert, so the database always numbers the row, and the import guide says so (#823).
