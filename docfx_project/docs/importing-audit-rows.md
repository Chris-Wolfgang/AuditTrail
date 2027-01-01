# Importing audit rows from another store

Sometimes the audit history already exists somewhere else, and you need to bring it into this store as it is:

- an offline client keeps its own local audit history and syncs it to the server,
- a backfill of history captured before auditing was switched on,
- a migration from a legacy system's audit tables,
- replication between two stores.

The library already supports this. `ApplyAuditing(options)` is public, so any `DbContext` can map the audit
tables and insert `AuditHeader` / `AuditDetail` rows directly. This page shows the recommended shape.

## Use a separate, non-auditing context

Do the import through a plain `DbContext`: not an `AuditingDbContext`, and without `UseAuditing(...)`. It maps
your data entities and calls `ApplyAuditing(options)` to map the audit tables. It captures nothing itself.

Why not the normal auditing context? It would audit the import's own data changes, so every imported change
would be recorded twice: once by the source's rows, and again as a new "import" entry stamped with the
importing user and time. The imported rows are already the record of what happened, so nothing else should be
written. (Audit entities themselves are never captured, so inserting `AuditHeader` / `AuditDetail` rows through an
auditing context does not audit *them*. The duplicates come from the data rows saved alongside them.)

```csharp
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail;
using Wolfgang.AuditTrail.Entities;

public sealed class ImportDbContext : DbContext
{
    private readonly AuditOptions _auditOptions;

    public ImportDbContext(DbContextOptions<ImportDbContext> options, AuditOptions auditOptions)
        : base(options)
    {
        _auditOptions = auditOptions;
    }

    public DbSet<Customer> Customers => Set<Customer>();

    public DbSet<AuditHeader> AuditHeaders => Set<AuditHeader>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Customer>();

        // Same AuditOptions as the auditing context: same schema and table names.
        modelBuilder.ApplyAuditing(_auditOptions);
    }
}
```

Pass the same `AuditOptions` the rest of the application uses (`Schema`, `HeaderTableName`,
`DetailTableName`), so the import writes to the tables the auditing context reads.

## One save: data and audit rows commit together

Add the data changes and their imported audit rows to the context, then call `SaveChangesAsync()` **once**.
EF Core wraps a single save in one transaction, so the data and its history commit or roll back together. That is
the same guarantee the auditing context gives ([ADR 0002](https://github.com/Chris-Wolfgang/AuditTrail/blob/main/docs/adr/0002-same-transaction-atomicity.md)).
Don't save the data in one call and the audit rows in another.

## Make a retried import harmless

Keep the source's identities:

- `HeaderId`: the key of `AuditHeader`. The library never generates it on insert (`ValueGeneratedNever`), so the
  source's value is stored as given.
- `TransactionId` and `Ordinal`: they group a source save and keep its changes in order.

Before adding a header, skip it if its `HeaderId` is already in the table. A retried or overlapping import then
writes nothing twice.

`AuditDetail.DetailId` is the exception. It is a database-generated identity, so leave it at `0` on imported
details and let this store assign it. `AuditHeader.AuditSeq` is this store's own insert order: the source's
value is ignored on insert and this store numbers the row. Set `HeaderId` on each detail, or add the details to the header's
`Details` collection, to link it to its header.

## Times

A header has two times:

- `OccurredAtUtc`: when the change happened at its source. Set it to the source's capture time, which is the
  `AuditedAtUtc` the source recorded.
- `AuditedAtUtc`: when **this** store recorded the row. Set it to the time of the import, from this store's clock.

So a record created on Monday and edited on Tuesday on an offline device, then synced on Wednesday, reads
"created Monday, edited Tuesday", while `AuditedAtUtc` keeps Wednesday's receive time. `OccurredAtUtc` comes from
the source's clock, so treat it like the rest of the imported row: it says when the source claims the change
happened.

Rows the auditing context captures leave `OccurredAtUtc` null, meaning "same as `AuditedAtUtc`". To list events in
the order they happened, across captured and imported rows, sort by `COALESCE(OccurredAtUtc, AuditedAtUtc)`.

`OccurredAtUtc` needs audit schema version 4. Upgrade with `audittrail migrate` before the first import that sets it.

## Treat imported rows as untrusted input

An imported row says who changed what. Check it before you store it:

- `UserId` / `OnBehalfOfUserId`: check them against the authenticated caller who sent the import (for example, a
  device may only import its own user's history).
- `EntityType` / `EntityKey`: check that each header belongs to the data in this import, so a caller can't write
  history for records it doesn't own.
- `ValueText` / `ValueType`: these are encoded by the source's `IAuditValueSerializer`, and `EntityKey` by its
  `IAuditEntityKeySerializer`. Both stores need the same serializers, or the rows won't decode here.

## Schema ownership

The import context maps the audit tables but never owns their schema. Install and upgrade the audit tables the
usual way (the `audittrail migrate` CLI, or your own EF Core migrations from the main
context). Don't add migrations to the import context and don't call `Database.Migrate()` on it.

## Example

```csharp
public static async Task ImportAsync(
    ImportDbContext db,
    IReadOnlyList<Customer> customers,
    IReadOnlyList<AuditHeader> headers,
    CancellationToken cancellationToken)
{
    // Validate customers and headers against the caller first (see above).

    var importedAtUtc = DateTime.UtcNow;

    var incomingIds = headers.Select(h => h.HeaderId).ToList();
    var existingIds = await db.AuditHeaders
        .Where(h => incomingIds.Contains(h.HeaderId))
        .Select(h => h.HeaderId)
        .ToListAsync(cancellationToken);
    var alreadyImported = existingIds.ToHashSet();

    foreach (var header in headers.Where(h => !alreadyImported.Contains(h.HeaderId)))
    {
        foreach (var detail in header.Details)
        {
            detail.DetailId = 0;                // assigned by this store
            detail.HeaderId = header.HeaderId;
        }

        header.OccurredAtUtc ??= header.AuditedAtUtc;   // the source's time
        header.AuditedAtUtc = importedAtUtc;             // when this store recorded it

        db.AuditHeaders.Add(header);            // HeaderId, TransactionId, Ordinal kept
    }

    // Apply the data changes in the same unit of work. AddOrUpdate stands in for your own merge logic.
    foreach (var customer in customers)
    {
        AddOrUpdate(db, customer);
    }

    // One save: the data and its history commit or roll back together.
    await db.SaveChangesAsync(cancellationToken);
}
```

For very large imports, split the work into batches. Each batch is one save, with its data and its audit rows
together.
