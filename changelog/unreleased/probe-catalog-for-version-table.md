type: fix

Schema migration and the schema version check now ask the database catalog whether `__AuditSchemaVersion` exists instead of matching English error text, so a fresh install works for a SQL Server or MySQL login with a non-English language, and a PostgreSQL connection, role or database error surfaces as an error instead of being taken for a fresh install.
