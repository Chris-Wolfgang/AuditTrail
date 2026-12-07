# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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

[Unreleased]: https://github.com/Chris-Wolfgang/AuditTrail/compare/v0.5.0...HEAD
[0.5.0]: https://github.com/Chris-Wolfgang/AuditTrail/compare/v0.4.1...v0.5.0
[0.4.1]: https://github.com/Chris-Wolfgang/AuditTrail/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/Chris-Wolfgang/AuditTrail/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/Chris-Wolfgang/AuditTrail/compare/v0.2.1...v0.3.0
