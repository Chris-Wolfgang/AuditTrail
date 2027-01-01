type: internal

`TableNotFoundIndicators` (internal) has had no caller in `src` since the version-table probe replaced message matching (#694); only its own tests used it. The class and those three tests are removed, and the flow map no longer lists it (#840).
