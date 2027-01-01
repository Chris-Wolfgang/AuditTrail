using System;
using System.Linq;
using System.Security.Principal;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// #599: the user provider is a singleton read on every save, so pooled and factory-built
/// contexts record the right user; plus the prebuilt providers.
/// </summary>
public sealed class AuditUserProviderTests
{
    [Fact]
    public void AddEfCoreAuditing_keeps_a_provider_instance_registered_before_it()
    {
        var fixedProvider = new FixedAuditUserProvider(new AuditUser("nightly-import"));
        var services = new ServiceCollection();
        services.AddSingleton<IAuditUserProvider>(fixedProvider);

        services.AddEfCoreAuditing<FixedAuditUserProvider>();

        using var provider = services.BuildServiceProvider();
        Assert.Same(fixedProvider, provider.GetRequiredService<IAuditUserProvider>());
    }



    [Fact]
    public async Task A_pooled_context_with_scope_validation_records_the_user_of_each_save()
    {
        using var connection = OpenConnection();
        var services = new ServiceCollection();
        services.AddEfCoreAuditing<CurrentPrincipalAuditUserProvider>();
        services.AddDbContextPool<PooledAuditDbContext>(AuditedOver(connection));

        var users = await SaveAsEachAsync(services, ["alice", "bob"], sp => sp.GetRequiredService<PooledAuditDbContext>());

        Assert.Equal(["alice", "bob"], users);
    }



    [Fact]
    public async Task A_factory_built_context_with_scope_validation_records_the_user_of_each_save()
    {
        using var connection = OpenConnection();
        var services = new ServiceCollection();
        services.AddEfCoreAuditing<CurrentPrincipalAuditUserProvider>();
        services.AddDbContextFactory<PooledAuditDbContext>(AuditedOver(connection));

        var users = await SaveAsEachAsync
        (
            services,
            ["carol", "dave"],
            sp => sp.GetRequiredService<IDbContextFactory<PooledAuditDbContext>>().CreateDbContext()
        );

        Assert.Equal(["carol", "dave"], users);
    }



    [Fact]
    public void A_scoped_user_provider_with_a_pooled_context_fails_with_a_message_naming_the_fix()
    {
        using var connection = OpenConnection();
        var services = new ServiceCollection();
        services.AddScoped<IAuditUserProvider, DefaultCtorTestUserProvider>();
        services.AddEfCoreAuditing<DefaultCtorTestUserProvider>();
        services.AddDbContextPool<PooledAuditDbContext>(AuditedOver(connection));
        using var root = services.BuildServiceProvider(new ServiceProviderOptions { ValidateScopes = true });
        using var scope = root.CreateScope();

        var exception = Assert.Throws<InvalidOperationException>(() => scope.ServiceProvider.GetRequiredService<PooledAuditDbContext>());

        Assert.Contains("AddDbContextPool", exception.Message, StringComparison.Ordinal);
        Assert.IsType<InvalidOperationException>(exception.InnerException);
    }



    [Fact]
    public void A_scoped_rows_written_hook_with_a_pooled_context_fails_with_a_message_naming_the_fix()
    {
        using var connection = OpenConnection();
        var services = new ServiceCollection();
        services.AddEfCoreAuditing<DefaultCtorTestUserProvider>();
        services.AddScoped<IAuditRowsWrittenHook, NoOpHook>();
        services.AddDbContextPool<PooledAuditDbContext>(AuditedOver(connection));
        using var root = services.BuildServiceProvider(new ServiceProviderOptions { ValidateScopes = true });
        using var scope = root.CreateScope();

        var exception = Assert.Throws<InvalidOperationException>(() => scope.ServiceProvider.GetRequiredService<PooledAuditDbContext>());

        Assert.Contains(nameof(IAuditRowsWrittenHook), exception.Message, StringComparison.Ordinal);
        Assert.Contains("AddDbContextPool", exception.Message, StringComparison.Ordinal);
        Assert.IsType<InvalidOperationException>(exception.InnerException);
    }



    [Fact]
    public async Task A_singleton_rows_written_hook_with_a_pooled_context_is_called_for_each_save()
    {
        using var connection = OpenConnection();
        var hook = new NoOpHook();
        var services = new ServiceCollection();
        services.AddEfCoreAuditing<DefaultCtorTestUserProvider>();
        services.AddSingleton<IAuditRowsWrittenHook>(hook);
        services.AddDbContextPool<PooledAuditDbContext>(AuditedOver(connection));
        await using var root = services.BuildServiceProvider(new ServiceProviderOptions { ValidateScopes = true });
        await using var scope = root.CreateAsyncScope();
        await using var context = scope.ServiceProvider.GetRequiredService<PooledAuditDbContext>();
        await context.Database.EnsureCreatedAsync();

        context.Customers.Add(new Customer { Name = "first" });
        await context.SaveChangesAsync();
        context.Customers.Add(new Customer { Name = "second" });
        // The synchronous save is the point: it is the path that calls the synchronous hook.
#pragma warning disable CA1849, VSTHRD103, S6966, MA0042
        context.SaveChanges();
#pragma warning restore CA1849, VSTHRD103, S6966, MA0042

        Assert.Equal((1, 1), (hook.AsyncCalls, hook.SyncCalls));
    }



    private sealed class NoOpHook : IAuditRowsWrittenHook
    {
        public int SyncCalls { get; private set; }

        public int AsyncCalls { get; private set; }



        public void OnAuditRowsWritten(AuditRowsWrittenEventData eventData) => SyncCalls++;



        public Task OnAuditRowsWrittenAsync(AuditRowsWrittenEventData eventData, CancellationToken cancellationToken)
        {
            AsyncCalls++;
            return Task.CompletedTask;
        }
    }



