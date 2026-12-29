using System;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace Wolfgang.AuditTrail.AspNetCore;

/// <summary>
/// Dependency-injection helper for registering <see cref="HttpContextAuditUserProvider"/>.
/// </summary>
public static class ServiceCollectionExtensions
{
    /// <summary>
    /// Registers <see cref="HttpContextAuditUserProvider"/> as the <see cref="IAuditUserProvider"/>
    /// (singleton), with its options and the
    /// <see cref="Microsoft.AspNetCore.Http.IHttpContextAccessor"/> it reads the request through.
    /// </summary>
    /// <remarks>
    /// Also call <c>AddEfCoreAuditing&lt;HttpContextAuditUserProvider&gt;()</c>, before or after
    /// this. An <see cref="IAuditUserProvider"/> that is already registered is kept.
    /// </remarks>
    /// <param name="services">The service collection.</param>
    /// <param name="configure">Changes which claims are read and the fallback user id.</param>
    /// <returns><paramref name="services"/>, for chaining.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="services"/> is <see langword="null"/>.</exception>
    /// <example>
    /// <code>
    /// services.AddHttpContextAuditUser(options =&gt;
    /// {
    ///     options.FallbackUserId = "anonymous";
    /// });
    /// services.AddEfCoreAuditing&lt;HttpContextAuditUserProvider&gt;();
    /// </code>
    /// </example>
    public static IServiceCollection AddHttpContextAuditUser
    (
        this IServiceCollection services,
        Action<HttpContextAuditUserOptions>? configure = null
    )
    {
        ArgumentNullException.ThrowIfNull(services);

        var options = new HttpContextAuditUserOptions();
        configure?.Invoke(options);

        services.AddHttpContextAccessor();
        services.TryAddSingleton(options);
        services.TryAddSingleton<IAuditUserProvider, HttpContextAuditUserProvider>();

        return services;
    }
}
