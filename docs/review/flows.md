# Review flow map — AuditTrail

The thorough code review (`claude-sessions/standards/code-review.md`) uses this map. A **file pass** reads every file. A **flow pass** traces each flow below end to end, through every file it crosses, and checks the invariants listed against it. When a reviewer finds a flow that is missing, they add it here in the ledger PR.

## Areas

A file belongs to the first area whose pattern it matches.

| # | Area | Paths | Files | Lines (approx.) |
|---|---|---|---|---|
| 1 | src-core | `src/Wolfgang.AuditTrail.EntityFrameworkCore/`, `src/Wolfgang.AuditTrail.Abstractions/` | 92 | 10.5k |
| 2 | src-other-docs | the other `src/` projects (AspNetCore, Cli, Npgsql, TestKit.Xunit), `examples/`, `samples/`, `benchmarks/`, `docs/`, `docfx_project/`, `changelog/`, root `*.md`, `LICENSE` | 109 | 9.1k |
| 3 | tests-unit-a | `tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit/` files sorted by name up to `AuditUserIdRequiredTests.cs` | 41 | 9.1k |
| 4 | tests-unit-b | `tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit/` files from `AuditUserProviderTests.cs` on | 54 | 8.9k |
| 5 | tests-other | every other project under `tests/` | 94 | 8.7k |
| 6 | ci-build | `.github/`, `scripts/`, `.githooks/`, `.config/`, and the root build and config files (`Directory.Build.*`, `.editorconfig`, `.globalconfig`, `BannedSymbols.txt`, `global.json`, `*.slnx*`, `coverlet.runsettings`, `.gitleaks*`, `.gitattributes`, `.gitignore`, `.template-version`, `zizmor.yml`) | 76 | 15.7k |

## Invariants

| Id | Name | Meaning |
|---|---|---|
| I1 | atomicity | Audit rows commit in the same transaction as the business change, or not at all (ADR 0002). A failed, cancelled or rolled-back save leaves no audit rows and no pending audit state; a retrying execution strategy is rejected rather than allowed to split the two. |
| I2 | capture-fidelity | Every Added, Modified and Deleted entity produces exactly one header with the right `AuditOperation`; `[NotAudited]` types and properties are skipped; `CaptureDeletedValues` is honoured; store-generated keys and values are read after the save, not before. |
| I3 | ordering-identity | All headers of one save share one `TransactionId`; `Ordinal` is 0-based and follows the change-tracker walk; `HeaderId` and `AuditedAtUtc` come from the injected GUID and time sources, and `AuditedAtUtc` is UTC. |
| I4 | culture-invariance | `StringAuditValueSerializer` and `PipeDelimitedEntityKeySerializer` produce the same text under every culture and time zone, and every supported CLR type round-trips (including NaN/infinity, min/max, `DateTimeKind`, offsets, enums by name, byte arrays). |
| I5 | null-and-guards | Public entry points reject null arguments with `ArgumentNullException`; null property values, null key parts and composite keys are encoded unambiguously. |
| I6 | schema-safety | Table, schema and index names from `AuditOptions` are quoted for the provider; install and upgrade are idempotent; `__AuditSchemaVersion` records exactly the applied version; dry-run executes nothing; a missing table is told apart from other errors. |
| I7 | provider-parity | SQL Server, PostgreSQL and SQLite produce equivalent audit rows; the Npgsql `COPY` bulk path writes the same rows as the EF path and is used only when `CanHandle` and `BulkInsertRowThreshold` allow. |
| I8 | api-stability | Every public-surface change is tracked in the PublicAPI files, is compatible with the package-validation baseline, and keeps the documented versioning policy. |
| I9 | tfm-parity | Behaviour is the same on netstandard2.0, net6.0/net8.0/net10.0/net11.0; polyfills (`IsExternalInit`, required-member attributes) match the BCL; AOT/trim annotations are truthful. |
| I10 | fail-closed | A CI or release gate that cannot evaluate fails instead of passing. Coverage, mutation and benchmark floors read real results. |

## Flows

