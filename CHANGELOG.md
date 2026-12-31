# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.7.0] - 2026-12-31

Minor release with new API and no breaking changes. The audit schema version stays at 5, so upgrading from
0.6.0 needs no database migration. If your service container has a `TimeProvider` registered, audit times and
ids now come from it.

### Added

- Add `[CreatedAt]` and `[ModifiedAt]` (fluent: `.IsCreatedAt()`, `.IsModifiedAt()`): AuditTrail sets the marked `DateTimeOffset` or `DateTime` properties to the current UTC time on insert and update, before it records the change. An `AuditingDbContext` constructor now takes a `TimeProvider` together with `IAuditRowsWrittenHook`s. (#809)
- `UseAuditing` now takes its clock from a `TimeProvider` registered in the service container, when there is one, for `AuditHeader.AuditedAtUtc`, the audit ids and `[CreatedAt]` / `[ModifiedAt]` properties. It always used the system clock before. (#809)
- Add `[CreatedBy]` and `[ModifiedBy]` (fluent: `.IsCreatedBy()`, `.IsModifiedBy()`): AuditTrail sets the marked `string` properties to the current user, the `UserId` from `IAuditUserProvider`, on insert and update, before it records the change. (#816)

### Fixed

- A failed audit pass no longer throws `InvalidOperationException` ("The association between entity types 'AuditHeader' and 'AuditDetail' has been severed") while putting the tracker back when the model maps `AuditDetail`'s relationship to `AuditHeader` with a restricting delete behaviour, so the retry saves the change. (#807)

### Documentation

- Add a usage example to `AddHttpContextAuditUser` in `Wolfgang.AuditTrail.AspNetCore`. (#805)

### Internal

- `PackageValidationBaselineVersion` advances to 0.6.0 for every package, now including `Wolfgang.AuditTrail.AspNetCore`, so the next release validates its API surface against what actually shipped. (#803)

## [0.6.0] - 2026-12-28

Minor release with breaking changes. Every package now shares one version, so
`Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql` goes from 0.2.0 to 0.6.0, and
`Wolfgang.AuditTrail.AspNetCore` is published for the first time.
Audit schema version is now 5 (0.5.0 was 2): run `audittrail migrate` before the upgraded application
saves anything. The first audited save on a connection checks the version and throws
`AuditSchemaVersionMismatchException` if the database has not been upgraded.

### Breaking changes

- A value `StringAuditValueSerializer` cannot record (a collection, a class or any other type without a text form) now fails the save with an error naming the entity and column, instead of storing the type's name in place of the value (#597). Mark such a property `[NotAudited]`, map it to a supported type with a value converter, or register a serializer that handles it. `Uri` values are now recorded as their original string. A shared-type entity, such as an implicit many-to-many join, is recorded under EF Core's name for it (for example `GalleryPainting`) instead of the `Dictionary<string, object>` type name. (#759)
- `AddEfCoreAuditing<TUserProvider>` now registers the user provider as a singleton instead of scoped, and `GetCurrentUser()` is still called on every save. Pooled (`AddDbContextPool`) and factory-built (`AddDbContextFactory`) contexts now work: they used to throw "Cannot resolve scoped service … from root provider", or share one provider across requests. A provider that took scoped services in its constructor must read the user at save time instead, for example through an accessor. A provider registered as scoped by hand now fails in `UseAuditing` with a message naming the fix. New prebuilt providers: `EnvironmentAuditUserProvider`, `CurrentPrincipalAuditUserProvider` and `FixedAuditUserProvider` (#599). (#786)
- Audit schema version 3: `AuditDetail.ValueType` is widened from 256 to 1024 characters, so the `Enum:` type name of an enum nested in a generic type no longer fails the save on providers that enforce the length; run `audittrail migrate` after upgrading, or the schema version check throws `AuditSchemaVersionMismatchException`. Existing rows are unchanged. (#721)

### Added

- New package `Wolfgang.AuditTrail.AspNetCore` (net8.0 and later): `AddHttpContextAuditUser()` registers `HttpContextAuditUserProvider`, which records the user signed in to the current request. The user id claim, an optional on-behalf-of claim and a fallback user id for anonymous requests and background work are configurable (#746). (#790)
- New `[AuditName]` attribute and `HasAuditName(...)` fluent method set the name written to `AuditHeader.EntityType` (on an entity) or `AuditDetail.ColumnName` (on a property), so a history keeps one name after a class or property is renamed. A name on a complex property prefixes its members. The fluent form wins over the attribute. The first audited save fails if two audited entity types, or two audited properties of one type, end up with the same name (#738). (#780)
- New `[AuditRedact]` attribute and `.AuditRedact()` fluent method: a change to a redacted property still writes its detail row (who and when), but its value is never stored. The row has a `null` `ValueText` and the `ValueType` `Redacted` (`AuditDetail.RedactedValueType`) (#706). (#779)
- `IAuditRowsWrittenHook`: a hook called after a save's audit rows are inserted and before its transaction commits, on both `AuditingDbContext` and `AuditSaveChangesInterceptor`, sync and async. It receives the context, the save's audit `TransactionId` and the headers with their details. Entities it adds are saved in the same transaction (unaudited); a throwing hook rolls back the data, the audit rows and its own writes; changing an audit row fails the save. `UseAuditing` resolves registered hooks from DI; `AuditingDbContext` and the interceptor gain constructors that take them. Not called for saves with no audit rows. Under a retrying execution strategy the hooks run again on a retry, after the failed attempt's writes are discarded. (#752)
- `AuditOptions.SaveMode` (#688) can write the audit rows in the same `SaveChanges` as the data. `AuditSaveMode.TwoPass`, the default, keeps today's two saves in one transaction. `AuditSaveMode.SinglePass` adds the rows to the change tracker before the save, so one save writes data and audit rows atomically, with no transaction of AuditTrail's own, under EF Core's own execution strategy; the bulk writer is not used, and the first save throws, listing every audited member the database sets, if the model has any. `AuditSaveMode.Automatic` takes one save when no entity type in the save needs a value the database sets and the bulk writer does not apply, and two otherwise. A type needs two saves when its key or an audited property is generated and is not a Guid that EF Core generates in the app (a key generated on add, or a property with a value generator, with no default SQL), or is a foreign key to such a key. The decision is made once per entity type and remembered on the model. Both `AuditingDbContext` and `AuditSaveChangesInterceptor` support it; in one-save mode the post-write hooks run just before the save, what they add joins it, and a hook that calls `SaveChanges` fails the save. (#757)
- New `AuditHeader.AuditSeq` (schema version 5, #571): the order the database stored each header in, numbered by the database, so the audit trail can be read in insert order even with several application servers or imported rows. SQL Server numbers it from a sequence and a fresh install clusters the header table on it (`HeaderId` becomes a non-clustered primary key); PostgreSQL uses an identity column; MySQL/MariaDB make it the `AUTO_INCREMENT` primary key with `HeaderId` unique; SQLite fills it with a trigger. Run `audittrail migrate`: the upgrade numbers existing rows in the order they were written (`AuditedAtUtc`, `TransactionId`, `Ordinal`) and new rows continue after them. An upgraded SQL Server table keeps its clustered key on `HeaderId`. (#784)
- `audittrail migrate --compress row|page` compresses the audit header and detail tables and their indexes: SQL Server `DATA_COMPRESSION` (rebuilt `ONLINE` on editions that support it), MySQL/MariaDB `ROW_FORMAT=COMPRESSED`; PostgreSQL and SQLite ignore it with a message. The library side is `AuditMigrationsOptions.Compression` (`AuditTableCompression.None|Row|Page`), which `AuditSchemaMigrator` applies after the schema commands on every run, including when the schema is already current, and includes in `--dry-run` scripts. A table already compressed that way is left alone. (#754)
- `modelBuilder.Entity<T>().NotAudited()` and `.Property(...).NotAudited()` exclude an entity type or a property from the audit without changing its class, alongside `[NotAudited]`. Either one excludes. The exclusion is a model annotation, so it is kept in compiled models (`dotnet ef dbcontext optimize`). (#750)
- New audit `HeaderId` and `TransactionId` values are time-ordered GUID v7 by default (was random `Guid.NewGuid()`), stamped from the context's `TimeProvider`, so audit inserts append to the key and `(TransactionId, Ordinal)` indexes instead of fragmenting them. SQL Server is the exception: it sorts `uniqueidentifier` by its last bytes first, which are random in a v7 value, so its indexes fill as they did before. On .NET 9+ this is `Guid.CreateVersion7`; net6.0/net8.0 use an equivalent internal generator. Existing rows are unaffected and there is no schema change; pass your own `guidProvider` to keep a different strategy. (#755)
- `AuditSchemaConstants.LatestSchemaVersion` gives the schema version this library installs, read at run time (#607). `AuditSchemaConstants.CurrentSchemaVersion` is now obsolete: as a constant it is copied into the calling assembly at compile time, so it went stale after a library upgrade until the caller was rebuilt. (#760)
- `AuditHeader.OccurredAtUtc` (nullable) records when a change happened at its source, separately from `AuditedAtUtc`, when this store recorded the row. Audit capture leaves it null; an import of another store's history sets it. Audit schema version 4 adds the column (nullable, no default, so existing rows read null); run `audittrail migrate` to upgrade. The Npgsql bulk writer writes it too. (#751)
- `audittrail migrate --recluster-header` (and `AuditMigrationsOptions.ReclusterHeader`) moves an upgraded SQL Server header table's clustered index from `HeaderId` to `AuditSeq`, the layout a fresh install has. It rebuilds the table offline in one transaction (#742). (#789)
- The library no longer expects applications to migrate the audit schema at startup: install and upgrade it with `audittrail migrate`, check it at startup with the new `VerifyAuditSchemaAsync()`, and the first audited save on each connection runs the same check as a backstop; a recorded version that differs from the one this build writes throws the new `AuditSchemaVersionMismatchException`, whose message names both versions and the `audittrail migrate` command. `MigrateAuditSchemaAsync()` is now obsolete and will be removed in a later minor release. (#692)
- The `AuditValueSerializerContractTests` base in Wolfgang.AuditTrail.TestKit.Xunit now also checks `float` NaN and infinities, nullable value types (`int?`, `decimal?`, `Guid?`, `DateTimeOffset?`, null included), and that a value encoded in one culture decodes the same in another (de-DE, tr-TR, fr-FR, ar-SA). A serializer that formats or parses with the current culture now fails the contract. (#747)
- `audittrail migrate --sparse-occurred-at` (SQL Server only) creates `AuditHeader.OccurredAtUtc` as a `SPARSE` column, on a fresh install or the upgrade to schema version 4; other providers ignore it with a message. The library side is the new `AuditMigrationsOptions.SparseOccurredAtUtc`, passed to a new `AuditMigrationsDbContext` constructor; it is deployment-only, so the runtime `AuditOptions` is unchanged. (#753)
- `Wolfgang.AuditTrail.Abstractions`, `Wolfgang.AuditTrail.AspNetCore` and `Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql` are marked trim- and AOT-compatible on net8.0 and later. The core package is not, because EF Core itself does not fully support trimming or Native AOT (#303). (#801)

### Fixed

- `audittrail migrate` (and `AuditSchemaMigrator.RunAsync`) no longer fails with "table already exists" on audit tables that have no recorded schema version (#594). Tables with exactly schema version 1's columns, as created before version tracking or by `EnsureCreated` on a 0.4.x build, are recorded as version 1 and upgraded, keeping their rows; the version table is created if it is missing. Tables with any other layout stop the migration with a message listing the expected and found columns. The guide now says how `net6.0` applications upgrade (the CLI) and what to do with tables created by the current release. (#763)
- An `AuditingDbContext` update audit now includes columns that a `SavingChanges` interceptor or event handler sets during the save (for example a `ModifiedAt` / `ModifiedBy` stamp); before, those columns were written to the row but got no audit detail. (#691)
- Members of EF Core complex types (`ComplexProperty`, EF Core 8+) are now audited: one detail per member, under the column name EF Core maps it to (for example `Size_Width`), for inserts, updates and deletes. `[NotAudited]` works on a member, on the property that holds the complex type, and on the complex type's class. A retried `AuditingDbContext` save no longer drops a change made only to a complex member. Collections of complex types (EF Core 10, stored as JSON) are not audited yet. (#733)
- The `audittrail` CLI references `Microsoft.Extensions.Hosting` 11.0.1, so it no longer pulls `System.Text.Json` 11.0.0 with its high-severity advisories (GHSA-jhxf-6qff-p2jg, GHSA-mr7c-36pq-2g89). (#581)
- `audittrail migrate` now detects the provider from the connection string's keys: `AttachDbFilename=` and `Database=orders.db` are SQL Server, and `Data Source=:memory:` is SQLite. (#675)
- The `audittrail migrate --dry-run` script (and `AuditSchemaMigrator.RunAsync` with `dryRun: true`) now includes the statement that records the schema version, and the CLI writes its header to stderr, so the redirected output can be applied as-is and a later migrate finds the schema current instead of failing with "table already exists". (#693)
- Two `audittrail migrate` runs (or `AuditSchemaMigrator.RunAsync` calls) that start together against the same database no longer fail one of them with "table already exists": the run that loses the race reads the schema version again and succeeds when the other run brought it to the current version. (#727)
- The Npgsql COPY bulk writer now escapes a double quote inside the audit schema or table name, as EF Core does, instead of producing a malformed `COPY` statement. (#680)
- An audited save whose `IAuditUserProvider` returns no `UserId` (null, empty or whitespace, including `default(AuditUser)`) now fails with an `InvalidOperationException` that names the provider, instead of a database NOT NULL error; as before, nothing from that save is committed. (#719)
- The default entity-key serializer now escapes `\` and `|` inside the parts of a composite key (as `\\` and `\|`), so keys such as `("a|b", "c")` and `("a", "b|c")` no longer share one history, and it drops trailing zeros from decimal key parts, so `1.0m` and `1.00m` give the same key. Single-part keys without decimals are unchanged; rows written before the upgrade keep their old key strings (ADR 0006). (#718)
- When the audit pass of an `AuditingDbContext` save fails, its audit rows are no longer left tracked on the context, so a later `SaveChanges` on the same context can no longer insert audit rows for the rolled-back change. (#650)
- When the `AuditSaveChangesInterceptor` audit pass, an `IAuditRowsWrittenHook` or the commit fails, the interceptor now puts the user's entries back in their pre-save state instead of clearing the change tracker (#586). A retry, such as an execution strategy re-running `ExecuteInTransaction`, used to find nothing to save and report success with no data written; it now saves the same changes again. The failed attempt's audit rows and the hooks' work are dropped from the tracker, and the hooks' work is accepted only after the commit. (#762)
- When another interceptor registered after `AuditSaveChangesInterceptor` throws from `SavingChanges`, the transaction the audit interceptor opened is now rolled back by the next `SaveChanges` on that context instead of being joined and committed by it. (#653)
- Each package's `THIRD-PARTY-NOTICES.md` is now generated from that package's own dependencies when it is packed, instead of one committed file shared by every package that went stale when dependencies were updated (#624). (#775)
- `NpgsqlCopyAuditBulkWriter` reads the audit column names from the EF model instead of hard-coding them, so bulk `COPY` saves work when a naming convention (such as `UseSnakeCaseNamingConvention()`) or a `HasColumnName` override renames the audit columns. (#652)
- On net6.0 and net8.0, `Wolfgang.AuditTrail.EntityFrameworkCore` now depends on the 8.0.x `Microsoft.Extensions.DependencyInjection.Abstractions` and `Microsoft.Bcl.TimeProvider` packages instead of 11.0.0, which declare those frameworks unsupported and printed a build warning in every consuming project. (#651)
- Schema migration and the schema version check now ask the database catalog whether `__AuditSchemaVersion` exists instead of matching English error text, so a fresh install works for a SQL Server or MySQL login with a non-English language, and a PostgreSQL connection, role or database error surfaces as an error instead of being taken for a fresh install. (#694)
- An `AuditingDbContext` save that a retrying execution strategy (`EnableRetryOnFailure`) retries after a transient failure in the audit pass or the commit now saves the user's changes again with exactly one set of audit rows, instead of saving no user rows and two audit sets and reporting success. (#689)

### Documentation

- The `AuditSaveChangesInterceptor` registration example in the XML docs now uses names that compile (`ExampleUserProvider`, `ShopDbContext`, `connectionString`), and is now compiled by the doc-example tests with the other examples. (#748)
- `AuditOptions.Schema` and the getting-started guide now say that the schema migrator builds the audit tables from `AuditOptions` alone: a `HasDefaultSchema` call, a naming convention or a column override on the audit entities in the application's model does not reach the tables it creates (#591). (#764)
- The PostgreSQL performance guide and README no longer recommend `MaxBatchSize(100)`: Npgsql's default is already 1000, so that setting lowers the cap, and a new benchmark (`NpgsqlMaxBatchSizeBenchmarks`) measured no speed-up from it; the guide now shows the measured numbers. (#696)
- Corrected stale statements: the reproducible-build guide now names the SDK major that `global.json` pins and the SDK's built-in SourceLink, the release checklist points to the changelog fragments and lists the current required checks, and the CLI package description no longer lists MySQL as supported. (#676)
- `THIRD-PARTY-NOTICES.md`, packed into every package, lists the dependency versions the packages restore today: FsCheck 3.6.0 and Npgsql 10.0.4, and no System.IO.Hashing, which only the removed SourceLink package brought in. (#710)
- The threat model now names `[NotAudited]` as the way to keep a sensitive column out of the trail and that the value serializer cannot mask one, because it never sees the column (use `[AuditRedact]` for that), and ADR 0001 now says a detail row holds one value per changed column, not an old and a new value. (#695)

### Internal

- Test projects now use one EF Core 10 patch (10.0.11) for SQLite and InMemory, and the schema integration tests drop their `Microsoft.Data.SqlClient` 8.0.0 pin so they run on the SqlClient version the `audittrail` CLI ships (#617). (#765)
- Capture now works from a per-entity-type audit plan built once from the finished model and stored as a runtime annotation on the entity type: whether the type is audited, its audited properties with their mapped column names (complex-type members included), and its key. Each save looks up one plan per entity type instead of up to three process-wide dictionary lookups per property, and the process-wide `[NotAudited]` and column-name caches, which never released entries, are gone. Audited output is unchanged. (#756)
- `PackageValidationBaselineVersion` advances to 0.2.0 / 0.5.0 now that the release is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#576)
- The "Build All Versioned Docs" workflow works again (#620): `.github/version-picker-template.html` is restored, the workflow finds `AuditTrail.slnx`, writes the site-root `versions.json` that the version picker reads, and puts the all-versions page at `versions/index.html` instead of overwriting the root redirect. (#771)
- `.github/copilot-instructions.md` now states the current package versions, the net11.0 target, the eleven test projects and where CodeQL runs. (#678)
- The `audittrail migrate` runner is now covered by unit tests against SQLite and no longer excluded from code coverage. (#674)
- `Wolfgang.AuditTrail.Abstractions` and `Wolfgang.AuditTrail.TestKit.Xunit` no longer enable implicit usings on their non-netstandard targets, so every target compiles the same explicit usings. (#681)
- The stale zizmor `dangerous-triggers` waiver for `pr.yaml`, which no longer uses `pull_request_target`, is removed. (#658)
- The protected-files guard now covers the license policy in `.github/license/` (it named a `.github/license-audit/` folder that does not exist), so a pull request cannot widen the license allowlist in the same change that needs it (#741). (#778)
- All packages now share one version: `Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql` moves from its own 0.2.0 to the family's version, and a release fails unless every package is at the release tag's version (#636). The PackageValidation baseline stays at the last published Npgsql version, 0.2.0. (#782)
- The protected-files guard now also covers `global.json`, `zizmor.yml` and every `stryker-config.json`, so a pull request cannot change the SDK pin, the Actions scanner's config or the mutation-score floor together with the code they judge (#645). (#767)
- Removed `scripts/Fix-BranchRuleset.ps1` (#638). It renamed and disabled rulesets before checking its preconditions and never re-enabled the ones it disabled; the branch ruleset is now kept to the fleet standard centrally, so the repair script is no longer needed. (#768)
- `scripts/Setup-BranchRuleset.ps1` now requires the same checks as the live main-branch ruleset plus `Changelog Fragment Check` (#639). It used to list 8 checks and would have dropped Protected Files Guard, both ARM64 stages, both AOT smoke checks, InspectCode, Reproducible build, actionlint and License audit on a re-run. The success message prints the same list. (#769)
- `scripts/Setup-BranchRuleset.ps1` now honours an explicit `-Repository Chris-Wolfgang/AuditTrail` instead of auto-detecting from the current directory, and fails when auto-detection returns nothing. (#667)
- The shadow-workload gate compares against the published 0.5.0 packages instead of 0.4.1. (#655)
- The shadow-workload gate reads its baseline package version from the EntityFrameworkCore project's `PackageValidationBaselineVersion`, so the post-release baseline bump can no longer leave it a release behind. (#709)
- The shadow workload now creates each scenario's database once outside the timed region and times only the scenario's own saves with `Stopwatch`, so a regression in audit capture is no longer hidden by per-iteration database setup. (#673)
- The scheduled SourceLink step-into check now also fails when the stepped-into frame is not under the deterministic `/_/` source root, instead of passing on the file name alone. (#663)
- Releases are cut by pushing a `v*` tag. The workflow attaches every asset to a draft release and then publishes it, so releases can be immutable (#578). (#788)

## [0.5.0] - 2026-12-07

Minor release. `Abstractions`, `EntityFrameworkCore`, `TestKit.Xunit` and `Cli` move to
0.5.0; `Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql` (versioned on its own) moves to 0.2.0
for the `net11.0` build, the `Ordinal` column in its COPY writer and the Npgsql dependency refresh.
Audit schema version is now 2: run `MigrateAuditSchemaAsync` (or `audittrail migrate`) after upgrading.

### Breaking changes

- `StringAuditValueSerializer` now writes `DateOnly`/`TimeOnly` in the round-trip `"o"` format and `Decode` returns `DateOnly`, `TimeOnly`, `TimeSpan` and `char` values as those types instead of `string`, while rows written in the old formats still decode (legacy `TimeOnly` rows at their stored minute precision). (#476)

### Added

- `AuditHeader` now carries an `Ordinal`: the zero-based position of the header within its transaction, in change-tracker order, so consumers can show what happened first inside a single `SaveChanges`. Indexed with `TransactionId`. Audit schema version is now 2; existing rows read `0` after the upgrade. (#480)
- The packages now ship a `net11.0` build (it references the same EF Core 10 provider packages as `net10.0`). (#537)
- `MigrateAuditSchemaAsync` (and `AuditSchemaMigrator.RunAsync`) now upgrade an existing audit schema version by version instead of only creating one from nothing, and throw rather than silently doing nothing when the database was written by a newer build of the library. (#365)

### Fixed

- The `audittrail` CLI no longer risks an `ObjectDisposedException` during shutdown when Ctrl+C arrives after a command has finished. (#355)
- The `audittrail` CLI writes its log file under the per-user temp directory instead of a `logs/` folder in the current directory, exits with code 130 (and "Cancelled.") on Ctrl+C instead of reporting an error, and its `--provider` help no longer presents `mysql` as supported. (#496)
- Pinned `System.Security.Cryptography.Pkcs` and `System.Security.Cryptography.Xml` to patched releases so restore no longer trips the `NU1902`/`NU1903` audit gate on five .NET denial-of-service advisories (CVE-2026-70162, CVE-2026-84008, CVE-2026-96958, CVE-2026-96959, CVE-2026-96960). Both packages arrived transitively; no audit behaviour changes. (#392)
- When the interceptor's audit pass fails and rolling back its owned transaction also fails (or the save's token is already cancelled), the original exception now surfaces and the `ChangeTracker` is still cleared, instead of the rollback exception replacing it. (#493)
- The NuGet packages no longer ask you to accept their MIT licence when you install them. (#495)
- `AuditValueSerializerContractTests.DateTime_with_random_kind_round_trips` no longer fails intermittently on a local time inside a daylight-saving spring-forward gap, which never existed and cannot round-trip. (#477)
- Trimmed and Native AOT apps no longer get trim-analysis warnings from AuditTrail's own code: `AddEfCoreAuditing<TUserProvider>` now declares the public-constructor requirement on `TUserProvider`, and the remaining warnings come only from EF Core's own annotations. (#478)

### Documentation

- XML docs and the interceptor's `acceptAllChangesOnSuccess: false` error message no longer claim `AuditingDbContext` supports `false` (neither integration model does); `IAuditBulkWriter`, `IAuditValueSerializer` and the schema-version docs now describe the shipped migrator and DI wiring. (#494)

### Internal

- `[NotAudited]` lookups on the save path are now cached per entity type and per property instead of reflecting (and allocating) on every `SaveChanges`. (#479)
- The package and assembly copyright now reads `Copyright (c) 2026 Chris Wolfgang`, a literal year set once in `Directory.Build.props` so rebuilding a release tag in a later year gives identical metadata. (#529)
- Dependency refresh: EF Core / Microsoft.Extensions 10.0.13, Testcontainers 4.16.0, FsCheck.Xunit 3.5.0 and DevSkim 1.0.100, plus `System.Security.Cryptography.Pkcs` 10.0.13 in the net10.0-only CLI and test projects. (#425)
- Dependency refresh: Npgsql 10.0.4 (direct pin on the net10.0/net11.0 provider slots and in the CLI), Serilog.Extensions.Hosting and Serilog.Settings.Configuration 11.0.0 in the CLI, and Microsoft.NET.Test.Sdk 18.12.0 / xunit.runner.visualstudio 4.0.2 in the test projects, with exact `[17.13.0]` / `[3.0.2]` pins on the net6.0 unit-test slot, which the newer versions drop. (#561)
- Multi-target projects no longer use implicit usings; every source file now declares the `using` directives it needs on each target framework. (#395)
- The schema-version-1 install DDL is frozen per provider (SQL Server, PostgreSQL, MySQL, SQLite) as test fixtures, captured from the migrator's own dry run, so later schema versions can be upgrade-tested from a genuine version-1 database. (#498)
- A per-provider convergence test now proves that a database installed at schema version 1 and upgraded step by step ends up with exactly the schema a fresh install produces, so a hand-written upgrade step that drifts from the model fails CI on SQL Server, PostgreSQL, MySQL and SQLite. (#498)
- The security-alerts triage script now refreshes the weekly summary issue's body as well as commenting on it, so the issue's headline reflects the current alert list instead of the first run's. (#401)
- `AuditValueSerializerContractTests` (TestKit.Xunit) now reports the decoded value when `Double_NaN_round_trips` fails, and `Enum_discriminator_includes_full_type_name` checks the full type name its name promises; member names are unchanged. (#497)
- A Native AOT run of the serializer unit tests (`tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Aot`) now proves the value and key serializers work under trimming and Native AOT. (#555)
- The schema-upgrade version-coverage guard is now exercised against a stub, which both proves it rejects a missing step and takes the unit test assembly to 100% line coverage. (#402)
- Fixed an XML doc cref in the Db2 benchmark fixture that could not resolve `CancellationToken`, which produced two code-scanning alerts. (#396)

## [0.4.1] - 2026-09-15

Patch release. Zero source or public-API changes — `Abstractions`,
`EntityFrameworkCore`, `TestKit.Xunit`, and `Cli` are a drop-in upgrade from
0.4.0. `Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql` is unchanged and
stays at 0.1.0.

### Internal (no consumer impact)

- `ProviderSaveChangesBenchmarks` (`benchmarks/`) now covers Oracle and Db2
  alongside the existing SQL Server/PostgreSQL/MySQL providers, and the
  MySQL case moved to a dedicated net8.0 build slot (Pomelo is still
  EF Core 9-capped).
  ([#291](https://github.com/Chris-Wolfgang/AuditTrail/issues/291),
  [#272](https://github.com/Chris-Wolfgang/AuditTrail/issues/272))
- Oracle and Db2 integration-test fixtures added alongside the existing
  SQL Server/PostgreSQL/MySQL coverage.
  ([#273](https://github.com/Chris-Wolfgang/AuditTrail/issues/273),
  [#274](https://github.com/Chris-Wolfgang/AuditTrail/issues/274))
- `benchmarks.yaml` now runs `ProviderSaveChangesBenchmarks` on every push to
  `main` and charts the results to a new `gh-pages` trend chart, separate
  from the existing SQLite-only chart — chart-only for now, doesn't gate.
  ([#293](https://github.com/Chris-Wolfgang/AuditTrail/pull/293))
- Absolute-floor threshold ported to `shadow.yaml`'s regression gate, same
  fix as 0.4.0's `#270` for `pr-benchmarks.yaml` — shared-runner jitter had
  produced repeat false positives on this gate specifically (`#276`,
  `#280`).
  ([#282](https://github.com/Chris-Wolfgang/AuditTrail/issues/282))
- `PackageValidationBaselineVersion` advanced to 0.4.0 across the packable
  projects, including first-time `EnablePackageValidation` on the Npgsql
  package.

## [0.4.0] - 2026-08-29

Minor release. Ships the first concrete `IAuditBulkWriter` implementation —
a new companion package targeting PostgreSQL's `COPY` protocol — and a
`TimeProvider`/`Guid`-provider constructor seam for deterministic audit-row
testing. No breaking changes; a drop-in upgrade from 0.3.0.

### Added

- **New package: `Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql` (0.1.0,
  first release)** — `NpgsqlCopyAuditBulkWriter`, a PostgreSQL-specific
  `IAuditBulkWriter` that streams audit rows through `NpgsqlConnection`'s
  binary `COPY` protocol instead of per-entity `INSERT`s once a save crosses
  `AuditOptions.BulkInsertRowThreshold`. Register via
  `AddNpgsqlAuditBulkWriter()`; every other provider keeps using the
  standard EF Core insert path unchanged. Ships as its own package
  specifically so `Npgsql` never becomes a transitive dependency of SQL
  Server/SQLite consumers — see
  [ADR-0005](docs/adr/0005-provider-specific-writers-live-in-companion-packages.md)
  for the policy this generalizes.
  ([#148](https://github.com/Chris-Wolfgang/AuditTrail/issues/148),
  [#248](https://github.com/Chris-Wolfgang/AuditTrail/issues/248),
  [#249](https://github.com/Chris-Wolfgang/AuditTrail/issues/249))
- **`TimeProvider`/`Guid`-provider constructor seam** — `AuditSaveChangesInterceptor`
  and `AuditingDbContext` gained optional `TimeProvider?`/`Func<Guid>?`
  constructor parameters so consumers can inject deterministic clocks/IDs
  for testing audit-row timestamps and transaction identifiers. Both
  default to the existing runtime behavior when omitted — no behavior
  change for existing callers.
  ([#259](https://github.com/Chris-Wolfgang/AuditTrail/pull/259))
- `THIRD-PARTY-NOTICES.md` at the repo root, generated from the existing
  license-audit gate output, listing the shipped runtime dependencies of
  each package and their licenses. Packed into the published packages
  (`Wolfgang.AuditTrail.Abstractions`, `.EntityFrameworkCore`,
  `.TestKit.Xunit`, `.EntityFrameworkCore.Npgsql`) alongside their
  `README.md`.
  ([#266](https://github.com/Chris-Wolfgang/AuditTrail/issues/266))

### Internal (no consumer impact)

- Absolute-floor threshold on the per-PR benchmark regression gate — a
  benchmark now only counts as regressed when it clears both the
  percentage threshold and an absolute nanosecond floor, since this suite's
  in-memory SQLite benchmarks are fast enough that shared-runner jitter
  alone can swing the percentage past threshold.
  ([#270](https://github.com/Chris-Wolfgang/AuditTrail/pull/270))
- `benchmarks.yaml` now auto-files a tracking issue when the post-merge
  trend-chart run fails, instead of failing silently with nobody watching.
  ([#271](https://github.com/Chris-Wolfgang/AuditTrail/pull/271))
- Provider integration-test fixtures (SQL Server, PostgreSQL, MySQL) skip
  gracefully when Docker isn't reachable on a local dev machine, but still
  fail the build outright in CI — a Docker outage on a GitHub-hosted runner
  is a real anomaly, not an expected gap, so it must never pass silently as
  a skipped test batch.
  ([#275](https://github.com/Chris-Wolfgang/AuditTrail/pull/275))

## [0.3.0] - 2026-08-25

Minor release. Adds a provider-neutral bulk-insert abstraction (no concrete
provider writer yet — see [#248](https://github.com/Chris-Wolfgang/AuditTrail/issues/248)
for the tracked follow-up) and closes out a full internal code-review pass —
CI security scoping, test-quality, and documentation-accuracy fixes. No
breaking changes; a drop-in upgrade from 0.2.1.

### Added

- **Provider-neutral bulk-insert abstraction** — `IAuditBulkWriter` and
  `AuditOptions.BulkInsertRowThreshold` let a provider-specific fast path
  (e.g. PostgreSQL `COPY`) bypass EF Core's per-entity insert for large audit
  batches. No concrete implementation ships yet; the core package stays
  provider-neutral, and every save falls back to the standard EF Core insert
  path when no writer is registered.
  ([#148](https://github.com/Chris-Wolfgang/AuditTrail/issues/148))

### Fixed

- `audittrail migrate` now observes Ctrl+C during a long-running schema
  migration instead of ignoring it — the CLI's cancellation token is wired
  through to `AuditSchemaMigrator.RunAsync`, which already supported one but
  was never given anything but the default.

### Internal (no consumer impact)

- Test-assembly code coverage is now instrumented and gated toward 100% on
  unit test classes, not just `src/`.
  ([#232](https://github.com/Chris-Wolfgang/AuditTrail/issues/232))
- Cross-platform differential testing (Linux/macOS/Windows × x64/ARM64) for
  `Tests.Unit`. ([#48](https://github.com/Chris-Wolfgang/AuditTrail/issues/48))
- Native AOT / trim compatibility smoke test, non-blocking pending an
  upstream EF Core Native AOT limitation.
  ([#53](https://github.com/Chris-Wolfgang/AuditTrail/issues/53))
- Coyote systematic concurrency testing over the schema installer's
  first-time-install path.
  ([#46](https://github.com/Chris-Wolfgang/AuditTrail/issues/46))
- Shadow-workload testing replaying mixed-traffic scenarios against the
  current source vs. the last-published release baseline.
  ([#43](https://github.com/Chris-Wolfgang/AuditTrail/issues/43))
- Per-PR benchmark regression gate — runs the benchmark suite on a PR's HEAD
  and its merge-base, posts a delta table, and fails on unacknowledged
  regressions. ([#64](https://github.com/Chris-Wolfgang/AuditTrail/issues/64))
- XML-doc example-rot detection — every `<example><code>` block in the
  public API's doc comments compiles against the current API on every PR.
  ([#52](https://github.com/Chris-Wolfgang/AuditTrail/issues/52))
- Full code-review pass: fixed documentation accuracy (README, release-process
  docs, XML doc comments), simplified repeated internal patterns, reduced
  allocations in the audit-capture hot path, tightened test assertions, and
  fixed a security-scoping gap in the PR pipeline's static-analysis job
  (it no longer holds an elevated token scope while building untrusted PR
  code).

## [0.2.1] - 2026-07-24

Maintenance and supply-chain-hardening release. **No public API changes** — a
drop-in upgrade from 0.2.0. The compiled assemblies are unchanged; this release
adds build-integrity evidence and internal quality gates.

### Added

- **SLSA build-provenance attestation** for every published `.nupkg`
  (`actions/attest-build-provenance`), verifiable with
  `gh attestation verify <pkg> --repo Chris-Wolfgang/AuditTrail`.
  ([#47](https://github.com/Chris-Wolfgang/AuditTrail/issues/47))
- **Reproducible-build manifest** (`reproducible-build-manifest.json`, per-package
  SHA-256) attached to each release, plus `docs/REPRODUCIBLE-BUILD.md` documenting
  how third parties independently verify the build.
  ([#65](https://github.com/Chris-Wolfgang/AuditTrail/issues/65))
- **Binary/ABI-compatibility gate** — SDK PackageValidation now validates each pack
  against the previous published version, so a non-major release cannot silently
  introduce a binary break.
  ([#51](https://github.com/Chris-Wolfgang/AuditTrail/issues/51))
- `SECURITY.md` gains "Release path & compromise scope" and "Verifying the supply
  chain" sections.
  ([#61](https://github.com/Chris-Wolfgang/AuditTrail/issues/61),
  [#47](https://github.com/Chris-Wolfgang/AuditTrail/issues/47))

### Changed

- Internal test and CI hardening (no consumer impact): approval/snapshot tests for
  the generated migration DDL ([#49](https://github.com/Chris-Wolfgang/AuditTrail/issues/49)),
  a continuous-fuzz suite over the serializers with a weekly workflow
  ([#42](https://github.com/Chris-Wolfgang/AuditTrail/issues/42)), and bumped
  benchmark dependencies
  ([#207](https://github.com/Chris-Wolfgang/AuditTrail/pull/207)).

## [0.2.0] - 2026-07-05

Minor release. Non-DI construction of the audit context no longer requires wiring
the default serializers by hand. Drop-in upgrade from 0.1.x — no public API surface
change, and existing DI-based setups are unaffected.

### Changed

- `AuditOptions.ValueSerializer` and `EntityKeySerializer` now default to
  `StringAuditValueSerializer` / `PipeDelimitedEntityKeySerializer` when left
  `null` — applied by the `AuditingDbContext` and `AuditSaveChangesInterceptor`
  constructors (in addition to `AddEfCoreAuditing`). Non-DI construction such as
  unit-test context factories and `IDesignTimeDbContextFactory` now works with a
  plain `new AuditOptions()`; previously it threw two sequential
  `ArgumentException`s. ([#185](https://github.com/Chris-Wolfgang/AuditTrail/issues/185))

## [0.1.1] - 2026-07-02

Maintenance release: dependency updates plus substantial internal test, CI, and
documentation hardening. **No public API changes** — a drop-in upgrade from 0.1.0.

### Changed

- `Wolfgang.AuditTrail.TestKit.Xunit` now depends on **FsCheck.Xunit 3.x**
  (was 2.16.x). Consumers inheriting the contract-test bases receive FsCheck 3.x
  transitively; the TestKit public surface is unchanged.
- Bumped shipped dependencies (`System.Memory`, `Microsoft.Extensions.*`) and
  test infrastructure (`Npgsql`, `Testcontainers.*`, `coverlet.collector`,
  `xunit.runner.visualstudio`, `Serilog.Settings.Configuration`).

### Fixed

- Testcontainers integration fixtures use the image-parameter builder
  constructors (the parameterless ones are obsolete — `CS0618`).
- Cleared a `VSTHRD103` false positive on `DbSet.Add` surfaced by the analyzer
  bump (EF Core's `AddAsync` is only for special value generators).

### Internal (no consumer impact)

- **Mutation testing (Stryker)** wired as a scheduled release-quality gate; the
  EF Core mutation score was hardened from 63.9% to ~79% via targeted tests
  (model configuration, serializer wire format, capture/schema branches,
  interceptor exception messages and sync path, null guards).
- New CI workflows: license audit (generates `THIRD-PARTY-NOTICES`), OSSF
  Scorecard, workflow-security (actionlint + zizmor), and build-reproducibility
  verification. All GitHub Actions are SHA-pinned.
- New docs: Architecture Decision Records (`docs/adr/`), a STRIDE threat model,
  a major-version migration-guide template, and a mutation-testing guide.

## [0.1.0] - 2026-06-28

First tagged release. The `Wolfgang.AuditTrail.*` package family is published to
NuGet.org. Multi-targets `netstandard2.0`, `net6.0`, `net8.0`, `net10.0` for
source projects; tests cover net462 → net10.0 inclusive.

### Added

- `Wolfgang.AuditTrail.Abstractions` — shared contracts (`IAuditUserProvider`,
  `IAuditValueSerializer`, `IAuditEntityKeySerializer`, `AuditOptions`,
  `[NotAudited]`, `AuditHeader` / `AuditDetail` entities).
- `Wolfgang.AuditTrail.EntityFrameworkCore` — two integration models:
  - **`AuditingDbContext`** base class (recommended): derive your context from it
    and call `SaveChangesAsync` as usual; audit rows are written atomically in the
    same transaction via `IExecutionStrategy.ExecuteInTransactionAsync` (composes
    correctly with `EnableRetryOnFailure`).
  - **`AuditSaveChangesInterceptor`** + `UseAuditing(serviceProvider)`: for
    contexts already inheriting from a third-party base (`IdentityDbContext<TUser>`,
    multi-tenant bases, etc.). Routes capture through `SavingChanges`/`SavedChanges`.
- `StringAuditValueSerializer` — v1 default value serializer (single
  `ValueText nvarchar(max)`).
- `PipeDelimitedEntityKeySerializer` — v1 default composite-key serializer.
- `Wolfgang.AuditTrail.TestKit.Xunit` — `AuditValueSerializerContractTests<T>` base for
  validating custom `IAuditValueSerializer` implementations.
- `Wolfgang.AuditTrail.EntityFrameworkCore.Schema.AuditSchemaMigrator` — provider-agnostic
  schema installer using EF Core's own `IMigrationsModelDiffer` +
  `IMigrationsSqlGenerator`. Supports SQL Server, PostgreSQL, MySQL, and SQLite
  from one codebase. Idempotent + transactional + version-stamped via
  `__AuditSchemaVersion`.
- `MigrateAuditSchemaAsync()` extension on `AuditingDbContext` for consumers
  who want to install the schema from application code without invoking the CLI.
- `Wolfgang.AuditTrail.Cli` — `audit` command-line tool. Provider auto-detected from
  the connection string; `--dry-run` prints the SQL without applying.
- Benchmarks: `Wolfgang.AuditTrail.EntityFrameworkCore.Benchmarks` (BenchmarkDotNet) covering
  Insert / Lifecycle / MixedStates workloads with SQLite, plus cross-RDBMS via
  Testcontainers (`ProviderSaveChangesBenchmarks`). Charts auto-publish to
  [gh-pages/dev/bench](https://Chris-Wolfgang.github.io/AuditTrail/dev/bench/).
- Two end-to-end example apps under `examples/` (Console, ASP.NET Core WebApi).
- Documentation:
  - `README.md` with quick-start, two-model integration matrix, retry-strategy
    caveat, benchmark numbers
  - `docs/POSTGRES-PERFORMANCE.md` — PostgreSQL `MaxBatchSize` tuning recipe
  - `docs/IDENTITY-SUBPACKAGE-DESIGN.md` — roadmap for the future
    `AuditingIdentity*DbContext` sub-package

### Notes for the first tagged release

- MySQL is **not** wired in the CLI as of this snapshot: Pomelo
  `EntityFrameworkCore.MySql` 9.0.0 caps at EF Core 9.x while the CLI targets
  EF Core 10. The CLI's `migrate` subcommand throws `NotSupportedException`
  with a clear message when invoked with `--provider mysql`. Re-enable when
  Pomelo ships an EF Core 10 release.
- `Wolfgang.AuditTrail.EntityFrameworkCore` targets `net6.0;net8.0;net10.0`. The schema
  migrator (`AuditSchemaMigrator`, `MigrateAuditSchemaAsync`) is gated on
  `NET8_0_OR_GREATER` because EF Core's design-time model API requires the
  newer runtime.

---

[Unreleased]: https://github.com/Chris-Wolfgang/AuditTrail/compare/v0.7.0...HEAD
[0.7.0]: https://github.com/Chris-Wolfgang/AuditTrail/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/Chris-Wolfgang/AuditTrail/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/Chris-Wolfgang/AuditTrail/compare/v0.4.1...v0.5.0
[0.4.1]: https://github.com/Chris-Wolfgang/AuditTrail/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/Chris-Wolfgang/AuditTrail/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/Chris-Wolfgang/AuditTrail/compare/v0.2.1...v0.3.0
