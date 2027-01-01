type: docs

Neither save path handles an ambient `System.Transactions.TransactionScope`: each begins its own transaction, which EF Core refuses while an ambient one is active, so the save fails. Nothing said so. The getting-started guide gains a Transactions section and both integration types' remarks state it, with the supported alternative (`Database.BeginTransaction`) (#841).