| Id | Flow | Path | Invariants |
|---|---|---|---|
| F1 | Audited save via base class | `AuditingDbContext.SaveChanges` / `SaveChangesAsync` → `EnsureAcceptAllChangesOnSuccess` → transaction → `AuditCapture` (`TryCaptureEntry`, `CapturePropertyValue`, `ColumnValueWriter`) → `PendingAuditEntry` / `PendingAuditValue` → `BuildHeaders` → `AuditHeader` / `AuditDetail` insert → `VerifyAuditCommitted` | I1 I2 I3 I5 |
| F2 | Audited save via interceptor | `DbContextOptionsBuilderExtensions.UseAuditing` / `ServiceCollectionExtensions.AddEfCoreAuditing<TUserProvider>` → `AuditSaveChangesInterceptor.SavingChanges[Async]` (`EnsureNonRetryingStrategy`, `EnsureUserEntriesAreSettled`, `BeginAudit`) → `SavedChanges[Async]` (`FinishAudit`) → `SaveChangesFailed[Async]` / `SaveChangesCanceledAsync` (`AbortAudit`, `RollbackSwallowingFailureAsync`) → `DbContextItemBag` cleanup | I1 I2 I3 I5 |
| F3 | Value and key serialization | `IAuditValueSerializer.Encode` / `Decode` → `StringAuditValueSerializer` → `IAuditValueWriter` / `IAuditValueReader` → `AuditValueColumn`; `IAuditEntityKeySerializer` → `PipeDelimitedEntityKeySerializer` | I4 I5 I9 |
| F4 | Bulk insert (PostgreSQL) | `AuditOptions.BulkInsertRowThreshold` → `IAuditBulkWriter.CanHandle` → `AddNpgsqlAuditBulkWriter` → `NpgsqlCopyAuditBulkWriter.Write[Async]` → `INpgsqlBinaryImporterFactory` / `NpgsqlBinaryImporterWrapper` | I1 I3 I7 |
| F5 | Model configuration | `AuditingDbContext.OnModelCreating` / `ModelBuilderExtensions.ApplyAuditing` → `AuditOptions` (`Schema`, `HeaderTableName`, `DetailTableName`, value columns) → header/detail entity and index shape | I6 I7 |
| F6 | Schema install and upgrade | `DbContextAuditSchemaExtensions.MigrateAuditSchemaAsync` / `AuditSchemaMigrator.RunAsync(dryRun)` → `AuditMigrationsDbContext` + `AuditMigrationsModelCacheKey[Factory]` → `AuditSchemaVersionStore` / `AuditSchemaVersion` → `AuditSchemaUpgrades` → `AuditSchemaInstaller.CreateTablesAsync` / `DropTablesAsync` → `TableNotFoundIndicators` | I6 I7 I1 |
| F7 | Migrate CLI | `Program` → `Migrate` command (connection string / env var, provider detection, schema and table options, `--dry-run`) → `IMigrateRunner` / `SchemaMigrateRunner` → F6 → `ExitCode` | I6 I5 I10 |
| F8 | Serializer contract tests | TestKit.Xunit `AuditValueSerializerContractTests<TSut>` + `InMemoryAuditValueBuffer` + `ExistingLocalTimeArbitrary` → used by this repo's tests and by third-party serializers | I4 I10 |
| F9 | Packaging and release | `Directory.Build.*` → pack (Abstractions, AspNetCore, EntityFrameworkCore, Npgsql, TestKit.Xunit; the Cli is `IsPackable=false`) → PublicAPI analyzers → package validation baseline → SourceLink / reproducible build / SBOM → `release.yaml` | I8 I9 I10 |
| F10 | CI gates | `pr.yaml` stages, `build-pr.ps1`, `tfm-parity.ps1`, coverage, stryker, fuzz, AOT smoke, coyote, integration and shadow workloads, cross-platform differential, benchmarks, CodeQL / semgrep / zizmor / security scans | I10 I9 I7 |
| F11 | Created/modified stamps | `[CreatedAt]` / `[ModifiedAt]` / `[CreatedBy]` / `[ModifiedBy]` and `TimestampBuilderExtensions` / `UserStampBuilderExtensions` → `StampAnnotation` → `StampPlan` (model check, first save) → `EntityStamper` (`TimeProvider`, `IAuditUserProvider` via `AuditCapture.GetRequiredUser`) before capture in `AuditingDbContext` and `AuditSaveChangesInterceptor` → restore on a failed save | I1 I2 I3 I5 |
| F12 | Save mode and single pass | `AuditSaveMode` → `AuditSavePlanner.EnsureSinglePassModel` / `AuditEntityPlan` (store-generated members, per model) → `SinglePassAudit` vs the two-pass path → `ChangeTrackerSnapshot` restore on failure | I1 I2 I3 |
| F13 | Audit sequence (`AuditSeq`) | header model (`ModelBuilderExtensions`) → provider-specific default (SQL Server sequence, PostgreSQL identity, SQLite trigger) → `AuditSchemaUpgrades` version 4 → 5 numbering of existing rows → bulk writer column list | I6 I7 |
| F14 | Names and redaction | `[AuditName]` / `HasAuditName` → `AuditNameAnnotation`; `[AuditRedact]` / `AuditRedactBuilderExtensions` → `AuditRedactAnnotation`; `[NotAudited]` / `NotAuditedBuilderExtensions` → `AuditedProperty` / `EntryProperties` → `AuditCapture` (a redacted value never reaches `AuditDetail`) | I2 I5 |
| F15 | Current user | `IAuditUserProvider` → `FixedAuditUserProvider` / `EnvironmentAuditUserProvider` / `CurrentPrincipalAuditUserProvider` / AspNetCore `HttpContextAuditUserProvider` (`AddHttpContextAuditUser`, `HttpContextAuditUserOptions`) → `AuditCapture.GetRequiredUser` (blank user fails the save) → `AuditHeader.UserId` / `OnBehalfOfUserId`; provider lifetime in `ServiceCollectionExtensions` | I2 I5 |
| F16 | Rows-written hooks | `IAuditRowsWrittenHook` / `AuditRowsWrittenEventData` → `AuditRowsWrittenHooks` → called after the audit rows are written, on both save paths and the bulk path | I1 I3 |
