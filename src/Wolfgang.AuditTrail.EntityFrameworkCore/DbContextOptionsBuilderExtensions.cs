using System;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace Wolfgang.AuditTrail;



/// <summary>
/// EF Core <see cref="DbContextOptionsBuilder"/> extensions that wire the
/// <see cref="AuditSaveChangesInterceptor"/> into a consumer's <c>DbContext</c>.
/// </summary>
public static class DbContextOptionsBuilderExtensions
{
    /// <summary>
    /// Registers the audit save-changes interceptor on this
    /// <see cref="DbContextOptionsBuilder"/>. Use this for applications whose
    /// <c>DbContext</c> already inherits from a third-party base (e.g.
    /// <c>IdentityDbContext&lt;TUser&gt;</c>) and therefore cannot also inherit
    /// from <see cref="AuditingDbContext"/>.
    /// </summary>
    /// <remarks>
    /// <para>
    /// <strong>You must also call <c>modelBuilder.ApplyAuditing(options)</c> from
    /// your <c>DbContext.OnModelCreating</c> override.</strong> Unlike
    /// <see cref="AuditingDbContext"/> (which applies the audit entity mappings
    /// itself in its <c>OnModelCreating</c>), the interceptor cannot reach into
    /// the consumer's model — the EF Core model is sealed by the time the
    /// interceptor first runs. Without the <c>ApplyAuditing</c> call, the first
    /// save with audit data will throw an "entity type was not found in the
    /// model" exception when the interceptor tries to <c>Add</c> the
    /// <see cref="Entities.AuditHeader"/> / <see cref="Entities.AuditDetail"/>
    /// entities.
    /// </para>
    /// <para>
    /// Register the options and user provider first via
    /// <c>services.AddEfCoreAuditing&lt;TUserProvider&gt;()</c>, then call
    /// <c>UseAuditing</c> when registering the context — see that method's own
    /// example for the DI registration side. The derived context itself must
    /// still apply the model mappings, shown below.
    /// </para>
    /// </remarks>
    /// <example>
    /// <code>
    /// public class AppDbContext : IdentityDbContext&lt;AppUser&gt;
    /// {
    ///     private readonly AuditOptions _auditOptions;
    ///     public AppDbContext(DbContextOptions options, AuditOptions auditOptions)
    ///         : base(options) =&gt; _auditOptions = auditOptions;
    ///
    ///     protected override void OnModelCreating(ModelBuilder modelBuilder)
    ///     {
    ///         base.OnModelCreating(modelBuilder);
    ///         modelBuilder.ApplyAuditing(_auditOptions);  // &lt;-- required
    ///     }
    /// }
    ///
    /// public class AppUser : IdentityUser
    /// {
    /// }
    /// </code>
    /// </example>
    /// <param name="optionsBuilder">The EF Core options builder.</param>
    /// <param name="serviceProvider">
    /// The DI service provider; must already contain <see cref="AuditOptions"/>
    /// and <see cref="IAuditUserProvider"/> (register them via
    /// <c>services.AddEfCoreAuditing&lt;TUserProvider&gt;()</c>). An <see cref="IAuditBulkWriter"/>
    /// is picked up automatically if one is registered (e.g. by a provider integration
    /// package) — optional, absent by default. Every registered <see cref="IAuditRowsWrittenHook"/>
    /// is picked up too, in registration order. So is a registered <see cref="TimeProvider"/>,
    /// the clock for <see cref="Entities.AuditHeader.AuditedAtUtc"/>, the audit ids and
    /// <see cref="CreatedAtAttribute"/> / <see cref="ModifiedAtAttribute"/> properties;
    /// without one the system clock is used.
    /// </param>
    /// <returns><paramref name="optionsBuilder"/> for chaining.</returns>
    public static DbContextOptionsBuilder UseAuditing
    (
        this DbContextOptionsBuilder optionsBuilder,
        IServiceProvider serviceProvider
    )
    {
        ArgumentNullException.ThrowIfNull(optionsBuilder);
        ArgumentNullException.ThrowIfNull(serviceProvider);

        var userProvider = ResolveUserProvider(serviceProvider);
        var options = serviceProvider.GetRequiredService<AuditOptions>();
        var bulkWriter = serviceProvider.GetService<IAuditBulkWriter>();
        var rowsWrittenHooks = ResolveRowsWrittenHooks(serviceProvider);

        var timeProvider = serviceProvider.GetService<TimeProvider>();

        return optionsBuilder.AddInterceptors
        (
            new AuditSaveChangesInterceptor(userProvider, options, bulkWriter, timeProvider, guidProvider: null, rowsWrittenHooks)
        );
    }



    // AddDbContextPool and AddDbContextFactory build the options once, from the root provider,
    // where a scoped IAuditUserProvider cannot be resolved (#599). Say how to fix it rather than
    // leave the container's message alone.
    private static IAuditUserProvider ResolveUserProvider(IServiceProvider serviceProvider)
    {
        try
        {
            return serviceProvider.GetRequiredService<IAuditUserProvider>();
        }
        catch (InvalidOperationException exception)
        {
            throw new InvalidOperationException
            (
                $"Could not resolve {nameof(IAuditUserProvider)}: {exception.Message} " +
                "Register it with services.AddEfCoreAuditing<TUserProvider>(), which adds it as a singleton. " +
                "AddDbContextPool and AddDbContextFactory build the context options once from the root " +
                "provider, so a provider registered as scoped cannot be used there; have the provider read " +
                "the current user when GetCurrentUser() is called (for example through an accessor) instead.",
                exception
            );
        }
    }



    // The same root-provider rule as ResolveUserProvider, for hooks registered as scoped.
    private static IAuditRowsWrittenHook[] ResolveRowsWrittenHooks(IServiceProvider serviceProvider)
    {
        try
        {
            return serviceProvider
                .GetServices<IAuditRowsWrittenHook>()
                .ToArray();
        }
        catch (InvalidOperationException exception)
        {
            throw new InvalidOperationException
            (
                $"Could not resolve the registered {nameof(IAuditRowsWrittenHook)} services: {exception.Message} " +
                "Register a hook as a singleton. AddDbContextPool and AddDbContextFactory build the context " +
                "options once from the root provider, so a hook registered as scoped cannot be used there; " +
                "a hook reaches the saving context through AuditRowsWrittenEventData.DbContext instead.",
                exception
            );
        }
    }
}
