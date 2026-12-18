type: fix

On net6.0 and net8.0, `Wolfgang.AuditTrail.EntityFrameworkCore` now depends on the 8.0.x `Microsoft.Extensions.DependencyInjection.Abstractions` and `Microsoft.Bcl.TimeProvider` packages instead of 11.0.0, which declare those frameworks unsupported and printed a build warning in every consuming project.
