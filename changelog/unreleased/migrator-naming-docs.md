type: docs
`AuditOptions.Schema` and the getting-started guide now say that the schema migrator builds the audit tables from `AuditOptions` alone: a `HasDefaultSchema` call, a naming convention or a column override on the audit entities in the application's model does not reach the tables it creates (#591).
