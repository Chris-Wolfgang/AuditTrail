type: fix

The migrator and the table compressor ran generated DDL through `ExecuteSqlRaw`, which formats its text. A brace pair in a configured table or schema name threw, and a doubled brace created a table under a different name than the dry run showed. Braces are now escaped before the call (#842).
