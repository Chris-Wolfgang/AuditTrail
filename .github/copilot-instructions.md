# Copilot Coding Agent Instructions

## Repository Summary

**Wolfgang.AuditTrail** is a real, released .NET library that adds atomic audit-row capture to EF Core `SaveChanges`/`SaveChangesAsync`. It intercepts the change tracker, writes a header row plus per-changed-column detail rows into the **same transaction** as the user's save, and ships as a family of NuGet packages plus a companion CLI tool.

**Repository Type**: Library (released, versioned — the current version is each src csproj's `<Version>`: every package shares one version, `v0.7.0` at the time of writing)
**Target Platforms**: `netstandard2.0`, `net6.0`, `net8.0`, `net10.0`, `net11.0` depending on project (see per-project TFMs below); the test projects target `net6.0`, `net8.0`, `net10.0` and `net11.0`
**Primary Language**: C#
**Size**: 6 src projects (5 NuGet packages + the CLI), 12 test projects, 1 benchmarks project, 3 example projects, 1 sample, ~35 documentation files

## Project Layout and Architecture

```
root/
├── AuditTrail.slnx
├── src/
│   ├── Wolfgang.AuditTrail.Abstractions/          # Shared contracts, no EF Core dependency
│   ├── Wolfgang.AuditTrail.EntityFrameworkCore/   # AuditingDbContext, interceptor, serializers, schema installer
│   ├── Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql/ # Optional PostgreSQL COPY bulk writer
│   ├── Wolfgang.AuditTrail.AspNetCore/            # Optional ASP.NET Core signed-in-user provider
│   ├── Wolfgang.AuditTrail.Cli/                   # `audittrail migrate` CLI (not yet packed/published)
│   └── Wolfgang.AuditTrail.TestKit.Xunit/         # Shipped xunit contract-test base for custom serializers
├── tests/
│   ├── Wolfgang.AuditTrail.AspNetCore.Tests.Unit/
│   ├── Wolfgang.AuditTrail.Cli.Tests.Unit/
│   ├── Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit/       # SQLite in-memory, runs on every PR
│   ├── Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql.Tests.Unit/
│   ├── Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql.Tests.Integration/ # Testcontainers: PostgreSQL COPY path
│   ├── Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Integration/ # Testcontainers: SQL Server, PostgreSQL, MySQL, Oracle, Db2
│   ├── Wolfgang.AuditTrail.EntityFrameworkCore.Schema.Tests.Integration/
│   ├── Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Smoke/
│   ├── Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Fuzz/        # FsCheck property-based fuzzing
│   ├── Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Concurrency/ # Coyote systematic concurrency testing
│   ├── Wolfgang.AuditTrail.EntityFrameworkCore.Tests.DocExamples/ # Compiles every XML-doc <example> block
│   └── Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Aot/         # Serializer unit suites as a Native AOT executable
├── benchmarks/Wolfgang.AuditTrail.EntityFrameworkCore.Benchmarks/
├── examples/    # Console, WebApi, AdventureWorks (SQL Server via Testcontainers) sample apps
├── samples/     # ShadowWorkload: long-running workload used by shadow.yaml
├── docs/        # ADRs, threat model, release/formatting/reproducible-build guides
└── .github/workflows/  # 25 workflows — see below
```

## Build and Validation Instructions

### Prerequisites
- .NET 11.0 SDK to build this repository (`global.json` pins 11.0.100 with `latestFeature` roll-forward). That is a build-tool requirement only: the packages ship for `netstandard2.0`, `net6.0`, `net8.0`, `net10.0` and `net11.0` (per package, see the README), and a consumer's project can target any of them
- Docker, for the Testcontainers-backed integration/schema-integration test projects (optional for a quick inner loop)

### Build

```bash
dotnet restore
dotnet build AuditTrail.slnx --configuration Release
```

Release builds treat all analyzer warnings as errors (`<TreatWarningsAsErrors>true</TreatWarningsAsErrors>` in `Directory.Build.props`).

### Test

```bash
# Fast unit suites (no Docker required)
dotnet test AuditTrail.slnx --configuration Release

# Integration tests (Docker required)
RunIntegrationTests=true dotnet test tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Integration
```

### Format

```bash
dotnet format --verify-no-changes   # local check; no workflow runs it
pwsh ./scripts/format.ps1           # apply fixes
```

## Continuous Integration Pipeline

`pr.yaml` is the main gate — a staged matrix (Linux → Windows → macOS, plus Linux and Windows ARM64) covering every TFM the src projects ship, plus a coverage gate (`CODECOV_MINIMUM` 95% on `src` assemblies, `CODECOV_TEST_MINIMUM` 100% on test assemblies) and gitleaks/DevSkim security scanning. CodeQL runs from `codeql.yaml`. `pr-benchmarks.yaml` adds a per-PR performance regression gate (delta vs. the PR's merge-base) for changes touching `src/`/`benchmarks/`. `release.yaml` triggers on a pushed `v*` tag and runs validate → pack → publish (NuGet.org via Trusted Publishing/OIDC, no long-lived API key) → docs deploy → artifact attestation. See `docs/RELEASE-WORKFLOW-SETUP.md` for the full release-process breakdown and `docs/WORKFLOW_SECURITY.md` for the security posture of the workflow files themselves.

## Agent Guidelines

- Follow `.editorconfig` (Allman braces, file-scoped namespaces, 4-space indent) and CLAUDE.md-style conventions already present throughout `src/` — 3 blank lines between members, multi-line argument lists with the opening paren on its own line.
- New async code must carry `ConfigureAwait(false)` on every `await` (including `await foreach`), thread `CancellationToken` through, and never use sync I/O — `BannedSymbols.txt` enforces this.
- Public API changes need a corresponding entry in `PublicAPI.Unshipped.txt` for the affected project (Abstractions, AspNetCore, EntityFrameworkCore, EntityFrameworkCore.Npgsql, and TestKit.Xunit all run `Microsoft.CodeAnalysis.PublicApiAnalyzers`).
- Before submitting changes: `dotnet build -c Release` (0 warnings), `dotnet test -c Release`, and `dotnet format --verify-no-changes` should all pass locally — CI runs the build and test gates on the full 3-OS matrix; it does not check formatting.
