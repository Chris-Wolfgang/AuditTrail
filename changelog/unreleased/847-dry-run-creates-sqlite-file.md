type: fix

`audittrail migrate --dry-run` against a SQLite path that did not exist created the file, because reading the installed version opens the connection. A dry run against a missing file now plans against an empty in-memory database, so nothing is created and the script is the same (#847).
