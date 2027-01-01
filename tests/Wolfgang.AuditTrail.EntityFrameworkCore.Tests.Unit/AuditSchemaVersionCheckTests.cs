#if NET8_0_OR_GREATER
using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Schema;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// The library checks the audit schema version instead of migrating it (#592):
/// <c>VerifyAuditSchemaAsync</c> at startup, and a remembered check on the first audited
/// save as a backstop. Each test uses its own named in-memory database, because the
/// backstop remembers a passing result per model and connection string.
/// </summary>
public sealed class AuditSchemaVersionCheckTests : IDisposable
{
    private readonly SqliteConnection _keepAlive;

    private readonly string _connectionString = $"Data Source=schema-check-{Guid.NewGuid():N};Mode=Memory;Cache=Shared";

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };



    public AuditSchemaVersionCheckTests()
    {
        // A shared-cache in-memory database lives while one connection to it is open.
        _keepAlive = new SqliteConnection(_connectionString);
        _keepAlive.Open();
    }



    [Fact]
    public async Task VerifyAuditSchemaAsync_passes_on_a_schema_audittrail_migrate_installed()
    {
        await InstallAsync(recordedVersion: AuditSchemaConstants.LatestSchemaVersion);

        await using var context = CreateContext();

        await context.VerifyAuditSchemaAsync();
    }



    [Fact]
    public async Task VerifyAuditSchemaAsync_fails_when_no_version_is_recorded()
    {
        await using (var seed = CreateContext())
        {
            await seed.Database.EnsureCreatedAsync();
        }

        await using var context = CreateContext();

        var ex = await Assert.ThrowsAsync<AuditSchemaVersionMismatchException>(() => context.VerifyAuditSchemaAsync());

        Assert.Equal(0, ex.InstalledVersion);
        Assert.Equal(AuditSchemaConstants.LatestSchemaVersion, ex.ExpectedVersion);
        Assert.Contains("no audit schema version is recorded", ex.Message, StringComparison.Ordinal);
        Assert.Contains("audittrail migrate", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task VerifyAuditSchemaAsync_fails_on_an_older_schema_and_names_both_versions_and_the_command()
    {
        await InstallAsync(recordedVersion: 1);

        await using var context = CreateContext();

        var ex = await Assert.ThrowsAsync<AuditSchemaVersionMismatchException>(() => context.VerifyAuditSchemaAsync());

        Assert.Equal(1, ex.InstalledVersion);
        Assert.Contains("at version 1", ex.Message, StringComparison.Ordinal);
        Assert.Contains($"expects version {AuditSchemaConstants.LatestSchemaVersion}", ex.Message, StringComparison.Ordinal);
        Assert.Contains("Run 'audittrail migrate'", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task VerifyAuditSchemaAsync_fails_on_a_newer_schema_and_says_migrate_does_not_downgrade()
    {
        await InstallAsync(recordedVersion: AuditSchemaConstants.LatestSchemaVersion + 1);

        await using var context = CreateContext();

        var ex = await Assert.ThrowsAsync<AuditSchemaVersionMismatchException>(() => context.VerifyAuditSchemaAsync());

        Assert.Equal(AuditSchemaConstants.LatestSchemaVersion + 1, ex.InstalledVersion);
        Assert.Contains("'audittrail migrate' does not downgrade", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task VerifyAuditSchemaAsync_throws_on_null_context()
    {
        await Assert.ThrowsAsync<ArgumentNullException>(() => DbContextAuditSchemaExtensions.VerifyAuditSchemaAsync(context: null!));
    }



    [Fact]
    public async Task An_async_audited_save_on_an_older_schema_throws_and_saves_nothing()
    {
        await InstallAsync(recordedVersion: 1);

        await using (var context = CreateContext())
        {
            context.Customers.Add(new Customer { Name = "Alice" });

            var ex = await Assert.ThrowsAsync<AuditSchemaVersionMismatchException>(() => context.SaveChangesAsync());
            Assert.Equal(1, ex.InstalledVersion);
        }

        await using var verify = CreateContext();
        Assert.Equal(0, await verify.Customers.CountAsync());
    }



    [Fact]
    public async Task A_sync_audited_save_on_a_schema_with_an_empty_version_table_throws()
    {
        await InstallAsync(recordedVersion: null);

        await using var context = CreateContext();
        context.Customers.Add(new Customer { Name = "Alice" });

        var ex = Assert.Throws<AuditSchemaVersionMismatchException>(() => context.SaveChanges());

        Assert.Equal(0, ex.InstalledVersion);
    }



    [Fact]
    public async Task A_failed_check_is_not_remembered_so_saves_work_once_the_schema_is_migrated()
    {
        await InstallAsync(recordedVersion: 1);

        await using (var context = CreateContext())
        {
            context.Customers.Add(new Customer { Name = "Alice" });
            await Assert.ThrowsAsync<AuditSchemaVersionMismatchException>(() => context.SaveChangesAsync());
        }

        await SetRecordedVersionAsync(AuditSchemaConstants.LatestSchemaVersion);

        await using (var context = CreateContext())
        {
            context.Customers.Add(new Customer { Name = "Alice" });
            await context.SaveChangesAsync();
        }

        await using var verify = CreateContext();
        Assert.Equal(1, await verify.Set<AuditHeader>().CountAsync());
    }



    [Fact]
    public async Task A_passed_check_is_remembered_for_the_model_and_connection_string()
    {
        await InstallAsync(recordedVersion: AuditSchemaConstants.LatestSchemaVersion);

        // The check is remembered per model. A model cache of its own keeps the two contexts
        // on one model: EF Core's shared cache has a size limit and may not keep it once the
        // other tests' models fill it.
        using var modelCache = new MemoryCache(new MemoryCacheOptions());
        var options = new DbContextOptionsBuilder<TestDbContext>()
            .UseSqlite(_connectionString)
            .UseMemoryCache(modelCache)
            .Options;

        await using (var context = new TestDbContext(options, new StaticAuditUserProvider("check-user"), _options))
        {
            context.Customers.Add(new Customer { Name = "Alice" });
            await context.SaveChangesAsync();
        }

        // Not re-read: a later version change is not seen until the process restarts.
        await SetRecordedVersionAsync(1);

        await using (var context = new TestDbContext(options, new StaticAuditUserProvider("check-user"), _options))
        {
            context.Customers.Add(new Customer { Name = "Bob" });
            context.SaveChanges();
        }

        await using var verify = CreateContext();
        Assert.Equal(2, await verify.Set<AuditHeader>().CountAsync());
    }



    [Fact]
    public async Task The_save_backstop_lets_a_schema_without_a_version_table_through()
    {
        await using (var seed = CreateContext())
        {
            await seed.Database.EnsureCreatedAsync();
        }

        await using (var context = CreateContext())
        {
            context.Customers.Add(new Customer { Name = "Alice" });
            await context.SaveChangesAsync();
        }

        await using var verify = CreateContext();
        Assert.Equal(1, await verify.Set<AuditHeader>().CountAsync());
    }



    [Fact]
    public async Task The_save_backstop_is_skipped_inside_a_transaction_the_caller_opened()
    {
        await InstallAsync(recordedVersion: 1);

        await using (var context = CreateContext())
        {
            await using var transaction = await context.Database.BeginTransactionAsync();
            context.Customers.Add(new Customer { Name = "Alice" });
            await context.SaveChangesAsync();
            await transaction.CommitAsync();
        }

        await using var verify = CreateContext();
        Assert.Equal(1, await verify.Customers.CountAsync());
    }



    [Fact]
    public async Task An_async_save_through_the_interceptor_on_an_older_schema_throws()
    {
        await InstallAsync(recordedVersion: 1);

        await using var context = CreateInterceptorContext();
        context.Customers.Add(new Customer { Name = "Alice" });

        await Assert.ThrowsAsync<AuditSchemaVersionMismatchException>(() => context.SaveChangesAsync());
    }



    [Fact]
    public async Task A_sync_save_through_the_interceptor_on_an_older_schema_throws()
    {
        await InstallAsync(recordedVersion: 1);

        await using var context = CreateInterceptorContext();
        context.Customers.Add(new Customer { Name = "Alice" });

        Assert.Throws<AuditSchemaVersionMismatchException>(() => context.SaveChanges());
    }



    [Fact]
    public void The_save_backstop_does_nothing_for_a_non_relational_provider()
    {
        var options = new DbContextOptionsBuilder<TestDbContext>()
            .UseInMemoryDatabase($"schema-check-{Guid.NewGuid():N}")
            .Options;
        using var context = new TestDbContext(options, new StaticAuditUserProvider("u"), _options);

        AuditSchemaCheck.EnsureCurrent(context, _options);
    }



    [Fact]
    public void The_exception_keeps_the_standard_constructors()
    {
        var inner = new InvalidOperationException("inner");

        Assert.Equal("m", new AuditSchemaVersionMismatchException("m").Message);
        Assert.Same(inner, new AuditSchemaVersionMismatchException("m", inner).InnerException);
        Assert.Equal(0, new AuditSchemaVersionMismatchException().InstalledVersion);
    }



    public void Dispose()
    {
        _keepAlive.Dispose();
    }



    private TestDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<TestDbContext>()
            .UseSqlite(_connectionString)
            .Options;

        return new TestDbContext(options, new StaticAuditUserProvider("check-user"), _options);
    }



    private InterceptorTestDbContext CreateInterceptorContext()
    {
        var options = new DbContextOptionsBuilder<InterceptorTestDbContext>()
            .UseSqlite(_connectionString)
            .AddInterceptors(new AuditSaveChangesInterceptor(new StaticAuditUserProvider("check-user"), _options))
            .Options;

        return new InterceptorTestDbContext(options, _options);
    }



    private AuditMigrationsDbContext CreateMigrationsContext()
    {
        var options = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseSqlite(_connectionString)
            .Options;

        return new AuditMigrationsDbContext(options, _options);
    }



    /// <summary>
    /// Creates the application's tables, installs the audit schema the way
    /// <c>audittrail migrate</c> does, then records <paramref name="recordedVersion"/>
    /// (<c>null</c> leaves the version table empty).
    /// </summary>
    private async Task InstallAsync(int? recordedVersion)
    {
        await using (var app = new TestDbContext
        (
            new DbContextOptionsBuilder<TestDbContext>().UseSqlite(_connectionString).Options,
            new StaticAuditUserProvider("seed"),
            _options
        ))
        {
            // The application's own table only; the audit tables come from the migrator.
            await app.Database.ExecuteSqlRawAsync
            (
                "CREATE TABLE Customers (CustomerId INTEGER PRIMARY KEY AUTOINCREMENT, Name TEXT NOT NULL, Email TEXT NULL, Notes TEXT NULL)"
            );
        }

        await using (var migrations = CreateMigrationsContext())
        {
            await AuditSchemaMigrator.RunAsync(migrations);
        }

        if (recordedVersion is null)
        {
            await ClearRecordedVersionAsync();
        }
        else
        {
            await SetRecordedVersionAsync(recordedVersion.Value);
        }
    }



    private async Task ClearRecordedVersionAsync()
    {
        await using var migrations = CreateMigrationsContext();
        await migrations.Set<AuditSchemaVersion>().ExecuteDeleteAsync();
    }



    private async Task SetRecordedVersionAsync(int version)
    {
        await using var migrations = CreateMigrationsContext();
        await migrations.Set<AuditSchemaVersion>().ExecuteUpdateAsync(s => s.SetProperty(v => v.Version, version));
    }
}
#endif
