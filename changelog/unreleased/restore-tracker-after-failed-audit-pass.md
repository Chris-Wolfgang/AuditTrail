type: fix

`AuditingDbContext`: a save that fails in its audit pass (or at commit) now leaves the entities pending, so saving again writes them. Before, they stayed marked as saved although the transaction had rolled back, and a second `SaveChanges` wrote nothing (#819). A save inside a transaction the caller opened is unchanged.
