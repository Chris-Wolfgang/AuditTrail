using System.Threading.Tasks;
using System.Threading;
using System;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Integration.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Integration;

public class Db2AuditTests : ProviderAuditTestsBase<Db2Fixture>
{
    private readonly Db2Fixture _fixture;

    public Db2AuditTests(Db2Fixture fixture) : base(fixture)
    {
        _fixture = fixture;
    }



    private TestDbContext NewDb2Context()
    {
        var options = new AuditOptions
        {
            ValueSerializer = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };
        return new TestDbContext(_fixture.CreateContextOptions(), new StaticAuditUserProvider("test-user"), options);
    }



    [SkippableFact]
    public async Task Db2TableOnlyDatabaseCreator_Create_is_a_no_op_and_Delete_drops_every_table()
    {
        Skip.IfNot(_fixture.Available, _fixture.UnavailableReason);

        var context = NewDb2Context();
        await using (context)
        {
            await context.Database.EnsureCreatedAsync();
            var creator = (Db2TableOnlyDatabaseCreator)context.GetService<IRelationalDatabaseCreator>();

            creator.Create();
            await creator.CreateAsync();
            Assert.True(await creator.HasTablesAsync());

            creator.Delete();
            Assert.False(await creator.HasTablesAsync());
        }
    }



    [SkippableFact]
    public async Task Db2TableOnlyDatabaseCreator_TryDropTableAsync_when_table_does_not_exist_returns_false()
    {
        Skip.IfNot(_fixture.Available, _fixture.UnavailableReason);

        var context = NewDb2Context();
        await using (context)
        {
            var creator = (Db2TableOnlyDatabaseCreator)context.GetService<IRelationalDatabaseCreator>();
            await context.Database.OpenConnectionAsync();
            try
            {
                Assert.False(await creator.TryDropTableAsync("NOSUCHSCHEMA", "NOSUCHTABLE", CancellationToken.None));
            }
            finally
            {
                await context.Database.CloseConnectionAsync();
            }
        }
    }
}
