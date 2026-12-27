type: internal
The "Build All Versioned Docs" workflow works again (#620): `.github/version-picker-template.html` is restored, the workflow finds `AuditTrail.slnx`, writes the site-root `versions.json` that the version picker reads, and puts the all-versions page at `versions/index.html` instead of overwriting the root redirect.
