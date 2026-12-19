using System;
using System.Data.Common;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// Drives the <c>verifySucceeded</c> delegates in
/// <c>AuditingDbContext.SaveChanges</c> /
/// <c>SaveChangesAsync</c> via <see cref="VerifyingFakeExecutionStrategy"/>,
/// so the bodies of <c>VerifyAuditCommitted{,Async}</c> actually execute.
/// Issue #101 — the commit-lost retry probe is the last remaining coverage
/// gap in the EFCore package after #100.
/// </summary>
public sealed class AuditingDbContextVerifyCommittedTests : IDisposable
{
    private readonly DbConnection _connection;
    private readonly AuditOptions _options;



    public AuditingDbContextVerifyCommittedTests()
    {
        _connection = new SqliteConnection("Filename=:memory:");
        _connection.Open();

        _options = new AuditOptions
        {
            ValueSerializer     = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };

        // Seed schema via a context without the verifying strategy.
        using var seed = NewContext(withVerifyingStrategy: false);
        seed.Database.EnsureCreated();
    }



    public void Dispose() => _connection.Dispose();



    private TestDbContext NewContext(bool withVerifyingStrategy, bool simulateLostCommit = false)
    {
        var builder = new DbContextOptionsBuilder<TestDbContext>()
            .UseSqlite(_connection);

        if (withVerifyingStrategy && simulateLostCommit)
        {
            builder.ReplaceService<IExecutionStrategyFactory, LostCommitVerifyingFakeExecutionStrategyFactory>();
        }
        else if (withVerifyingStrategy)
        {
            builder.ReplaceService<IExecutionStrategyFactory, VerifyingFakeExecutionStrategyFactory>();
        }

        return new TestDbContext(builder.Options, new StaticAuditUserProvider("verify-user"), _options);
    }



    [Fact]
    public void SaveChanges_invokes_VerifyAuditCommitted_and_finds_the_audit_row()
    {
        // VerifyingFakeExecutionStrategy.Execute calls operation (the audit
        // save) followed by verifySucceeded (which queries AuditHeader for the
        // TransactionId). After a committed save the probe must report success.
        using (var context = NewContext(withVerifyingStrategy: true))
        {
            context.Customers.Add(new Customer { Name = "Verified", Email = "v@example.com" });
            context.SaveChanges();

            Assert.True(VerifyingFakeExecutionStrategy.GetLastProbeResult(context));
        }

        using var verify = NewContext(withVerifyingStrategy: false);
        var header = verify.Set<AuditHeader>().Single();
        Assert.Equal("Verified", verify.Customers.Single().Name);
        // Cross-check: a re-query for the same TransactionId returns true,
        // matching what the verifySucceeded delegate would have observed.
        Assert.Contains(verify.Set<AuditHeader>(), h => h.TransactionId == header.TransactionId);
    }



    [Fact]
    public async Task SaveChangesAsync_invokes_VerifyAuditCommittedAsync_and_finds_the_audit_row()
    {
        await using (var context = NewContext(withVerifyingStrategy: true))
        {
            context.Customers.Add(new Customer { Name = "VerifiedAsync", Email = "va@example.com" });
            await context.SaveChangesAsync();

            Assert.True(VerifyingFakeExecutionStrategy.GetLastProbeResult(context));
        }

        await using var verify = NewContext(withVerifyingStrategy: false);
        var header = await verify.Set<AuditHeader>().SingleAsync();
        Assert.Equal("VerifiedAsync", (await verify.Customers.SingleAsync()).Name);
        var headers = await verify.Set<AuditHeader>().ToListAsync();
        Assert.Contains(headers, h => h.TransactionId == header.TransactionId);
    }



    private void SeedUnrelatedAuditRow()
    {
        using var seed = NewContext(withVerifyingStrategy: false);
        seed.Customers.Add(new Customer { Name = "Earlier", Email = "e@example.com" });
        seed.SaveChanges();

        Assert.NotEmpty(seed.Set<AuditHeader>().AsNoTracking());
    }



    [Fact]
    public void VerifyAuditCommitted_returns_false_when_no_row_matches()
    {
        // Negative branch of VerifyAuditCommitted: the lost-commit strategy
        // deletes the save's audit rows before probing, as when a commit never
        // reached the database, so no AuditHeader row carries its TransactionId.
        // An earlier save leaves an audit row with another TransactionId, so a
        // probe that ignores the id would report true.
        SeedUnrelatedAuditRow();

        using var context = NewContext(withVerifyingStrategy: true, simulateLostCommit: true);
        context.Customers.Add(new Customer { Name = "NotYet", Email = "n@example.com" });

        context.SaveChanges();

        Assert.False(VerifyingFakeExecutionStrategy.GetLastProbeResult(context));
    }



    [Fact]
    public async Task VerifyAuditCommittedAsync_returns_false_when_no_row_matches()
    {
        SeedUnrelatedAuditRow();

        await using var context = NewContext(withVerifyingStrategy: true, simulateLostCommit: true);
        context.Customers.Add(new Customer { Name = "NotYetAsync", Email = "na@example.com" });

        await context.SaveChangesAsync();

        Assert.False(VerifyingFakeExecutionStrategy.GetLastProbeResult(context));
    }
}
