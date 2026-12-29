type: feature

`Wolfgang.AuditTrail.Abstractions`, `Wolfgang.AuditTrail.AspNetCore` and `Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql` are marked trim- and AOT-compatible on net8.0 and later. The core package is not, because EF Core itself does not fully support trimming or Native AOT (#303).
