using System;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Schema;
using Wolfgang.AuditTrail.Serializers;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// Pins the <see cref="AuditSchemaVersion"/> version-tracking table configured in
/// <see cref="AuditMigrationsDbContext"/>'s <c>OnModelCreating</c> — table name,
/// single-row key, never-generated id, required version. On net8.0+ a unique schema
/// per test forces a fresh model past the schema-aware model-cache key, so the config
/// re-executes; on net6.0 that key is not registered and the tests share one model,
/// which the assertions (none depends on the schema) hold for just the same.
/// </summary>
public sealed class AuditMigrationsVersionTableConfigTests : IDisposable
{
    private readonly SqliteConnection _connection;

    public AuditMigrationsVersionTableConfigTests()
    {
        _connection = new SqliteConnection("DataSource=:memory:");
        _connection.Open();
    }

    public void Dispose() => _connection.Dispose();

    // Distinct schema (never used elsewhere) → distinct model-cache key → fresh model
    // (net8.0+ only; see the class summary). The model outlives the context that built it.
    private IEntityType VersionEntity(string uniqueSchema)
    {
        var options = new AuditOptions
        {
            Schema = uniqueSchema,
            ValueSerializer = new StringAuditValueSerializer(),
            EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
        };
        var builder = new DbContextOptionsBuilder<AuditMigrationsDbContext>().UseSqlite(_connection);
        using var ctx = new AuditMigrationsDbContext(builder.Options, options);
        return ctx.Model.FindEntityType(typeof(AuditSchemaVersion))!;
    }



    [Fact]
    public void Version_table_uses_the_constant_table_name()
    {
        Assert.Equal(AuditSchemaConstants.VersionTableName, VersionEntity("mvt_probe_name").GetTableName());
    }



    [Fact]
    public void Version_table_key_is_Id_and_never_generated()
    {
        var e = VersionEntity("mvt_probe_key");
        Assert.Equal(nameof(AuditSchemaVersion.Id), Assert.Single(e.FindPrimaryKey()!.Properties).Name);
        Assert.Equal(ValueGenerated.Never, e.FindProperty(nameof(AuditSchemaVersion.Id))!.ValueGenerated);
    }



    [Fact]
    public void Version_column_is_required()
    {
        Assert.False(VersionEntity("mvt_probe_req").FindProperty(nameof(AuditSchemaVersion.Version))!.IsNullable);
    }
}
