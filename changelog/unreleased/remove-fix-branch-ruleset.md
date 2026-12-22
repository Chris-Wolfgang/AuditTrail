type: internal
Removed `scripts/Fix-BranchRuleset.ps1` (#638). It renamed and disabled rulesets before checking its preconditions and never re-enabled the ones it disabled; the branch ruleset is now kept to the fleet standard centrally, so the repair script is no longer needed.
