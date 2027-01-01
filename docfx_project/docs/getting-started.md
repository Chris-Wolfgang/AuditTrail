# Getting Started

This guide will help you quickly get up and running with Wolfgang.AuditTrail.

## Prerequisites

- A project targeting a framework the packages ship for: `netstandard2.0`, `net6.0`, `net8.0`, `net10.0` or `net11.0` (per-package targets are in the README; the .NET 11 SDK is needed only to build this repository)
- EF Core 6 or later with a relational provider (SQL Server, PostgreSQL, SQLite, ...)

## Installation

### Via .NET CLI

```bash
dotnet add package Wolfgang.AuditTrail.EntityFrameworkCore
```

### Via Package Manager Console

```powershell
Install-Package Wolfgang.AuditTrail.EntityFrameworkCore
```

## Quick Start

There are two integration models. In both, existing `SaveChangesAsync` call sites stay exactly as they are.

### Model 1 - `AuditingDbContext` base class (recommended)

```csharp
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Wolfgang.AuditTrail;

// 1. Register the audit services and your DbContext.
services.AddEfCoreAuditing<MyUserProvider>();
services.AddDbContext<AppDbContext>(opts => opts.UseSqlServer(connStr));

// 2. Derive your DbContext from AuditingDbContext.
public class AppDbContext : AuditingDbContext
{
    public AppDbContext(
        DbContextOptions<AppDbContext> options,
        IAuditUserProvider userProvider,
        AuditOptions auditOptions)
        : base(options, userProvider, auditOptions) { }

    public DbSet<Customer> Customers => Set<Customer>();
}

// 3. Save as usual. The audit rows are written in the same transaction.
ctx.Customers.Add(new Customer { Name = "Alice" });
await ctx.SaveChangesAsync();
```

### Model 2 - auto-transaction interceptor

For a context that already inherits from another base class, such as `IdentityDbContext<TUser>`:

```csharp
services.AddEfCoreAuditing<MyUserProvider>();
services.AddDbContext<AppDbContext>((sp, opts) => opts
    .UseSqlServer(connStr)
    .UseAuditing(sp));

public class AppDbContext : IdentityDbContext<AppUser>
{
    private readonly AuditOptions _auditOptions;

    public AppDbContext(DbContextOptions options, AuditOptions auditOptions)
        : base(options) => _auditOptions = auditOptions;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyAuditing(_auditOptions);
    }
}
```

### Which one should I pick?

| Situation | Use |
|---|---|
| New `DbContext`, or one that inherits from `DbContext` only | Model 1 (`AuditingDbContext`) |
| Context inherits from `IdentityDbContext<TUser>` or another base | Model 2 (interceptor) |
| `EnableRetryOnFailure` is enabled on the connection | Model 1 (the interceptor throws at runtime with retrying strategies) |

### Transactions

Both models write the audit rows in the same database transaction as the data. If you began a
transaction on the context yourself (`Database.BeginTransaction`), the save joins it and the
audit rows commit or roll back with it.

An ambient `System.Transactions.TransactionScope` is not supported. A save does not look for
one: it begins its own transaction, which EF Core refuses while an ambient transaction is
active, so the save fails. Begin the transaction on the context instead.

### Who made the change (`IAuditUserProvider`)

Every audit header records a user. The app decides where that user comes from: register an
`IAuditUserProvider`, and AuditTrail calls its `GetCurrentUser()` on every save. The provider
is a singleton, so it works the same with `AddDbContext`, `AddDbContextPool` and
`AddDbContextFactory`. Read the user inside `GetCurrentUser()` from something that knows the
current request or job, not in the constructor.

| App | Provider |
|---|---|
| Desktop, console or service running as the user | `EnvironmentAuditUserProvider` (OS account; `includeDomain: true` for `DOMAIN\name`) |
| App that sets `Thread.CurrentPrincipal` (WPF/WinForms sign-in, WCF, jobs run as a user) | `CurrentPrincipalAuditUserProvider` (optional fallback id, otherwise it throws) |
| Job, import or seeding under one known identity; tests | `FixedAuditUserProvider` |
| ASP.NET Core | `HttpContextAuditUserProvider`, from the `Wolfgang.AuditTrail.AspNetCore` package |

```csharp
// A provider with constructor arguments is registered as an instance first;
// AddEfCoreAuditing keeps it.
services.AddSingleton<IAuditUserProvider>(new FixedAuditUserProvider(new AuditUser("nightly-import")));
services.AddEfCoreAuditing<FixedAuditUserProvider>();
```

