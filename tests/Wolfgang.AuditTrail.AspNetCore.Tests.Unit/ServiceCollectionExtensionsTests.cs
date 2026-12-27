using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Wolfgang.AuditTrail.Entities;
using Xunit;

namespace Wolfgang.AuditTrail.AspNetCore.Tests.Unit;



public sealed class ServiceCollectionExtensionsTests
{
    [Theory]
    [InlineData(true)]
    [InlineData(false)]
    public void The_options_apply_whether_the_helper_is_called_before_or_after_AddEfCoreAuditing(bool helperFirst)
    {
        var services = new ServiceCollection();
        if (helperFirst)
        {
            services.AddHttpContextAuditUser(o => o.FallbackUserId = "system");
        }

        services.AddEfCoreAuditing<HttpContextAuditUserProvider>();
        if (!helperFirst)
        {
            services.AddHttpContextAuditUser(o => o.FallbackUserId = "system");
        }

        using var provider = services.BuildServiceProvider(validateScopes: true);

        var user = Assert.IsType<HttpContextAuditUserProvider>(provider.GetRequiredService<IAuditUserProvider>());
        Assert.Equal(new AuditUser("system"), user.GetCurrentUser());
    }



    [Fact]
    public void A_provider_that_is_already_registered_is_kept()
    {
        var services = new ServiceCollection();
        services.AddSingleton<IAuditUserProvider>(new FixedAuditUserProvider(new AuditUser("job")));

        services.AddHttpContextAuditUser();

        using var provider = services.BuildServiceProvider();
        Assert.IsType<FixedAuditUserProvider>(provider.GetRequiredService<IAuditUserProvider>());
    }



    [Fact]
    public void A_null_service_collection_is_rejected()
    {
        Assert.Throws<ArgumentNullException>("services", () => ServiceCollectionExtensions.AddHttpContextAuditUser(null!));
    }



    /// <summary>
    /// The case a scoped provider could not serve (#599): one pooled context instance, reused
    /// by two requests, records each request's own user.
    /// </summary>
    [Fact]
    public async Task A_pooled_context_records_the_user_of_the_request_that_saves()
    {
        await using var connection = new SqliteConnection("Filename=:memory:");
        await connection.OpenAsync();
        var services = new ServiceCollection();
        services.AddHttpContextAuditUser();
        services.AddEfCoreAuditing<HttpContextAuditUserProvider>();
        services.AddDbContextPool<NotesContext>(AuditedOver(connection), poolSize: 1);
        await using var root = services.BuildServiceProvider(validateScopes: true);
        var accessor = root.GetRequiredService<IHttpContextAccessor>();

        foreach (var user in new[] { "jane", "raj" })
        {
            accessor.HttpContext = new DefaultHttpContext
            {
                User = new ClaimsPrincipal(new ClaimsIdentity([new Claim(ClaimTypes.NameIdentifier, user)], "Test")),
            };
            await using var scope = root.CreateAsyncScope();
            var context = scope.ServiceProvider.GetRequiredService<NotesContext>();
            await context.Database.EnsureCreatedAsync();
            context.Add(new Note { Text = user });
            await context.SaveChangesAsync();
        }

        await using var read = root.CreateAsyncScope();
        var headers = await read.ServiceProvider.GetRequiredService<NotesContext>().Set<AuditHeader>().AsNoTracking().ToListAsync();
        Assert.Equal(["jane", "raj"], headers.Select(h => h.UserId).Order(StringComparer.Ordinal));
    }



    /// <summary>Audited options over <paramref name="connection"/>, which the caller keeps open and disposes.</summary>
    private static Action<IServiceProvider, DbContextOptionsBuilder> AuditedOver(SqliteConnection connection)
        => (provider, options) => options.UseSqlite(connection).UseAuditing(provider);



    private sealed class Note
    {
        public string Text { get; set; } = "";
    }



    private sealed class NotesContext(DbContextOptions<NotesContext> options, AuditOptions auditOptions) : DbContext(options)
    {
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Note>().HasKey(note => note.Text);
            modelBuilder.ApplyAuditing(auditOptions);
        }
    }
}
