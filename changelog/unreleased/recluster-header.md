type: feature
`audittrail migrate --recluster-header` (and `AuditMigrationsOptions.ReclusterHeader`) moves an upgraded SQL Server header table's clustered index from `HeaderId` to `AuditSeq`, the layout a fresh install has. It rebuilds the table offline in one transaction (#742).