    /// <summary>Audited options over <paramref name="connection"/>, which the caller keeps open and disposes.</summary>
    private static Action<IServiceProvider, DbContextOptionsBuilder> AuditedOver(SqliteConnection connection)
        => (provider, options) => options.UseSqlite(connection).UseAuditing(provider);



    [Fact]
    public void EnvironmentAuditUserProvider_records_the_account_name()
    {
        Assert.Equal(new AuditUser(Environment.UserName), new EnvironmentAuditUserProvider().GetCurrentUser());
    }



    [Fact]
    public void EnvironmentAuditUserProvider_can_put_the_domain_in_front()
    {
        Assert.Equal
        (
            new AuditUser(Environment.UserDomainName + "\\" + Environment.UserName),
            new EnvironmentAuditUserProvider(includeDomain: true).GetCurrentUser()
        );
    }



    [Fact]
    public void CurrentPrincipalAuditUserProvider_records_the_authenticated_name()
    {
        var user = WithPrincipal(Authenticated("erin"), () => new CurrentPrincipalAuditUserProvider().GetCurrentUser());

        Assert.Equal(new AuditUser("erin"), user);
    }



    [Fact]
    public void CurrentPrincipalAuditUserProvider_throws_with_no_authenticated_principal()
    {
        var anonymous = new GenericPrincipal(new GenericIdentity(string.Empty), roles: null);

        var exception = Assert.Throws<InvalidOperationException>
        (
            () => WithPrincipal(anonymous, () => new CurrentPrincipalAuditUserProvider().GetCurrentUser())
        );

        Assert.Contains("fallback", exception.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void CurrentPrincipalAuditUserProvider_throws_with_no_principal_at_all()
    {
        Assert.Throws<InvalidOperationException>
        (
            () => WithPrincipal(null, () => new CurrentPrincipalAuditUserProvider().GetCurrentUser())
        );
    }



    [Fact]
    public void CurrentPrincipalAuditUserProvider_uses_the_fallback_with_no_authenticated_principal()
    {
        var user = WithPrincipal(null, () => new CurrentPrincipalAuditUserProvider("system").GetCurrentUser());

        Assert.Equal(new AuditUser("system"), user);
    }



    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public void CurrentPrincipalAuditUserProvider_rejects_a_blank_fallback(string fallback)
    {
        var exception = Assert.Throws<ArgumentException>(() => new CurrentPrincipalAuditUserProvider(fallback));

        Assert.Equal("fallbackUserId", exception.ParamName);
    }



    [Fact]
    public void FixedAuditUserProvider_returns_its_user_every_time()
    {
        var provider = new FixedAuditUserProvider(new AuditUser("job", OnBehalfOfUserId: "frank"));

        Assert.Equal(provider.User, provider.GetCurrentUser());
        Assert.Equal(new AuditUser("job", "frank"), provider.GetCurrentUser());
    }



    [Fact]
    public void FixedAuditUserProvider_rejects_a_user_with_no_id()
    {
        Assert.Throws<ArgumentException>(() => new FixedAuditUserProvider(default));
        Assert.Throws<ArgumentException>(() => new FixedAuditUserProvider(new AuditUser(" ")));
    }



    // Saves one Customer per user, each from its own DI scope with that user as the thread
    // principal, then returns the UserId on each header, sorted (EnsureCreated SQLite tables
    // leave AuditSeq at 0, so save order isn't readable back).
    private static async Task<string[]> SaveAsEachAsync
    (
        ServiceCollection services,
        string[] userIds,
        Func<IServiceProvider, PooledAuditDbContext> resolve
    )
    {
        await using var root = services.BuildServiceProvider(new ServiceProviderOptions { ValidateScopes = true });

        await using (var scope = root.CreateAsyncScope())
        {
            await using var setup = resolve(scope.ServiceProvider);
            await setup.Database.EnsureCreatedAsync();
        }

        var original = Thread.CurrentPrincipal;
        try
        {
            foreach (var userId in userIds)
            {
                Thread.CurrentPrincipal = Authenticated(userId);
                await using var scope = root.CreateAsyncScope();
                await using var context = resolve(scope.ServiceProvider);
                context.Customers.Add(new Customer { Name = userId });
                await context.SaveChangesAsync();
            }
        }
        finally
        {
            Thread.CurrentPrincipal = original;
        }

        await using var readScope = root.CreateAsyncScope();
        await using var read = resolve(readScope.ServiceProvider);
        var headers = await read.Set<AuditHeader>().ToListAsync();

        return headers
            .Select(h => h.UserId)
            .OrderBy(u => u, StringComparer.Ordinal)
            .ToArray();
    }



    private static T WithPrincipal<T>(IPrincipal? principal, Func<T> action)
    {
        var original = Thread.CurrentPrincipal;
        Thread.CurrentPrincipal = principal;
        try
        {
            return action();
        }
        finally
        {
            Thread.CurrentPrincipal = original;
        }
    }



    private static GenericPrincipal Authenticated(string name)
        => new(new GenericIdentity(name, "test"), roles: null);



    private static SqliteConnection OpenConnection()
    {
        var connection = new SqliteConnection("Filename=:memory:");
        connection.Open();
        return connection;
    }



    // Pooling needs a constructor that takes only the options, so the model's audit options
    // are the defaults AddEfCoreAuditing registers.
    private sealed class PooledAuditDbContext(DbContextOptions<PooledAuditDbContext> options) : DbContext(options)
    {
        private static readonly AuditOptions ModelOptions = new()
        {
            ValueSerializer     = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };



        public DbSet<Customer> Customers => Set<Customer>();



        protected override void OnModelCreating(ModelBuilder modelBuilder)
            => modelBuilder.ApplyAuditing(ModelOptions);
    }
}
