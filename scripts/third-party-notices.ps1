<#
.SYNOPSIS
    Audits the licenses of each shipped package's runtime dependencies and writes one
    THIRD-PARTY-NOTICES file per package.

.DESCRIPTION
    For every packable project under src/, runs dotnet-project-licenses over the restored
    project.assets.json (transitive, runtime dependencies only; dev-only tooling is removed
    by .github/license/packages-filter.json) and writes <OutputDirectory>/<ProjectName>.md.

    release.yaml packs each file into its package as THIRD-PARTY-NOTICES.md
    (-p:ThirdPartyNoticesDirectory=<OutputDirectory>), so every package lists exactly the
    dependencies it was built against (#624). license-audit.yaml runs the same script on
    every pull request, so a dependency under a license outside
    .github/license/allowed-licenses.json fails before it can be released.

    Requires: `dotnet restore` already run, and the dotnet-project-licenses tool
    (the version in .config/dotnet-tools.json; needs the .NET 7 runtime) on PATH or in
    ~/.dotnet/tools.

.PARAMETER OutputDirectory
    Folder to write the per-package notices into. Created when missing.

.EXAMPLE
    dotnet restore
    pwsh scripts/third-party-notices.ps1 -OutputDirectory artifacts/notices
#>
[CmdletBinding()]
param
(
    [Parameter(Mandatory = $true)]
    [string] $OutputDirectory
)

$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$toolDir  = Join-Path $HOME '.dotnet' 'tools'
if (-not (Get-Command 'dotnet-project-licenses' -ErrorAction SilentlyContinue) -and (Test-Path $toolDir)) {
    $env:PATH = "$env:PATH$([System.IO.Path]::PathSeparator)$toolDir"
}
if (-not (Get-Command 'dotnet-project-licenses' -ErrorAction SilentlyContinue)) {
    Write-Error "dotnet-project-licenses is not installed. Install the version listed in .config/dotnet-tools.json: dotnet tool install --global dotnet-project-licenses --version <version>"
    exit 1
}

# Packable = every csproj under src/ that does not set <IsPackable>false</IsPackable>.
$projects = @(
    Get-ChildItem -Path (Join-Path $repoRoot 'src') -Recurse -Filter '*.csproj' |
        Where-Object { (Get-Content $_.FullName -Raw) -notmatch '<IsPackable>\s*false\s*</IsPackable>' } |
        Sort-Object Name
)
if ($projects.Count -eq 0) {
    Write-Error "No packable projects found under src/."
    exit 1
}

New-Item -ItemType Directory -Force -Path $OutputDirectory | Out-Null
$OutputDirectory = (Resolve-Path $OutputDirectory).Path
$licenseConfig   = Join-Path $repoRoot '.github' 'license'
$scratch         = Join-Path ([System.IO.Path]::GetTempPath()) ("notices-" + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Force -Path $scratch | Out-Null

$failed = @()
try {
    foreach ($project in $projects) {
        $name = $project.BaseName
        $raw  = Join-Path $scratch "$name.md"
        Write-Host "License audit: $name"

        dotnet-project-licenses `
            --input $project.FullName `
            --use-project-assets-json -t `
            --packages-filter (Join-Path $licenseConfig 'packages-filter.json') `
            --licenseurl-to-license-mappings (Join-Path $licenseConfig 'licenseurl-mappings.json') `
            --allowed-license-types (Join-Path $licenseConfig 'allowed-licenses.json') `
            --outfile $raw --md
        if ($LASTEXITCODE -ne 0) {
            Write-Host "::error::Disallowed or unknown license in the dependencies of $name - see the output above."
            $failed += $name
            continue
        }

        $body = if (Test-Path $raw) { (Get-Content $raw -Raw).TrimEnd() } else { '' }
        if ([string]::IsNullOrWhiteSpace($body)) {
            $body = 'This package has no third-party runtime dependencies.'
        }

        $notice = @(
            '# Third-party notices'
            ''
            "Licenses of the transitive runtime dependencies of the ``$name`` package."
            'Dev-only tooling (analyzers, SourceLink, framework shims) is excluded: it is'
            'never distributed.'
            ''
            $body
            ''
        ) -join "`n"

        $target = Join-Path $OutputDirectory "$name.md"
        [System.IO.File]::WriteAllText($target, $notice, [System.Text.UTF8Encoding]::new($false))
        Write-Host "  wrote $target"
    }
}
finally {
    Remove-Item -Recurse -Force $scratch -ErrorAction SilentlyContinue
}

if ($failed.Count -gt 0) {
    Write-Error "License audit failed for: $($failed -join ', ')"
    exit 1
}
