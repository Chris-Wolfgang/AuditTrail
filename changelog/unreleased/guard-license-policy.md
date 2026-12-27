type: internal
The protected-files guard now covers the license policy in `.github/license/` (it named a `.github/license-audit/` folder that does not exist), so a pull request cannot widen the license allowlist in the same change that needs it (#741).
