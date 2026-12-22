type: internal
`scripts/Setup-BranchRuleset.ps1` now requires the same checks as the live main-branch ruleset plus `Changelog Fragment Check` (#639). It used to list 8 checks and would have dropped Protected Files Guard, both ARM64 stages, both AOT smoke checks, InspectCode, Reproducible build, actionlint and License audit on a re-run. The success message prints the same list.
