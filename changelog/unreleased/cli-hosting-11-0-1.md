type: fix

The `audittrail` CLI references `Microsoft.Extensions.Hosting` 11.0.1, so it no longer pulls `System.Text.Json` 11.0.0 with its high-severity advisories (GHSA-jhxf-6qff-p2jg, GHSA-mr7c-36pq-2g89).
