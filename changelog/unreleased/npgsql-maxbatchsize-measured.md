type: docs

The PostgreSQL performance guide and README no longer recommend `MaxBatchSize(100)`: Npgsql's default is already 1000, so that setting lowers the cap, and a new benchmark (`NpgsqlMaxBatchSizeBenchmarks`) measured no speed-up from it; the guide now shows the measured numbers.
