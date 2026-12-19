type: internal

The shadow-workload gate reads its baseline package version from the EntityFrameworkCore project's `PackageValidationBaselineVersion`, so the post-release baseline bump can no longer leave it a release behind.
