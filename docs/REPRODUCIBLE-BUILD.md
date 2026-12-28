# Reproducible build — third-party verification

This library builds deterministically, so anyone can rebuild a released version
from source and confirm the compiled assemblies match what was published to NuGet.
This page is the **consumer-side** procedure: how *you* independently verify the
claim, without trusting our CI.

Tracks issue #65. Pairs with the internal reproducibility gate
(`.github/workflows/reproducible-build.yaml`, the canonical fleet copy). On every
pull request it packs every packable project under `src/` twice on Ubuntu, with a
full `git clean` in between, and fails unless every `.dll` and `.pdb` is
byte-identical and every `.nupkg` / `.snupkg` matches entry by entry. A Windows job
packs the same commit once and reports, without failing the run, how its hashes
compare with Ubuntu's.

## What makes the build reproducible

These settings, in `Directory.Build.props` unless noted, remove machine- and
time-dependent inputs from the compiled output:

- `<Deterministic>true</Deterministic>` — no timestamps / random GUIDs in the assembly.
- `ContinuousIntegrationBuild=true` — normalizes embedded source paths. Nothing sets
  it for you, not even in CI: the release build and the reproducibility gate pass it on
  the command line, and so must you when rebuilding (see below).
- `<EmbedUntrackedSources>true</EmbedUntrackedSources>` + the .NET SDK's built-in
  SourceLink (no `Microsoft.SourceLink.GitHub` package is referenced) — source
  references resolve to the exact commit rather than local paths.

`Directory.Build.targets` removes the last OS-dependent input: the SDK writes its
generated sources (`<Project>.AssemblyInfo.cs`, `*.AssemblyAttributes.cs`,
`*.GlobalUsings.g.cs`) with the build machine's newline, and the portable PDB
embeds and hashes them, so a Windows build and a Linux build used to differ in the
PDB, and through the PDB checksum and module version id in the DLL too. Its
`NormalizeGeneratedLineEndings` target rewrites those files to LF before compiling
the packable projects.

## What is guaranteed

Given the same source commit, the same .NET SDK **and the same .NET runtime patch
running the compiler**, the **compiled assemblies and symbols (`.dll` and `.pdb`,
every target framework)** are byte-for-byte identical on Linux, macOS and Windows.

The package files (`.nupkg` / `.snupkg`) are **not** byte-reproducible and are not
part of the guarantee: NuGet stamps the pack time into every zip entry, so two packs
of one commit differ even on one machine. Compare the assemblies inside them.

The runtime patch matters because the compiler records the version of the runtime it
ran on in the PDB. The SDK rolls the compiler forward to the newest installed patch
runtime, so a machine with a newer `Microsoft.NETCore.App` patch than the SDK's own
produces different PDB bytes. Set `DOTNET_ROLL_FORWARD=Disable` to pin the compiler
to the SDK's bundled runtime when comparing.

## Tooling

