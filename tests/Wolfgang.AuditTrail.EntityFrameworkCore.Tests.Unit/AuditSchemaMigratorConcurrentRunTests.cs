#if NET8_0_OR_GREATER
using System;
using System.Data.Common;
using System.IO;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Wolfgang.AuditTrail.Schema;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;

/// <summary>
/// Two migrator runs against one database (#722). The race is made deterministic: an
/// interceptor changes the database after the run under test has read the installed
/// version and before it opens its own transaction.
/// </summary>
public sealed class AuditSchemaMigratorConcurrentRunTests : IDisposable
{
    private readonly string _path = Path.Combine(Path.GetTempPath(), $"audit-concurrent-{Guid.NewGuid():N}.db");



    // Pooling=False: every context owns its connection, as separate processes do, and the
    // file can be deleted as soon as the contexts are disposed.
    private string ConnectionString => $"Data Source={_path};Pooling=False";



    public void Dispose()
    {
        File.Delete(_path);
    }



    [Fact]
    public async Task RunAsync_succeeds_when_another_run_installs_the_schema_first()
    {
        await using (var context = CreateContext(new BeforeTransaction(InstallAsync)))
        {
            Assert.Equal(string.Empty, await AuditSchemaMigrator.RunAsync(context));
        }

        await using var verify = CreateContext();
        var version = await verify.Set<AuditSchemaVersion>().SingleAsync();
        Assert.Equal(AuditSchemaConstants.CurrentSchemaVersion, version.Version);
    }



    [Fact]
    public async Task RunAsync_throws_the_original_error_when_the_schema_is_not_at_the_target_version()
    {
        // The table is there, but no run recorded a version: nobody finished the install.
        await using var context = CreateContext(new BeforeTransaction(() => ExecuteAsync
        (
            "CREATE TABLE \"AuditHeader\" (\"HeaderId\" TEXT)"
        )));

        var exception = await Assert.ThrowsAsync<SqliteException>(() => AuditSchemaMigrator.RunAsync(context));

        Assert.Contains("AuditHeader", exception.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task RunAsync_throws_the_original_error_when_the_version_cannot_be_read_again()
    {
        // A version table without the Version column makes the second read fail too.
        await using var context = CreateContext(new BeforeTransaction(() => ExecuteAsync
        (
            $"CREATE TABLE \"{AuditSchemaConstants.VersionTableName}\" (\"Other\" INTEGER)"
        )));

        var exception = await Assert.ThrowsAsync<SqliteException>(() => AuditSchemaMigrator.RunAsync(context));

        Assert.Contains("already exists", exception.Message, StringComparison.Ordinal);
    }



    private AuditMigrationsDbContext CreateContext(params IInterceptor[] interceptors)
    {
        var options = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseSqlite(ConnectionString)
            .AddInterceptors(interceptors)
            .Options;
        return new AuditMigrationsDbContext(options, new AuditOptions());
    }



    private async Task InstallAsync()
    {
        await using var other = CreateContext();
        await AuditSchemaMigrator.RunAsync(other);
    }



    private async Task ExecuteAsync(string sql)
    {
        await using var connection = new SqliteConnection(ConnectionString);
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = sql;
        await command.ExecuteNonQueryAsync();
    }



    private sealed class BeforeTransaction : DbTransactionInterceptor
    {
        private readonly Func<Task> _action;



        public BeforeTransaction(Func<Task> action)
        {
            _action = action;
        }



        public override async ValueTask<InterceptionResult<DbTransaction>> TransactionStartingAsync
        (
            DbConnection connection,
            TransactionStartingEventData eventData,
            InterceptionResult<DbTransaction> result,
            CancellationToken cancellationToken = default
        )
        {
            await _action();
            return result;
        }
    }
}
#endif
