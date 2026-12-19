type: docs

The threat model now names `[NotAudited]` as the way to keep a sensitive column out of the trail and states that masking a value is not supported (the value serializer never sees the column), and ADR 0001 now says a detail row holds one value per changed column, not an old and a new value.