| Tool | Version |
| --- | --- |
| .NET SDK | The major that the tag's `global.json` pins (11.0 for v0.5.0), latest patch |
| OS | Any (Linux/macOS/Windows). `.dll` / `.pdb` match cross-OS; see [What is guaranteed](#what-is-guaranteed). |

`global.json` pins the SDK major (v0.5.0 and `main`: `"version": "11.0.100"`,
`"rollForward": "latestFeature"`), so `dotnet` refuses to build the repo with any
other major. Read the version from `global.json` in your clone of the tag. The Roslyn
compiler ships with the SDK, so a different SDK *major* can change the emitted IL.
The pin landed after v0.4.1 (#517); for v0.4.1 and earlier
tags there is no `global.json` in the clone, so install the latest **.NET 10** SDK
yourself. Run `dotnet --version` in the clone before packing and record it.

**Copyright year.** The assembly and package copyright is a literal string, never
taken from the build clock, so rebuilding a tag in a later year does not change the
metadata. Up to v0.4.1 it is `Copyright (c) Chris Wolfgang` (no year), set in each
`src/` project file; later releases take `Copyright (c) <years> Chris Wolfgang` from
`Directory.Build.props`.

## Verify a release

1. **Clone the source at the exact release tag** (replace `v0.2.0`):

   ```bash
   git clone --depth 1 --branch v0.2.0 https://github.com/Chris-Wolfgang/AuditTrail.git
   cd AuditTrail
   ```

2. **Pack in Release with the CI determinism flag:**

   ```bash
   dotnet pack src/Wolfgang.AuditTrail.Abstractions/Wolfgang.AuditTrail.Abstractions.csproj -c Release -p:ContinuousIntegrationBuild=true
   dotnet pack src/Wolfgang.AuditTrail.EntityFrameworkCore/Wolfgang.AuditTrail.EntityFrameworkCore.csproj -c Release -p:ContinuousIntegrationBuild=true
   dotnet pack src/Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql/Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql.csproj -c Release -p:ContinuousIntegrationBuild=true
   dotnet pack src/Wolfgang.AuditTrail.AspNetCore/Wolfgang.AuditTrail.AspNetCore.csproj -c Release -p:ContinuousIntegrationBuild=true
   dotnet pack src/Wolfgang.AuditTrail.TestKit.Xunit/Wolfgang.AuditTrail.TestKit.Xunit.csproj -c Release -p:ContinuousIntegrationBuild=true
   ```

3. **Compare the compiled assemblies with the release.** Never compare the package
   files with your own: the pack time is stamped into them. Compare the `.dll` and `.pdb`
   files inside.

   Releases after v0.5.0 list those hashes in the `reproducible-build-manifest.json`
   attached to the release (`schemaVersion` 2, `entries` under each package). With the
   manifest and your packs in `rebuilt/` (add `-o rebuilt` to the commands above):

   ```bash
   jq -r '.artifacts[] | .file as $f | .entries[] | "\(.sha256)  \($f)/\(.path)"' \
       reproducible-build-manifest.json | tr -d '\r' | sort > expected.txt
   mkdir extracted
   for p in rebuilt/*.nupkg rebuilt/*.snupkg; do
       unzip -q "$p" -d "extracted/$(basename "$p")"
   done
   (cd extracted && find * \( -name '*.dll' -o -name '*.pdb' \) -exec sha256sum --text {} +) \
       | sort > actual.txt
   diff expected.txt actual.txt && echo "Identical"
   ```

   Packages you did not rebuild show up as missing lines.

   v0.5.0 and earlier have no `entries`, and their release build did not pass
   `ContinuousIntegrationBuild`: the assemblies carry the build machine's paths, so a
   rebuild with the commands above does not match them. For those releases you can still
   compare two copies of a package, for example the one on nuget.org with the one attached
   to the GitHub release:

   ```bash
   unzip -o other.nupkg -d other && unzip -o published.nupkg -d published
   diff <(cd other && find . -name '*.dll' -exec sha256sum {} + | sort) \
        <(cd published && find . -name '*.dll' -exec sha256sum {} + | sort)
   ```

4. **Check where the published package came from.** Download the `.nupkg` attached to
   the GitHub release, not the one on nuget.org: nuget.org adds its own signature
   (`.signature.p7s`) to every package, so that copy has a different SHA-256 and no
   attestation, although every other entry is identical.

   ```bash
   sha256sum published.nupkg   # compare with "sha256" in reproducible-build-manifest.json
   ```

   Each of these files also has a SLSA build-provenance attestation in GitHub's
   attestation store (releases after v0.4.1 also attach it to the release as
   `AuditTrail-<tag>.intoto.jsonl`). Check that the package was built by this
   repository's release workflow (needs the GitHub CLI):

   ```bash
   gh attestation verify published.nupkg --repo Chris-Wolfgang/AuditTrail
   ```

   To check a nuget.org download, extract it and compare its `.dll` files as in step 3.

## Interpreting a mismatch

A different `.dll` or `.pdb` is not by itself proof of tampering: first rule out a
different SDK, a different runtime patch running the compiler (see
[What is guaranteed](#what-is-guaranteed)) or a different commit. A mismatch in the
`.dll` built from the release tag with the same SDK and runtime patch is the signal
that warrants a report.

## Report a discrepancy

If a rebuilt assembly's IL does not match the published package built with the
same SDK and commit, **do not** open a public issue with details first — follow
the [security policy](../SECURITY.md) and report privately via the repository's
Security tab. Include: the release tag, your exact `dotnet --version`, your OS,
and the differing file hashes.

## Independent attestations

Third parties are encouraged to publish verification attestations using
[Reproducible Builds](https://reproducible-builds.org/) project conventions (or a
service such as [vouchsafe.io](https://vouchsafe.io/)), pointing at the release
tag and the `reproducible-build-manifest.json` they verified against.
