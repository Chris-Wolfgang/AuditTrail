type: fix

`audittrail` could not start, even for `--help`, when `AppSettings.json` was missing: the default log path was always added for the file sink that only that file declares, and Serilog refuses a sink with a path and no name. The default path is now added only when the file sink is configured and has no path of its own (#824).
