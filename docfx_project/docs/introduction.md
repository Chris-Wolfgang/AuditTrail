# Introduction

Welcome to Wolfgang.AuditTrail!

## Overview

Wolfgang.AuditTrail adds an audit trail to applications that use Entity Framework Core. Every Insert, Update and Delete that goes through `SaveChanges` / `SaveChangesAsync` is captured from the `ChangeTracker` and written as:

- one **`AuditHeader`** row per changed entity (operation, entity type and key, user, timestamp, and a `TransactionId` shared by everything one save changed), and
- one **`AuditDetail`** row per changed column (column name, value, value type).

The audit rows are written **in the same transaction** as the user's save, through EF Core's `IExecutionStrategy`, so either both commit or both roll back. Call sites do not change.

## Key Features

- **Atomic audit writes** - no orphaned audit history after a rollback.
- **Two integration models** - derive from `AuditingDbContext`, or attach the auto-transaction `AuditSaveChangesInterceptor` to a context that already has another base class (for example `IdentityDbContext<TUser>`).
- **Opt-out with `[NotAudited]` or `.NotAudited()`** - on an entity class to exclude the entity, or on a property to exclude one column. The fluent `.NotAudited()` on `EntityTypeBuilder` or `PropertyBuilder` does the same from `OnModelCreating`, for classes you can't change.
- **Redaction with `[AuditRedact]` or `.AuditRedact()`** - on a property whose value must not be stored: a change still writes its detail row (who and when), with a `null` value and the value type `Redacted`.
- **Timestamps with `[CreatedAt]` and `[ModifiedAt]`** (or `.IsCreatedAt()` / `.IsModifiedAt()`) - on a `DateTimeOffset` or `DateTime` property: AuditTrail sets it to the current UTC time on insert and update, and the audit rows record it.
- **Users with `[CreatedBy]` and `[ModifiedBy]`** (or `.IsCreatedBy()` / `.IsModifiedBy()`) - on a `string` property: AuditTrail sets it to the current user (the `UserId` your `IAuditUserProvider` returns) on insert and update, and the audit rows record it.
- **Stable names with `[AuditName]` or `HasAuditName(...)`** - the name written to `EntityType` or `ColumnName`, so an entity's or property's history keeps one name after the class or property is renamed.
- **Insert order** - `AuditHeader.AuditSeq` is numbered by the database as rows are stored, so the trail can be read in the order it was written.
- **Pluggable serializers** - `IAuditValueSerializer` (detail values) and `IAuditEntityKeySerializer` (entity keys); the defaults are `StringAuditValueSerializer` and `PipeDelimitedEntityKeySerializer`.
- **Configurable schema and table names** - `AuditOptions.Schema`, `HeaderTableName`, `DetailTableName`.
- **Schema install and upgrade** - the `audittrail migrate` CLI command (built from source) creates or upgrades just the audit tables as a deployment step; `VerifyAuditSchemaAsync()` checks the installed version at startup, and the first audited save checks it as a backstop.
- **Post-write hook** - `IAuditRowsWrittenHook` runs after a save's audit rows are inserted and before it commits, so an outbox entry carrying copies of the rows is written in the same transaction. A throwing hook rolls the whole save back.
- **One-save mode** - `AuditOptions.SaveMode` can write the audit rows in the same `SaveChanges` as the data when the database sets no audited value (`Automatic` decides per save, `SinglePass` always), with no owned transaction. The default, `TwoPass`, is unchanged.
- **Optional PostgreSQL bulk path** - `Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql` writes large batches with `COPY` above `AuditOptions.BulkInsertRowThreshold`.

## Getting Help

If you need help with Wolfgang.AuditTrail, please:

- Check the [Getting Started](getting-started.md) guide
- Review the [API Reference](../api/index.md)
- Visit the [GitHub repository](https://github.com/Chris-Wolfgang/AuditTrail)
- Open an issue on [GitHub Issues](https://github.com/Chris-Wolfgang/AuditTrail/issues)
