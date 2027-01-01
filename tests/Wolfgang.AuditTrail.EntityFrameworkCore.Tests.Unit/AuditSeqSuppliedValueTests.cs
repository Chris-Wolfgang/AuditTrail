using System;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// A header that already carries an <see cref="AuditHeader.AuditSeq"/> (one imported from
/// another store) must not write that number: this store numbers its own rows (#823).
/// </summary>
public sealed class AuditSeqSuppliedValueTests
{
    [Fact]
    public async Task An_AuditSeq_set_before_the_insert_is_not_stored()
    {
        using var fixture = new AuditFixture();
        var headerId = Guid.NewGuid();

        await using (var context = fixture.CreateContext())
        {
            context.Set<AuditHeader>().Add
            (
                new AuditHeader
                {
                    HeaderId = headerId,
                    AuditSeq = 987_654,
                    UserId = "import",
                    EntityType = "Customer",
                    EntityTable = "Customers",
                    EntityKey = "1",
                }
            );
            await context.SaveChangesAsync();
        }

        await using var verify = fixture.CreateContext();
        var stored = await verify.Set<AuditHeader>().AsNoTracking().SingleAsync(h => h.HeaderId == headerId);
        Assert.NotEqual(987_654, stored.AuditSeq);
    }
}
