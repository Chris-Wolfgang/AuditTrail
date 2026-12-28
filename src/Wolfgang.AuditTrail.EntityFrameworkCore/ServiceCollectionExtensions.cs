using System;
using System.Diagnostics.CodeAnalysis;
using System.Threading;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Wolfgang.AuditTrail.Internal;
using Wolfgang.AuditTrail.Serializers;

namespace Wolfgang.AuditTrail;

/// <summary>
/// Dependency-injection helpers for registering the audit options and user provider.
/// </summary>
public static class ServiceCollectionExtensions
{
    /// <summary>
    /// Registers <see cref="AuditOptions"/> (as a singleton) and
    /// <typeparamref name="TUserProvider"/> as <see cref="IAuditUserProvider"/>
    /// (singleton). Pick one of the two integration models:
    /// <list type="bullet">
    /// <item>Derive your <c>DbContext</c> from <see cref="AuditingDbContext"/>
    /// (recommended for greenfield contexts), or</item>
    /// <item>Call <see cref="DbContextOptionsBuilderExtensions.UseAuditing"/> on
    /// the <c>DbContextOptionsBuilder</c> when registering your context (for
    /// contexts already inheriting from a third-party base such as
    /// <c>IdentityDbContext&lt;TUser&gt;</c>).</item>
    /// </list>
    /// Either way, consumers continue to call plain
    /// <see cref="Microsoft.EntityFrameworkCore.DbContext.SaveChangesAsync(CancellationToken)"/>
    /// at every call site — audit rows are written atomically in the same
    /// transaction.
    /// </summary>
    /// <remarks>
    /// The provider is a singleton and <see cref="IAuditUserProvider.GetCurrentUser"/> is
    /// called on every save, so it works with <c>AddDbContext</c>, <c>AddDbContextPool</c>
    /// and <c>AddDbContextFactory</c> alike. Read the user when that method is called, from
    /// something that knows the current request or job (an accessor), not in the provider's
    /// constructor. Prebuilt providers: <see cref="EnvironmentAuditUserProvider"/>,
    /// <see cref="CurrentPrincipalAuditUserProvider"/> and <see cref="FixedAuditUserProvider"/>.
    /// A provider that needs constructor arguments is registered as an instance first; this
    /// method then keeps it (it only adds what is not registered yet):
    /// <code>
    /// services.AddSingleton&lt;IAuditUserProvider&gt;(new FixedAuditUserProvider(new AuditUser("nightly-import")));
    /// services.AddEfCoreAuditing&lt;FixedAuditUserProvider&gt;();
    /// </code>
    /// </remarks>
    /// <example>
    /// <code>
    /// services.AddEfCoreAuditing&lt;ExampleUserProvider&gt;(options =&gt;
    /// {
    ///     options.CaptureDeletedValues = true;
    /// });
    /// </code>
    /// </example>
    public static IServiceCollection AddEfCoreAuditing<[DynamicallyAccessedMembers(DynamicallyAccessedMemberTypes.PublicConstructors)] TUserProvider>
    (
        this IServiceCollection services,
        Action<AuditOptions>? configure = null
    )
        where TUserProvider : class, IAuditUserProvider
    {
        ArgumentNullException.ThrowIfNull(services);

        AddOptions(services, configure);
        services.TryAddSingleton<IAuditUserProvider, TUserProvider>();

        return services;
    }



    private static void AddOptions(IServiceCollection services, Action<AuditOptions>? configure)
    {
        var options = new AuditOptions
        {
            ValueSerializer = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };

        configure?.Invoke(options);
        options.EnsureDefaultSerializers();

        services.TryAddSingleton(options);
    }
}
