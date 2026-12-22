type: feature

New audit `HeaderId` and `TransactionId` values are time-ordered GUID v7 by default (was random `Guid.NewGuid()`), stamped from the context's `TimeProvider`, so audit inserts append to the key and `(TransactionId, Ordinal)` indexes instead of fragmenting them. On .NET 9+ this is `Guid.CreateVersion7`; net6.0/net8.0 use an equivalent internal generator. Existing rows are unaffected and there is no schema change; pass your own `guidProvider` to keep a different strategy.
