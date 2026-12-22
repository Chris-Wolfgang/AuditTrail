type: internal

Capture now works from a per-entity-type audit plan built once from the finished model and stored as a runtime annotation on the entity type: whether the type is audited, its audited properties with their mapped column names (complex-type members included), and its key. Each save looks up one plan per entity type instead of up to three process-wide dictionary lookups per property, and the process-wide `[NotAudited]` and column-name caches, which never released entries, are gone. Audited output is unchanged.
