type: feature
New package `Wolfgang.AuditTrail.AspNetCore` (net8.0 and later): `AddHttpContextAuditUser()` registers `HttpContextAuditUserProvider`, which records the user signed in to the current request. The user id claim, an optional on-behalf-of claim and a fallback user id for anonymous requests and background work are configurable (#746).