```csharp
// ASP.NET Core: record the user signed in to the current request.
services.AddHttpContextAuditUser(options =>
{
    options.FallbackUserId = "anonymous"; // omit to fail a save when nobody is signed in
});
services.AddEfCoreAuditing<HttpContextAuditUserProvider>();
```

`HttpContextAuditUserProvider` records the `ClaimTypes.NameIdentifier` claim, or the identity's
name when the user has no such claim. Set `UserIdClaimType` to read another claim (`"sub"` for
JWTs with `MapInboundClaims = false`) and `OnBehalfOfClaimType` to record an impersonated user.
`FallbackUserId` covers anonymous requests and saves outside a request, such as in a background
service. A signed-in user with neither the claim nor a name fails the save rather than being
recorded as the fallback. `CurrentPrincipalAuditUserProvider` differs: it records its fallback
for an authenticated identity that has no name.

A provider registered as scoped by hand can't be used by a pooled or factory-built context,
because those build their options once from the root provider; `UseAuditing` says so when it
happens.

### Create the audit tables

Installing and upgrading the audit tables is a deployment step, not something the
application does while it starts. Run the `audittrail` CLI (built from source, see the
README) against the database before the application starts:

```bash
audittrail migrate --provider sqlserver --connection-string-env AUDIT_DB
audittrail migrate --provider sqlserver --connection-string-env AUDIT_DB --dry-run > audit.sql
```

The command builds the audit tables from `AuditOptions` alone: `Schema`, `HeaderTableName`
and `DetailTableName`. It does not read your `DbContext`'s model, so a `HasDefaultSchema`
call, a naming convention (snake_case and the like) or a column override on the audit
entities in your `OnModelCreating` does not reach the tables it creates, and the first
audited save then fails on a table or column that does not exist. Put the audit tables in a
schema with `AuditOptions.Schema` and pass the same value as `--schema`; rename them only
through `HeaderTableName` / `DetailTableName` and `--header-table` / `--detail-table`; and
leave their column names to the library.

`--dry-run` changes nothing. It writes the complete script to stdout, including the
statement that records the schema version, and its informational header to stderr, so the
redirected file can be reviewed and applied as it is; a later `audittrail migrate` then
finds the schema current.

On SQL Server, `--sparse-occurred-at` creates `AuditHeader.OccurredAtUtc` as a `SPARSE`
column. A `NULL` then takes 0 bytes instead of 8, and a set value takes 12, so it saves space
while fewer than about two thirds of the rows are imported history (see
[Importing audit rows](importing-audit-rows.md)). It applies when the column is created: on a
fresh install, or by the upgrade to schema version 4. An existing column is left as it is,
and other providers ignore the option. Every deployment of one database must pass the same
choice, and so must any migrations you generate yourself for the audit tables.

`--compress row` or `--compress page` compresses the audit tables and their indexes. Audit
data is written once, read rarely and repetitive, so it compresses well, at a CPU cost on
every write. SQL Server uses `DATA_COMPRESSION` (every edition since 2016 SP1); MySQL and
MariaDB use `ROW_FORMAT=COMPRESSED` for either mode; PostgreSQL and SQLite have no
table-level compression and ignore the option. A table that is not yet compressed this way
is rebuilt, which on a large audit table takes time and can block writes; SQL Server
rebuilds `ONLINE` on editions that support it. The check runs on every migrate, so turning
compression on later works, and a table already compressed is left alone. From code, set
`AuditMigrationsOptions.Compression` (and `SparseOccurredAtUtc`) on the
`AuditMigrationsDbContext` you pass to `AuditSchemaMigrator.RunAsync`.

On .NET 8 and later, check the installed version at startup. A database the command has
not installed or upgraded fails here with `AuditSchemaVersionMismatchException`, whose
message names both versions and the `audittrail migrate` command:

```csharp
await ctx.VerifyAuditSchemaAsync();
```

The first audited save on each connection runs the same check as a backstop.
`MigrateAuditSchemaAsync()` is obsolete and will be removed in a later minor release.

#### Tables created without a recorded version

Audit tables created before version tracking existed, or by `EnsureCreated`, the obsolete
`AuditSchemaInstaller` or your own EF migration, have no row in `__AuditSchemaVersion`. When
`audittrail migrate` finds such tables with exactly schema version 1's columns, it records
them as version 1 and upgrades them from there, creating the version table if it is missing;
the rows already in them are kept. Tables with any other layout stop the command with a
message that lists the columns it expected and found. Tables created by this release are
already current: record version `AuditSchemaConstants.LatestSchemaVersion` in
`__AuditSchemaVersion` (`Id` 1) instead of running the command over them.

