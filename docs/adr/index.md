# Architecture Decision Records

See [README.md](README.md) for the folder and [ADR 0000](0000-record-architecture-decisions.md) for the practice. Copy
[`TEMPLATE.md`](TEMPLATE.md) to add a record.

| ADR | Title | Status |
|---|---|---|
| [0000](0000-record-architecture-decisions.md) | Record architecture decisions | Accepted |
| [0001](0001-header-detail-per-column-schema.md) | Header/detail-per-column audit schema | Accepted |
| [0002](0002-same-transaction-atomicity.md) | Same-transaction atomicity via `IExecutionStrategy` | Accepted |
| [0003](0003-configurable-schema-and-table-names.md) | Configurable schema and table names | Accepted |
| [0004](0004-pipe-delimited-default-key-serializer.md) | Pipe-delimited default entity-key serializer | Accepted, amended by [0006](0006-escape-composite-key-parts-and-normalize-decimals.md) |
| [0005](0005-provider-specific-writers-live-in-companion-packages.md) | Provider-specific bulk writers live in companion packages, never core | Accepted |
| [0006](0006-escape-composite-key-parts-and-normalize-decimals.md) | Escape composite key parts and normalize decimal key parts | Accepted |
