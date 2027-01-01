# Release Workflow Setup Guide

This guide explains how to configure a repository to use the standard `release.yaml` workflow. The same checklist applies whether you are bootstrapping a new repo from `repo-template` or auditing an existing one.

## Overview

The release workflow runs when you **push a `v*` tag**. It attaches the assets to a draft GitHub Release and then publishes that release itself, so never click **Publish release** in the UI (see [Cutting a release](#cutting-a-release)). It implements a comprehensive validation and automatic deployment process that:
- ✅ Tests all target frameworks per test project on Windows
- ✅ Enforces the coverage gate (`CODECOV_MINIMUM` for production code, `CODECOV_TEST_MINIMUM` for test assemblies)
- ✅ Validates NuGet package integrity with smoke tests
- ✅ Automatically publishes to NuGet.org after validation passes
- ✅ Eliminates duplicate build work for faster releases

## Required Configuration

Complete the following one-time setup so that the workflow can publish releases:

### Configure NuGet.org Trusted Publishing (OIDC)

This repo does **not** use a long-lived `NUGET_API_KEY` secret. `publish-nuget` authenticates via [NuGet.org Trusted Publishing](https://learn.microsoft.com/nuget/nuget-org/trusted-publishing) — `NuGet/login@v1` exchanges this workflow run's GitHub OIDC token for a short-lived push token at publish time, so there is no long-lived credential stored in the repo at all.

**One-time setup:**

1. On [nuget.org](https://www.nuget.org/account/trustedpublishing), create a Trusted Publishing policy scoped to `Chris-Wolfgang/AuditTrail` and the `release.yaml` workflow.
2. In the repo, go to Settings → Secrets and variables → Actions → **Variables** (not Secrets) and add `NUGET_USER` set to the nuget.org account username the policy above belongs to.

**What this does:** `publish-nuget` reads `vars.NUGET_USER`, fails fast with a clear error if it's unset (*"vars.NUGET_USER is not set..."*), and otherwise calls `NuGet/login` to mint a push token scoped to this one run — nothing to rotate, nothing that outlives the job.

### Verify Branch Protection Rules

**Location:** Settings → Branches → main (or Settings → Rules → Rulesets)

> **Note:** Repos created from `repo-template` ship with `scripts/Setup-BranchRuleset.ps1`, which configures branch protection interactively (option `[1]` for single-developer mode, `[2]` for multi-developer mode). The script may not be present in older repos — if it is missing, configure the equivalent settings manually using the checklist below.

Ensure the following settings are enabled:

- ✅ **Require a pull request before merging**
  - **Single developer repos:** 0 approvals (default)
  - **Multi-developer repos:** 1+ approvals (recommended)
- ✅ **Require status checks to pass before merging**
  - Required checks should include the following status check contexts (the set the
    `main` ruleset requires; `scripts/Setup-BranchRuleset.ps1` creates it, and its
    `$requiredChecks` list is the source of truth if the two ever differ):
    - "Detect .NET Projects"
    - "Stage 1: Linux Tests (.NET 5.0-10.0) + Coverage Gate"
    - "Stage 2: Windows Tests (.NET 5.0-10.0, Framework 4.6.2-4.8.1)"
    - "Stage 3: macOS Tests (.NET 6.0-10.0)"
    - "Stage 4: Linux ARM64 Tests"
    - "Stage 5: Windows ARM64 Tests"
    - "Security Scan (DevSkim)"
    - "Security Scan (CodeQL) (csharp)"
    - "Secrets Scan (gitleaks)"
    - "Protected Files Guard"
    - "AOT smoke (linux-x64)"
    - "AOT smoke (linux-arm64)"
    - "ReSharper InspectCode"
    - "Reproducible build"
    - "actionlint"
    - "License audit"
    - "Changelog Fragment Check"
- ✅ **Require branches to be up to date before merging**
- ✅ **Require conversation resolution before merging**
- ✅ **Do not allow bypassing the above settings** (recommended, even for admins)
- ✅ **Restrict deletions**
- ✅ **Require linear history** (optional but recommended)

**What this does:** Ensures all code merged to `main` has passed comprehensive validation, preventing broken releases.

## Cutting a release

Releases here are meant to be **immutable**: once published, their assets can't change. So the
workflow attaches everything to a draft first and publishes last. Pushing the tag starts it.

**From the command line** (notes are generated):

```bash
git fetch origin
git tag vX.Y.Z origin/main
git push origin vX.Y.Z
```

**With your own notes:** on the **Releases** page choose **Draft a new release**, enter the tag
`vX.Y.Z` and the notes, and click **Save draft**. Then push the tag as above. The workflow finds
the draft, keeps your notes and appends the generated ones.

**Never click "Publish release".** The assets could no longer be attached, so the workflow
refuses such a release before it builds anything. To recover, delete the release and the tag,
then push the tag again. An immutable release's tag name can't be reused after deletion, so
in that case move to the next version.

A tag containing `-` (for example `v1.0.0-rc.1`) becomes a prerelease. Every tag that passes
validation is published to NuGet.org, prereleases included, so don't push one only to try the
workflow.

**Repository setting (one time, owner):** Settings → General → Releases → **Enable release
immutability**. Without it the workflow still publishes, and warns that the release isn't
immutable.

### Expected Workflow Behavior

1. **verify-release-commit** (Linux)
   - Refuses a release published in the UI, or a tag whose release is already published
   - Requires the tagged commit to be on `main`, and every check `main` requires to be green on its pull request

2. **validate-release** (Windows) and **secrets-scan-release** (Linux), in parallel
   - Requires every `src/` package version to equal the tag
   - Runs all framework tests and enforces the coverage gate (`CODECOV_MINIMUM` / `CODECOV_TEST_MINIMUM`)
   - Scans the history with gitleaks

3. **pack-and-validate** (Windows)
   - Packs the NuGet packages, smoke-tests installing them, and generates the SBOMs

4. **publish-nuget** (Windows)
   - Fails fast if `vars.NUGET_USER` isn't set
   - Exchanges this run's OIDC token for a short-lived NuGet.org push token via Trusted Publishing
   - Publishes the packages to NuGet.org

5. **trigger-docs** and **update-release-artifacts**, in parallel after publish-nuget
   - `trigger-docs` calls `docfx.yaml` to build and deploy the versioned API docs to `gh-pages`
   - `update-release-artifacts` generates the reproducible-build manifest, attests SLSA build
     provenance, attaches the packages, SBOMs, manifest, provenance and coverage report to the
     draft release, and publishes it

### Monitoring the Workflow

- **Actions Tab:** Shows workflow progress in real-time
- **Artifacts:** Each job uploads artifacts (coverage reports, packages)
- **Releases:** Check the Releases page after successful completion

## Troubleshooting

### "vars.NUGET_USER is not set" Error

**Problem:** The `publish-nuget` job fails immediately with this error.

**Solution:**
1. Add the `NUGET_USER` repository **variable** (Settings → Secrets and variables → Actions → Variables), not a secret — see [Configure NuGet.org Trusted Publishing](#configure-nugetorg-trusted-publishing-oidc) above.
2. Confirm a matching Trusted Publishing policy exists on nuget.org for `Chris-Wolfgang/AuditTrail` / `release.yaml`.
3. Re-run the failed jobs from the Actions tab (the tag is already pushed).

### Tests Fail on Specific Framework

**Problem:** Tests pass on some frameworks but fail on others (e.g., net462).

**Solution:**
1. Check the test logs for framework-specific issues
2. Fix compatibility issues in your code
3. Test locally: `dotnet test --framework net462`
4. Merge the fix, then delete the tag and push it again on the new merge commit. Re-running the old run would build the old commit.

### Coverage Below the Threshold

**Problem:** Workflow fails at coverage validation step.

**Solution:**
1. Review `CoverageReport/Summary.txt` artifact
2. Add tests for uncovered code paths
3. Ensure tests run on all frameworks
4. Merge the fix, then delete the tag and push it again on the new merge commit. Re-running the old run would build the old commit.

### Smoke Test Fails to Install Package

**Problem:** Package packs successfully but fails smoke test installation.

**Solution:**
1. Check package dependencies in `.csproj`
2. Verify framework compatibility in `<TargetFrameworks>`
3. Test locally: `dotnet pack` then try installing in a test project
4. Merge the fix, then delete the tag and push it again on the new merge commit

## Production Release Checklist

Before pushing a production release tag (e.g., `v1.0.0`):

- [ ] All tests pass on all platforms (pr.yaml workflow)
- [ ] Code coverage meets the gate (`CODECOV_MINIMUM` / `CODECOV_TEST_MINIMUM` in the workflow `env:`)
- [ ] Security scan shows no critical issues
- [ ] Version numbers updated in `.csproj` files
- [ ] Changelog fragments under `changelog/unreleased/` assembled into `CHANGELOG.md` with `scripts/changelog.ps1` (see `changelog/unreleased/README.md`); do not hand-edit `CHANGELOG.md`
- [ ] All PRs merged to `main` branch
- [ ] Local build succeeds: `dotnet build --configuration Release`
- [ ] Local tests pass: `dotnet test --configuration Release`

**Create a production release:** push the tag as described in [Cutting a release](#cutting-a-release).

**After workflow completes:**
- [ ] The release is published and shows as immutable: `gh release view vX.Y.Z --json isDraft,isImmutable`
- [ ] Verify packages appear on NuGet.org
- [ ] Test installing package from NuGet.org in a clean project
- [ ] Announce release (if applicable)

## Workflow Architecture

```
push of a v* tag
      │
      ▼
verify-release-commit
      │
      ├──────────────────────┐
      ▼                      ▼
validate-release     secrets-scan-release
      │                      │
      └──────────┬───────────┘
                 ▼
         pack-and-validate
                 │
                 ▼
           publish-nuget
                 │
      ┌──────────┴───────────┐
      ▼                      ▼
trigger-docs      update-release-artifacts
                  (draft → assets → publish)
```

## Key Improvements Over Previous Workflow

| Issue | Before | After |
|-------|--------|-------|
| **Framework Coverage** | Default framework only | All frameworks (net5.0-10.0, net462-481) |
| **Code Coverage** | Not enforced | Gate enforced (`CODECOV_MINIMUM` / `CODECOV_TEST_MINIMUM`) |
| **Package Validation** | None | Smoke test installation |
| **Deployment** | Incomplete publish script | Automatic publishing after validation |
| **Publish credential** | None | NuGet.org Trusted Publishing (OIDC) — no long-lived secret; fails fast if `vars.NUGET_USER` is unset |
| **GitHub Releases** | Not used | Created or completed as a draft by the workflow, then published (immutable) |
| **Build Efficiency** | Duplicate builds in each job | Build once per job with dependencies |
| **Test Logging** | No logger parameter | Console logging with verbosity |
| **Permissions** | Read-only | Write access for releases |

## Support

If you encounter issues not covered in this guide:

1. Check the [Actions tab](../../actions) for detailed logs
2. Review artifacts uploaded by failed jobs
3. Consult the [GitHub Actions documentation](https://docs.github.com/en/actions)
4. Open an issue in this repository with:
   - Workflow run URL
   - Error message and logs
   - Steps to reproduce
