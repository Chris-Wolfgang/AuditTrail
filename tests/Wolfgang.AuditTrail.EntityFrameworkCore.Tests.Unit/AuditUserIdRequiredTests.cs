using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// A user provider that returns no <see cref="AuditUser.UserId"/> fails the save with an
/// <see cref="InvalidOperationException"/> that names the provider, instead of a database
/// NOT NULL error, and the entity change is not committed (issue #608).
/// </summary>
public sealed class AuditUserIdRequiredTests
{
    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("   ")]
    public async Task An_audited_async_save_with_no_UserId_throws_a_message_naming_the_provider(string? userId)
    {
        using var fixture = new AuditFixture(userId: userId!);
        await using var context = fixture.CreateContext();
        context.Customers.Add(new Customer { Name = "Ada" });

        var ex = await Assert.ThrowsAsync<InvalidOperationException>(() => fixture.SaveAsync(context));

        Assert.Contains(typeof(StaticAuditUserProvider).FullName!, ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void An_audited_sync_save_with_no_UserId_throws_a_message_naming_the_provider()
    {
        using var fixture = new AuditFixture(userId: string.Empty);
        using var context = fixture.CreateContext();
        context.Customers.Add(new Customer { Name = "Ada" });

        var ex = Assert.Throws<InvalidOperationException>(() => context.SaveChanges());

        Assert.Contains("returned an AuditUser with no UserId", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task A_save_that_fails_for_a_missing_UserId_commits_no_entity_row()
    {
        using var fixture = new AuditFixture(userId: string.Empty);
        await using (var context = fixture.CreateContext())
        {
            context.Customers.Add(new Customer { Name = "Ada" });
            await Assert.ThrowsAsync<InvalidOperationException>(() => fixture.SaveAsync(context));
        }

        await using var check = fixture.CreateContext();

        Assert.Equal(0, await check.Customers.CountAsync());
    }



    [Fact]
    public async Task An_interceptor_save_with_no_UserId_throws_a_message_naming_the_provider()
    {
        using var fixture = new InterceptorFixture(userId: string.Empty);
        await using var context = fixture.CreateContext();
        context.Customers.Add(new Customer { Name = "Ada" });

        var ex = await Assert.ThrowsAsync<InvalidOperationException>(() => context.SaveChangesAsync());

        Assert.Contains(typeof(StaticAuditUserProvider).FullName!, ex.Message, StringComparison.Ordinal);
    }
}