The migrator runs on .NET 8 and later. An application that targets `net6.0` upgrades its
audit tables by running the `audittrail` CLI from a deployment machine or pipeline; the
CLI needs only the connection string, not the application.

### Insert order (`AuditSeq`)

`AuditHeader.AuditSeq` (schema version 5) is the order the database stored each header in,
numbered by the database: sort by it to read the trail in insert order, which neither the ids
nor `AuditedAtUtc` can promise once several servers write or rows are imported. Never set it.
EF reads it back after an insert, so a saved header carries its number, except on SQLite,
where a trigger numbers the row just after the insert and the saved object keeps 0.

How each provider numbers it:

| Provider | New rows | Table layout on a fresh install |
|---|---|---|
| SQL Server | sequence `<HeaderTable>_AuditSeq` as the column default | clustered on `AuditSeq` (fill factor 100); `HeaderId` is a non-clustered primary key |
| PostgreSQL | identity column | `HeaderId` primary key; unique index on `AuditSeq` |
| MySQL / MariaDB | `AUTO_INCREMENT` | `AuditSeq` is the primary key (InnoDB clusters on it); `HeaderId` is unique |
| SQLite | `AFTER INSERT` trigger copying the `rowid` | `HeaderId` primary key; index on `AuditSeq` |

The upgrade to version 5 numbers the rows already there in the order they were written
(`AuditedAtUtc`, then `TransactionId`, then `Ordinal`), in one statement, and new rows continue
after them. On SQL Server an upgraded table keeps `HeaderId` as its clustered key; only a fresh
install clusters on `AuditSeq`, unless you ask for it (below). On MySQL the upgrade moves the primary key, which rebuilds the
table.

`audittrail migrate --recluster-header` gives an upgraded SQL Server table the fresh layout:
`AuditSeq` clustered, `HeaderId` a non-clustered primary key. It rebuilds the table, all its
indexes and the detail table's foreign key in one transaction, offline, so audited saves wait
until it is done; run it in a maintenance window. SQL commands time out after 30 seconds by
default, so for a large table add `Command Timeout=0` (no limit) to the connection string. If it
fails, the table is as it was. It keeps the table's compression, does nothing to a table that
already has the layout, and works on any later run, not only during the upgrade. From code, set
`AuditMigrationsOptions.ReclusterHeader`. Other providers ignore it.

On MySQL, MariaDB and SQLite, tables you create yourself (`EnsureCreated` or your own
migration) hold 0 in `AuditSeq` until `audittrail migrate` next runs; it numbers them and adds
the `AUTO_INCREMENT` key or the trigger, and it checks this on every run.

### Audit ids

`AuditHeader.HeaderId` and `TransactionId` are time-ordered GUID v7 values by default, so new
audit rows append at the end of the key and `(TransactionId, Ordinal)` indexes instead of
splitting pages at random points. The first 48 bits are the creation time in milliseconds,
taken from the context's `TimeProvider`, so an id shows roughly when its save ran. Values sort
by time in their string form and as big-endian bytes; if you map these columns to raw bytes
(for example `BINARY(16)`), store them big-endian (`Guid.ToByteArray(bigEndian: true)`, .NET 8+).

SQL Server is the exception. It compares a `uniqueidentifier` by its last six bytes first, and
those are random in a v7 value, so new rows still land at random points in these indexes, as they
did with `Guid.NewGuid()`. If that matters to you, pass a `guidProvider` that makes ids in SQL
Server's order.

To share one id strategy with the rest of your app, pass your own `guidProvider` to the
`AuditingDbContext` or `AuditSaveChangesInterceptor` constructor. Existing rows keep their ids,
and the columns are unchanged.

## Next Steps

- Explore the [API Reference](../api/index.md) for detailed documentation
- Read the [Introduction](introduction.md) to learn more about Wolfgang.AuditTrail
- Check out the example projects (Console, Web API, AdventureWorks) in the [GitHub repository](https://github.com/Chris-Wolfgang/AuditTrail/tree/main/examples)

## Additional Resources

- [GitHub Repository](https://github.com/Chris-Wolfgang/AuditTrail)
- [Contributing Guidelines](https://github.com/Chris-Wolfgang/AuditTrail/blob/main/CONTRIBUTING.md)
- [Report an Issue](https://github.com/Chris-Wolfgang/AuditTrail/issues)
