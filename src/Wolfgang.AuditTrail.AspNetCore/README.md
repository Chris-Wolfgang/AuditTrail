# Wolfgang.AuditTrail.AspNetCore

Records the user signed in to the current ASP.NET Core request on every audit row written by [Wolfgang.AuditTrail.EntityFrameworkCore](https://www.nuget.org/packages/Wolfgang.AuditTrail.EntityFrameworkCore).

## Usage

```csharp
services.AddHttpContextAuditUser(options =>
{
    options.FallbackUserId = "anonymous"; // omit to fail a save when nobody is signed in
});
services.AddEfCoreAuditing<HttpContextAuditUserProvider>();
```

| Option | Default | Meaning |
|---|---|---|
| `UserIdClaimType` | `ClaimTypes.NameIdentifier` | Claim recorded as the user id. A user without it is recorded by `Identity.Name`. Use `"sub"` for JWTs with `MapInboundClaims = false`. |
| `OnBehalfOfClaimType` | none | Claim recorded as the on-behalf-of user, for impersonation. |
| `FallbackUserId` | none | User id for anonymous requests and for saves outside a request, such as background services. Without it, those saves fail. |

A signed-in user with neither the claim nor a name always fails the save, so it is never recorded as anonymous.

The provider is a singleton that reads the request on each save, so it works with `AddDbContext`, `AddDbContextPool` and `AddDbContextFactory`.

See the [project README](https://github.com/Chris-Wolfgang/AuditTrail) for full documentation.
