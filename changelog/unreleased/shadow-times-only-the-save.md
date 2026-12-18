type: internal

The shadow workload now creates each scenario's database once outside the timed region and times only the scenario's own saves with `Stopwatch`, so a regression in audit capture is no longer hidden by per-iteration database setup.
