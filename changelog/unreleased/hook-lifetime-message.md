type: fix

`UseAuditing(serviceProvider)`: an `IAuditRowsWrittenHook` registered as scoped and used with `AddDbContextPool` or `AddDbContextFactory` now fails with a message that names the fix, as a scoped user provider already did. The hook documentation now says to register hooks as singletons; its example said `AddScoped` (#820).
