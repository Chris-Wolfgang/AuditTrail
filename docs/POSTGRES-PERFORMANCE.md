# PostgreSQL audit-write performance

## TL;DR

Do **not** set Npgsql's `MaxBatchSize` to speed up audit writes. Earlier versions of
this page recommended `npgsql => npgsql.MaxBatchSize(100)`, on the assumption that the
default was low. It is not: the EF Core Npgsql provider's default is **1000**
statements per command (read from `IModificationCommandBatchFactory` for
`Npgsql.EntityFrameworkCore.PostgreSQL` 9.0.4 and 10.0.0), so `MaxBatchSize(100)`
*lowers* the cap. Measured below, neither 100 nor 10 made the audited save faster
than the default.

For large saves, the PostgreSQL-native fast path is the `COPY` bulk writer in the
`Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql` package (see
[Large saves](#large-saves-the-copy-bulk-writer) below).

---

## Measured: `MaxBatchSize` against the audited save

`NpgsqlMaxBatchSizeBenchmarks` inserts `BatchSize` customers in one `SaveChangesAsync`,
once on a plain `DbContext` and once on an `AuditingDbContext`, with `MaxBatchSize` left
at the provider default (`default`) or set to 10 or 100. Each audited row adds one
`AuditHeader` and one `AuditDetail` per audited column.

| Batch | `MaxBatchSize` | Without audit | With audit | Time ratio | Alloc ratio |
|---:|---|---:|---:|---:|---:|
| 10 | default (1000) | 4.1 ms | 17.4 ms | 4.26× | 4.90× |
| 10 | 10 | 4.6 ms | 17.9 ms | 3.93× | 4.86× |
| 10 | 100 | 6.4 ms | 52.2 ms | 9.11× | 4.89× |
| 50 | default (1000) | 13.5 ms | 73.4 ms | 5.61× | 6.77× |
| 50 | 10 | 36.1 ms | 80.4 ms | 2.44× | 6.52× |
| 50 | 100 | 11.5 ms | 72.4 ms | 6.45× | 6.71× |

(Intel i7-14700HX laptop, Windows, .NET 10.0.16, BenchmarkDotNet 0.15.8 with 5 warmup
and 40 measured iterations, `Npgsql.EntityFrameworkCore.PostgreSQL` 10.0.0,
PostgreSQL 16.4 via Testcontainers. The standard deviation is 15-30% of the mean on
several rows, so read differences under about a third as noise; the ratios mix two
noisy means. The time ratio for `MaxBatchSize` 10 at batch 50 is low because the
*unaudited* save got slower, not because the audited one got faster.)

What the numbers support:

- The default already lets EF Core send the audit pass's statements in a few
  commands; lowering the cap to 100 or 10 never made the audited save faster.
- The audited save costs about 4-6× the unaudited one at these batch sizes, with
  allocations rising in step (4.9× and 6.8×).

The table that earlier versions of this page showed (26.7× at batch 50, from a
`--job short` run of `ProviderSaveChangesBenchmarks`) is not reproduced here: short
runs of these cases swing widely (one 3-iteration run measured 182 ± 652 ms for a case
this run puts at 72 ms), and the cause the page gave for it, a low default
`MaxBatchSize`, is wrong.

### Why the audit pass costs more (hypothesis, not measured)

The audited save runs two `SaveChanges` passes inside one transaction (the user's
rows, then the audit rows), and the audit pass writes more rows than the user pass:
one header per entity plus one detail per column. Neither of those depends on
`MaxBatchSize`. Breaking the cost down further has not been measured.

---

## How to measure locally

```bash
dotnet run -c Release --project benchmarks/Wolfgang.AuditTrail.EntityFrameworkCore.Benchmarks -f net10.0 -- \
  --filter '*NpgsqlMaxBatchSizeBenchmarks*' --warmupCount 5 --iterationCount 40
```

Docker is required (PostgreSQL is provisioned via Testcontainers). `--job short`
finishes faster but, as noted above, is too noisy to compare these cases. The class
is deliberately separate from `ProviderSaveChangesBenchmarks`, whose cases the
main-branch trend chart selects by their exact parameter list.

---

## Large saves: the COPY bulk writer

For very large bulk operations (thousands of rows per save), the PostgreSQL-native
path for bulk insert is the `COPY` streaming protocol, exposed through Npgsql's
`NpgsqlConnection.BeginBinaryImport`. That path ships (since 0.4.0) as the
`Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql` package: register
`NpgsqlCopyAuditBulkWriter` with `services.AddNpgsqlAuditBulkWriter()` and set
`AuditOptions.BulkInsertRowThreshold`; saves whose pending header count meets the
threshold write their audit rows through `COPY`, and smaller saves keep using the
standard EF Core insert path.

---

## References

- Issues: [#26](https://github.com/Chris-Wolfgang/AuditTrail/issues/26) (the original report),
  [#601](https://github.com/Chris-Wolfgang/AuditTrail/issues/601) (the `MaxBatchSize` measurement)
- Npgsql docs: [Batching](https://www.npgsql.org/efcore/index.html#performance)
- Npgsql `MaxBatchSize`: caps the count of statements per command (≠ `BatchSize`
  in some other ORMs, which means rows per multi-row INSERT)
