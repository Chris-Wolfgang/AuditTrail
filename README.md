# Wolfgang.AuditTrail

An EF Core change-tracking library. Derive your `DbContext` from `AuditingDbContext` (or attach the auto-transaction interceptor) and every existing `context.SaveChangesAsync()` call site captures every Insert / Update / Delete via `ChangeTracker`, writing a row-by-row audit history — one **header** per changed entity plus per-column **detail** rows — into the **same transaction** as the user's save. Either both commit or both roll back, atomically. Uses EF Core's `IExecutionStrategy` under the hood so transient retries still work. **No call-site changes required.**

The header/detail-per-column schema is the same shape that [Z.EntityFramework.Plus.Audit](https://entityframework-plus.net/ef-core-audit) and the [ABP Framework auditing](https://abp.io/docs/latest/framework/infrastructure/audit-logging) use — chosen for queryability ("every change to `Customer.Email` ever") over the more common JSON-blob-per-change shape (Audit.NET, EntityFrameworkCore.AutoHistory).

[![NuGet](https://img.shields.io/nuget/v/Wolfgang.AuditTrail.EntityFrameworkCore.svg?logo=nuget&label=NuGet)](https://www.nuget.org/packages/Wolfgang.AuditTrail.EntityFrameworkCore)
[![NuGet downloads](https://img.shields.io/nuget/dt/Wolfgang.AuditTrail.EntityFrameworkCore.svg?logo=nuget&label=downloads)](https://www.nuget.org/packages/Wolfgang.AuditTrail.EntityFrameworkCore)
[![PR build](https://img.shields.io/github/actions/workflow/status/Chris-Wolfgang/AuditTrail/pr.yaml?event=pull_request_target&label=PR%20build&logo=github)](https://github.com/Chris-Wolfgang/AuditTrail/actions/workflows/pr.yaml)
[![Release](https://img.shields.io/github/actions/workflow/status/Chris-Wolfgang/AuditTrail/release.yaml?label=release&logo=github)](https://github.com/Chris-Wolfgang/AuditTrail/actions/workflows/release.yaml)
[![CodeQL](https://github.com/Chris-Wolfgang/AuditTrail/actions/workflows/codeql.yaml/badge.svg)](https://github.com/Chris-Wolfgang/AuditTrail/actions/workflows/codeql.yaml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/Chris-Wolfgang/AuditTrail/badge)](https://scorecard.dev/viewer/?uri=github.com/Chris-Wolfgang/AuditTrail)
[![Benchmarks](https://github.com/Chris-Wolfgang/AuditTrail/actions/workflows/benchmarks.yaml/badge.svg)](https://github.com/Chris-Wolfgang/AuditTrail/actions/workflows/benchmarks.yaml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![.NET](https://img.shields.io/badge/.NET-Multi--Targeted-purple.svg)](https://dotnet.microsoft.com/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?logo=github)](https://github.com/Chris-Wolfgang/AuditTrail)

---

## 📦 Packages

| Package | Purpose |
|---|---|
| `Wolfgang.AuditTrail.Abstractions` | Shared contracts (interfaces, attributes, entity types). No EF Core dependency. |
| `Wolfgang.AuditTrail.EntityFrameworkCore` | `AuditingDbContext` base class, auto-transaction `AuditSaveChangesInterceptor`, default serializers, DI helpers. Depends on EF Core 6+ Relational. |
| `Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql` | Optional PostgreSQL add-on: `NpgsqlCopyAuditBulkWriter`, an `IAuditBulkWriter` that writes large audit batches with the `COPY` protocol. Register with `services.AddNpgsqlAuditBulkWriter()`. |
| `Wolfgang.AuditTrail.AspNetCore` | Optional ASP.NET Core add-on: `HttpContextAuditUserProvider`, which records the user signed in to the current request. Register with `services.AddHttpContextAuditUser()`. |
| `Wolfgang.AuditTrail.TestKit.Xunit` | xunit contract-test bases (FsCheck-powered) for validating custom `IAuditValueSerializer` implementations. |

The five library packages above are published to NuGet.org under the **`Wolfgang.AuditTrail.*`** prefix.

```bash
dotnet add package Wolfgang.AuditTrail.EntityFrameworkCore
```

> **`audittrail` CLI tool** — a command-line companion (`audittrail migrate`) for installing the audit schema is included in the repo (`src/Wolfgang.AuditTrail.Cli`) and is **built from source** for now. Its standalone distribution (a `dotnet tool` or self-contained binaries on the GitHub Release) ships in a later release; it is not published to NuGet.

---

## 🚀 Quick start

Two integration models — pick whichever fits your codebase. **In both cases your `SaveChangesAsync` call sites stay exactly as they are today.**

### Model 1 — `AuditingDbContext` base class (recommended)

For new contexts or any context whose only base is `DbContext`. One word changes; nothing else does.

```csharp
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Wolfgang.AuditTrail;

// 1. Register audit services + your DbContext as normal.
services.AddEfCoreAuditing<MyUserProvider>(opts =>
{
    opts.Schema = null; // null = provider default (dbo / public / none)
});

services.AddDbContext<AppDbContext>(opts => opts.UseSqlServer(connStr));

// 2. Derive your DbContext from AuditingDbContext (the only line that changes).
public class AppDbContext : AuditingDbContext
{
    public AppDbContext(
        DbContextOptions<AppDbContext> options,
        IAuditUserProvider userProvider,
        AuditOptions auditOptions)
        : base(options, userProvider, auditOptions) { }

    public DbSet<Customer> Customers => Set<Customer>();
}

// 3. Save as usual. Audit rows are written in the same transaction.
ctx.Customers.Add(new Customer { Name = "Alice" });
await ctx.SaveChangesAsync();
```

### Model 2 — auto-transaction interceptor

For contexts already inheriting from a third-party base — `IdentityDbContext<TUser>`, multi-tenant bases, internal enterprise bases — that can't switch parents.

```csharp
services.AddEfCoreAuditing<MyUserProvider>();

services.AddDbContext<AppDbContext>((sp, opts) => opts
    .UseSqlServer(connStr)
    .UseAuditing(sp));        // <-- the only new DI line

// AppDbContext stays whatever it already was — EXCEPT for the
// modelBuilder.ApplyAuditing(...) call below. The interceptor can't
// reach into a sealed EF Core model, so the audit entity mappings
// have to be registered alongside the consumer's own model.
public class AppDbContext : IdentityDbContext<AppUser>
{
    private readonly AuditOptions _auditOptions;

    public AppDbContext(DbContextOptions options, AuditOptions auditOptions)
        : base(options) => _auditOptions = auditOptions;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyAuditing(_auditOptions);   // <-- the only other line
    }
}

// Save call sites are unchanged.
await ctx.SaveChangesAsync();
```

### Which one should I pick?

| Situation | Use |
|---|---|
| New `DbContext` | **Model 1 (`AuditingDbContext`)** |
| Context inherits from `DbContext` only | **Model 1** |
| Context inherits from `IdentityDbContext<TUser>` or another base | **Model 2 (interceptor)** |
| `EnableRetryOnFailure` enabled on the connection | **Model 1** (Model 2 throws at runtime — see [Retry caveat](#retry-strategy-caveat) below) |

### Retry-strategy caveat

EF Core's retrying execution strategies (e.g. `SqlServerRetryingExecutionStrategy` from `EnableRetryOnFailure`) refuse user-initiated transactions opened outside `strategy.ExecuteAsync(...)`. Model 1 handles this correctly because the base class owns the strategy wrap; Model 2's interceptor cannot, and throws a clear `InvalidOperationException` at the first save pointing you back at Model 1. If you're on Azure SQL or any other connection with retry enabled, derive from `AuditingDbContext`.

### Install the audit tables

Schema changes are a deployment step: the library never migrates the audit tables while the application starts. Run the `audittrail` CLI (built from source, see above) against the database before the application starts, and check the result at startup (.NET 8 and later):

```bash
audittrail migrate --provider sqlserver --connection-string-env AUDIT_DB            # add --dry-run to print the SQL
```

```csharp
await ctx.VerifyAuditSchemaAsync(); // throws AuditSchemaVersionMismatchException, naming 'audittrail migrate'
```

The first audited save on each connection runs the same check as a backstop. `MigrateAuditSchemaAsync()` is obsolete and will be removed in a later minor release.

Three end-to-end samples ship in [`examples/`](./examples):

- [Console](./examples/Wolfgang.AuditTrail.EntityFrameworkCore.Example.Console) — minimal SQLite demo that prints the audit history.
- [Web API](./examples/Wolfgang.AuditTrail.EntityFrameworkCore.Example.WebApi) — ASP.NET Core minimal API showing the on-behalf-of pattern (service account as `UserId`, authenticated human as `OnBehalfOfUserId`).
- [AdventureWorks](./examples/Wolfgang.AuditTrail.EntityFrameworkCore.Example.AdventureWorks) — SQL Server demo (via Testcontainers) against the well-known AdventureWorks sample schema, covering Insert/Update and a secondary-row add-then-remove scenario. Installs only the audit tables into an existing database with the migrator that `audittrail migrate` runs, then checks them with `VerifyAuditSchemaAsync()` as an application would at startup. Needs Docker to run.

---

## ✨ Features

| Feature | What it does |
|---|---|
| **Atomic audit writes** | Audit rows are persisted via the same `DbContext` as user data, so they share the user's transaction. Rollback = no orphaned audit history. |
| **Two-phase capture** | Writes the user's changes first, then materializes the audit rows from a `ChangeTracker` snapshot, so database-generated identity keys are resolved by the time the audit header is written. `AuditingDbContext` takes the snapshot after the user pass, before it is accepted, so columns set by `SavingChanges` interceptors (a `ModifiedAt` stamp) are captured too; the interceptor takes it in its own `SavingChanges`, so register it after any stamping interceptor. The `AuditingDbContext` base class drives both passes inside `IExecutionStrategy.ExecuteInTransactionAsync`; the optional interceptor drives them across `SavingChanges`/`SavedChanges`. |
| **Pluggable value serializer** | `IAuditValueSerializer` owns the detail-row column shape. v1 ships `StringAuditValueSerializer`; future binary / hybrid variants slot in without changing the contract. |
| **Pluggable entity-key serializer** | `IAuditEntityKeySerializer` controls how composite keys render into the `EntityKey` column. v1 default is pipe-delimited. |
| **Opt-out via `[NotAudited]` or `.NotAudited()`** | Apply at the class level to exclude an entity; apply at the property level to exclude a single column. Mirrors EF Core's `[NotMapped]`. The fluent form, `modelBuilder.Entity<Order>().Property(o => o.ChangeSeq).NotAudited()`, does the same without changing the class, and is kept in compiled models. Either one excludes. |
| **Redaction via `[AuditRedact]` or `.AuditRedact()`** | Apply to a property whose value must not be stored, such as a card number. A change still writes its detail row, so the trail shows who changed it and when, but `ValueText` is `null` and `ValueType` is `Redacted` (`AuditDetail.RedactedValueType`), so it can't be mistaken for a real `null`. Whether the column changed is still decided from its real values. `[NotAudited]` wins when both are set. |
| **Timestamps via `[CreatedAt]` / `[ModifiedAt]`** | Apply to a `DateTimeOffset` or `DateTime` property (or use `.IsCreatedAt()` / `.IsModifiedAt()`), and AuditTrail sets it to the current UTC time: both on insert, only the modified time on update. Every entity in one save gets the same instant, and the audit rows record it. A creation time the application already set on a new entity is kept; an update never changes it. The clock is the `TimeProvider` in the service container (`UseAuditing`) or the one passed to `AuditingDbContext`. A change to an owned entity alone, `ExecuteUpdate` and raw SQL do not stamp. |
| **Users via `[CreatedBy]` / `[ModifiedBy]`** | Apply to a `string` property (or use `.IsCreatedBy()` / `.IsModifiedBy()`), and AuditTrail sets it to the current user: both on insert, only the modifying user on update. The value is the `UserId` your `IAuditUserProvider` returns, so it matches the audit trail's own user column, and the audit rows record it. A creator the application already set on a new entity is kept; an update never changes it. A save that has a property to stamp fails when the provider returns no user. A change to an owned entity alone, `ExecuteUpdate` and raw SQL do not stamp. |
| **Stable names via `[AuditName]` or `HasAuditName(...)`** | Keeps a history under one name after a rename. On an entity it replaces `EntityType` (`EntityTable` stays the mapped table); on a property it replaces `ColumnName`; on a complex property it prefixes its members (`Dim_Width`). The fluent form wins over the attribute. The first audited save fails if two entity types, or two properties of one type, end up with the same name. |
| **Insert order (`AuditSeq`)** | Each header carries `AuditSeq`, numbered by the database in insert order (a sequence on SQL Server, identity on PostgreSQL, `AUTO_INCREMENT` on MySQL, a trigger on SQLite), so the trail reads in the order it was written even with several servers or imported rows. A fresh SQL Server install clusters the header table on it. See [getting started](docfx_project/docs/getting-started.md#insert-order-auditseq). |
| **Complex types** | Members of EF Core complex types (`ComplexProperty`, EF Core 8+) get one detail each, under their mapped column name (`Size_Width`). `[NotAudited]` on the member, the property or the complex type's class excludes them. Collections of complex types are not audited yet. |
| **Configurable schema + table names** | `AuditOptions.Schema`, `.HeaderTableName`, `.DetailTableName` — multiple apps can coexist in one database under different schemas. |
| **Microsecond timestamps** | `AuditedAtUtc` is `DateTime` UTC with `HasPrecision(6)` so resolution is identical across SQL Server, PostgreSQL, MySQL, and SQLite. |
| **On-behalf-of user identity** | `AuditHeader.UserId` records the service account; `OnBehalfOfUserId` records the authenticated human (web scenarios). |
| **Configurable delete capture** | `CaptureDeletedValues = false` (default) writes header only on Delete; `true` writes pre-delete column values for forensic audits. |
| **Same TransactionId per save** | All header rows produced by a single `SaveChanges` share a `Guid` so consumers can group "what changed together". |
| **Post-write hook** | `IAuditRowsWrittenHook` is called after a save's audit rows are inserted and before it commits, with the save's `TransactionId` and the rows. Entities it adds (an outbox entry carrying copies of the rows) are saved in the same transaction, unaudited; if it throws, the whole save rolls back. Register hooks in DI: `UseAuditing` picks them up, and an `AuditingDbContext` takes them through its constructor. Audit rows are read-only to a hook. |
| **Save mode** | `AuditOptions.SaveMode` chooses how the audit rows are written. `TwoPass` (the default) saves the data, then the audit rows, in one transaction, so values the database sets (identity keys, defaults, computed columns, rowversions) are read back first. `SinglePass` adds the rows before the save, so one `SaveChanges` writes both, atomically and with no owned transaction; the first save throws, listing every offending member, if any audited type has a value the database sets. `Automatic` takes one save when every type in it is app-generated (Guid keys) and the bulk writer does not apply, otherwise two. In one-save mode the post-write hook runs just before the save and must not call `SaveChanges`. |
| **Optional bulk-insert fast path** | `IAuditBulkWriter` + `AuditOptions.BulkInsertRowThreshold` let a provider-specific writer bypass EF Core's per-entity insert above a row threshold. The `Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql` package ships `NpgsqlCopyAuditBulkWriter` (PostgreSQL `COPY`); with no writer registered, every save uses the standard insert path. |

---

## 🎯 Supported Frameworks

This repo ships five NuGet packages, each with its own TFM matrix:

| Package | Target Frameworks |
|---|---|
| `Wolfgang.AuditTrail.Abstractions` | `netstandard2.0`, `net8.0`, `net10.0`, `net11.0` |
| `Wolfgang.AuditTrail.EntityFrameworkCore` | `net6.0`, `net8.0`, `net10.0`, `net11.0` |
| `Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql` | `net8.0`, `net10.0`, `net11.0` |
| `Wolfgang.AuditTrail.AspNetCore` | `net8.0`, `net10.0`, `net11.0` |
| `Wolfgang.AuditTrail.TestKit.Xunit` | `netstandard2.0`, `net8.0`, `net10.0`, `net11.0` |

The `audittrail` CLI (`src/Wolfgang.AuditTrail.Cli`) targets `net10.0` and is built from source; it isn't published to NuGet (see [Packages](#-packages)).

EF Core 6, 7, 8, 9, and 10 are all supported (the library targets the LTS `net6.0` / `net8.0` / `net10.0`, plus `net11.0`, which uses the EF Core 10 packages; an EF Core 7 consumer running on `net6.0+` or `net7.0+` resolves the appropriate TFM automatically).

See each package's NuGet page for the authoritative per-TFM compatibility matrix.

**Test matrix:** every pull request runs the test suite on five legs: linux-x64, linux-arm64 (`ubuntu-24.04-arm`), windows-x64, windows-arm64 (`windows-11-arm`) and macos-arm64. Each leg runs every test target framework that its runtime supports: the two x64 legs run all of them, and the two ARM64 legs and macOS run net6.0 and later. The Docker-backed integration suites run on linux-x64 only. The Native AOT smoke test publishes and runs a native binary on linux-x64 and linux-arm64.

## 🧪 Testing

Twelve test projects + the shipped TestKit contract base, spanning unit, integration, and specialty suites:

- **`tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit`** — SQLite in-memory, fast, runs on every PR.
- **`tests/Wolfgang.AuditTrail.Cli.Tests.Unit`** — CLI command/option parsing and error-path coverage.
- **`tests/Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql.Tests.Unit`** — unit tests for the Npgsql `COPY` bulk writer.
- **`tests/Wolfgang.AuditTrail.AspNetCore.Tests.Unit`** — unit tests for the ASP.NET Core user provider.
- **`tests/Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql.Tests.Integration`** — the `COPY` bulk writer against a real PostgreSQL container. Opt-in via `RunIntegrationTests=true`.
- **`tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Integration`** — Testcontainers against SQL Server 2022, PostgreSQL 16, MySQL 8.0, Oracle and Db2. Opt-in via `RunIntegrationTests=true`; the dedicated [`integration.yaml`](./.github/workflows/integration.yaml) workflow runs them on Linux with Docker pre-installed.
- **`tests/Wolfgang.AuditTrail.EntityFrameworkCore.Schema.Tests.Integration`** — schema-installer/migrator behavior against real provider containers.
- **`tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Smoke`** — end-to-end order-lifecycle scenario validating history reconstruction.
- **`tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Fuzz`** — FsCheck property-based fuzzing over the serializers, scheduled continuously.
- **`tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Concurrency`** — Coyote systematic concurrency testing over the schema installer's first-time-install path.
- **`tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.DocExamples`** — compiles every `<example><code>` block in the public API's XML docs against the current API on every PR.
- **`tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Aot`** — the serializer unit suites compiled as a Native AOT executable (xUnit v3 AOT); [`aot-smoke.yaml`](./.github/workflows/aot-smoke.yaml) publishes and runs it on linux-x64 and linux-arm64.
- **`src/Wolfgang.AuditTrail.TestKit.Xunit`** — shipped NuGet package containing `AuditValueSerializerContractTests<TSut>`. Inherit + provide `CreateSut()` and you get FsCheck-powered property tests plus boundary-value theories for every supported CLR type.

```bash
# Unit + smoke tests
dotnet test

# Integration tests (Docker required)
RunIntegrationTests=true dotnet test tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Integration
```

---

## 📈 Benchmarks

[`benchmarks/Wolfgang.AuditTrail.EntityFrameworkCore.Benchmarks`](./benchmarks/Wolfgang.AuditTrail.EntityFrameworkCore.Benchmarks) ships BenchmarkDotNet comparisons of plain `SaveChangesAsync` on an unaudited `DbContext` vs `SaveChangesAsync` on an `AuditingDbContext` across Insert, full Lifecycle (I→U→D), and MixedStates workloads. `MemoryDiagnoser` is enabled so allocation deltas are visible. A separate `ProviderSaveChangesBenchmarks` class extends the comparison to SQL Server and PostgreSQL via Testcontainers (run locally with `--filter '*ProviderSaveChangesBenchmarks*'`).

### Measured audit-write cost (insert workload, `--job short`)

Numbers below are from a local run on a single 14700HX laptop; absolute values vary, but the **ratio** column is the load-bearing data — that's the cost of adding auditing to an existing save.

| Provider | Batch | Without audit | With audit | **Time ratio** | **Alloc ratio** |
|---|---:|---:|---:|---:|---:|
| SQLite | 1 | 353 µs | 729 µs | 2.07× | 1.91× |
| SQLite | 10 | 630 µs | 3.3 ms | 5.24× | 4.73× |
| SQLite | 50 | 2.2 ms | 15.7 ms | 7.19× | 6.54× |
| SQL Server | 1 | 9.9 ms | 11.7 ms | 1.18× | 1.42× |
| SQL Server | 10 | 8.5 ms | 58.9 ms | 6.90× | 3.19× |
| SQL Server | 50 | 56.3 ms | 295.4 ms | 5.25× | 5.59× |
| PostgreSQL | 1 | 1.8 ms | 4.5 ms | 2.46× | 1.94× |
| PostgreSQL | 10 | 3.9 ms | 53.6 ms | **14.0×** | 4.80× |
| PostgreSQL | 50 | 4.1 ms | 110 ms | **26.7×** | 6.89× |

> **PostgreSQL:** the PostgreSQL rows above come from a `--job short` run, which is too noisy for these cases. A longer measurement ([`docs/POSTGRES-PERFORMANCE.md`](./docs/POSTGRES-PERFORMANCE.md)) puts the audited insert at about 4-6× the unaudited one at batch sizes 10 and 50. Don't set Npgsql's `MaxBatchSize` for audit performance: its default is already 1000, and lowering it to 100 or 10 did not make the audited save faster. For large saves, use the `COPY` bulk writer (`Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql`).

### CI gating

The per-PR gate is [`pr-benchmarks.yaml`](./.github/workflows/pr-benchmarks.yaml): for PRs that touch `src/` or `benchmarks/` it runs the SQLite-only suite and compares it with the PR's merge-base. [`benchmarks.yaml`](./.github/workflows/benchmarks.yaml) runs on pushes to `main` (and on demand), alerts when time or allocations regress beyond 2× the previous main-branch result, and publishes the chart to [`gh-pages/dev/bench`](https://Chris-Wolfgang.github.io/AuditTrail/dev/bench/). The multi-provider suite is opt-in (Docker required).

```bash
# SQLite-only fast suite (no Docker required)
dotnet run -c Release --project benchmarks/Wolfgang.AuditTrail.EntityFrameworkCore.Benchmarks -- \
  --filter '*Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks*'

# Cross-RDBMS suite (Docker required for SQL Server + PostgreSQL)
dotnet run -c Release --project benchmarks/Wolfgang.AuditTrail.EntityFrameworkCore.Benchmarks -- \
  --filter '*ProviderSaveChangesBenchmarks*'
```

---

## 🔍 Code quality

Strict analyzer stack — see the template-inherited [Directory.Build.props](./Directory.Build.props):

- **Microsoft.CodeAnalysis.NetAnalyzers** (built-in)
- **Roslynator.Analyzers**, **AsyncFixer**, **Microsoft.VisualStudio.Threading.Analyzers**
- **Microsoft.CodeAnalysis.BannedApiAnalyzers** + repo-wide [`BannedSymbols.txt`](./BannedSymbols.txt) enforcing async-first I/O
- **Meziantou.Analyzer**, **SonarAnalyzer.CSharp**

Warnings are errors in Release builds.

---

## 🛠️ Building from source

```bash
git clone https://github.com/Chris-Wolfgang/AuditTrail.git
cd AuditTrail
dotnet build AuditTrail.slnx -c Release
dotnet test AuditTrail.slnx -c Release
```

---

## ✅ Verify the build

The packages build deterministically — you can rebuild any release from source and
confirm the compiled assemblies match what was published to NuGet, without trusting
our CI. Each release attaches a `reproducible-build-manifest.json` with the expected
SHA-256 of every package and, after v0.5.0, of every `.dll` and `.pdb` inside them.
Full consumer-side procedure:
[docs/REPRODUCIBLE-BUILD.md](docs/REPRODUCIBLE-BUILD.md).

---

## 📚 Documentation

- **API reference:** <https://Chris-Wolfgang.github.io/AuditTrail/>
- **Benchmark chart:** <https://Chris-Wolfgang.github.io/AuditTrail/dev/bench/>
- **Verify the build:** [docs/REPRODUCIBLE-BUILD.md](docs/REPRODUCIBLE-BUILD.md)
- **Contributing guide:** [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 🤝 Contributing

Pull requests welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for build/test/PR guidelines and the analyzer configuration details.

---

## 📄 License

[MIT](LICENSE).
