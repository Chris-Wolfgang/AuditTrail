type: feature
`AuditSchemaConstants.LatestSchemaVersion` gives the schema version this library installs, read at run time (#607). `AuditSchemaConstants.CurrentSchemaVersion` is now obsolete: as a constant it is copied into the calling assembly at compile time, so it went stale after a library upgrade until the caller was rebuilt.
