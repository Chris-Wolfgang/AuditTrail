type: fix

The Npgsql COPY bulk writer now escapes a double quote inside the audit schema or table name, as EF Core does, instead of producing a malformed `COPY` statement.
