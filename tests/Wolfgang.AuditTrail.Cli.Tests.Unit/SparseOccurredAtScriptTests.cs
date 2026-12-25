using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Schema;
using Wolfgang.AuditTrail.Serializers;
using Xunit;

namespace Wolfgang.AuditTrail.Cli.Tests.Unit;



/// <summary>
/// <see cref="AuditMigrationsOptions.SparseOccurredAtUtc"/> (#567) in the SQL Server script
/// the migrations context generates. No database is needed to generate the script.
/// </summary>
public sealed class SparseOccurredAtScriptTests
{
    private const string ConnectionString = "Server=tcp:127.0.0.1,1;Database=audit;Encrypt=true";



    [Fact]
    public void A_sparse_sql_server_install_creates_OccurredAtUtc_as_sparse()
    {
        Assert.Contains("[OccurredAtUtc] datetime2(6) SPARSE NULL", CreateScript(sparse: true), StringComparison.Ordinal);
    }



    [Fact]
    public void A_default_sql_server_install_creates_OccurredAtUtc_as_a_plain_nullable_column()
    {
        var script = CreateScript(sparse: false);

        Assert.Contains("[OccurredAtUtc] datetime2(6) NULL", script, StringComparison.Ordinal);
        Assert.DoesNotContain("SPARSE", script, StringComparison.Ordinal);
    }



    /// <summary>
    /// The model cache key includes the option, so a sparse and a plain context in one
    /// process each get their own model.
    /// </summary>
    [Fact]
    public void Sparse_and_plain_contexts_in_one_process_do_not_share_a_cached_model()
    {
        var scripts = new[] { CreateScript(sparse: true), CreateScript(sparse: false), CreateScript(sparse: true) };

        Assert.Equal
        (
            [true, false, true],
            scripts.Select(s => s.Contains("SPARSE", StringComparison.Ordinal)).ToArray()
        );
    }



    private static string CreateScript(bool sparse)
    {
        var dbOptions = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
            .UseSqlServer(ConnectionString)
            .Options;
        var auditOptions = new AuditOptions
        {
            ValueSerializer     = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };

        using var context = new AuditMigrationsDbContext(dbOptions, auditOptions, new AuditMigrationsOptions { SparseOccurredAtUtc = sparse });
        return context.Database.GenerateCreateScript();
    }
}
