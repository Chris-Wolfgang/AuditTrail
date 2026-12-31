using System;
using System.Linq;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ValueGeneration;
using Microsoft.Extensions.Caching.Memory;
using Wolfgang.AuditTrail.Internal;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// The per-entity-type decision behind <see cref="AuditSaveMode"/> (#688): which key and
/// audited properties the database sets, worked out once per model.
/// </summary>
public sealed class AuditSavePlannerTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Theory]
    [InlineData(nameof(Generated.GeneratedGuid), false)]
    [InlineData(nameof(Generated.StoreGuid), true)]
    [InlineData(nameof(Generated.GuidWithDefaultSql), true)]
    [InlineData(nameof(Generated.GuidWithComputedSql), true)]
    [InlineData(nameof(Generated.GuidWithDefaultValue), true)]
    [InlineData(nameof(Generated.NullableGuidOnUpdate), true)]
    [InlineData(nameof(Generated.SequenceStyleLong), true)]
    [InlineData(nameof(Generated.NotAuditedComputed), false)]
    public void Only_values_the_database_sets_on_audited_members_need_the_second_pass(string property, bool needsTwoPasses)
    {
        using var context = CreateOwnModel(property);

        var plan = AuditEntityPlan.For(context.Model.FindEntityType(typeof(Generated))!);

        Assert.Equal
        (
            needsTwoPasses ? $"Generated.{property}" : string.Empty,
            string.Join(",", plan.StoreGeneratedMembers)
        );
    }



    [Fact]
    public void The_single_pass_check_runs_once_per_model()
    {
        // A model cache of its own: EF Core's shared one has a size limit, and once the other
        // tests' models fill it, it may not keep this model, so the two contexts would each build one.
        using var modelCache = new MemoryCache(new MemoryCacheOptions());
        var options = new DbContextOptionsBuilder()
            .UseSqlite(_connection)
            .UseMemoryCache(modelCache)
            .Options;
        using var first = new PlannerContext(options, nameof(Generated.SequenceStyleLong));
        using var second = new PlannerContext(options, nameof(Generated.SequenceStyleLong));

        Assert.Throws<InvalidOperationException>(() => AuditSavePlanner.EnsureSinglePassModel(first.Model));
        Assert.Throws<InvalidOperationException>(() => AuditSavePlanner.EnsureSinglePassModel(second.Model));

        Assert.Same(first.Model, second.Model);
        Assert.Same
        (
            first.Model.FindRuntimeAnnotationValue("Wolfgang.AuditTrail:SinglePassProblems"),
            second.Model.FindRuntimeAnnotationValue("Wolfgang.AuditTrail:SinglePassProblems")
        );
    }



    [Theory]
    [InlineData(nameof(Generated.GeneratedGuid), true)]
    [InlineData(nameof(Generated.StoreGuid), false)]
    public void EF_Core_sets_a_guid_generated_on_add_in_the_app_only_for_a_key_or_with_a_generator(string property, bool setOnAdd)
    {
        using var context = CreateOwnModel(property);
        var entity = new Generated();

        context.Add(entity);

        // The premise of the one-save rule: such a value is final before the save runs. A
        // non-key Guid generated on add with no generator is left to the database.
        Assert.Equal
        (
            (true, setOnAdd, true, Guid.Empty, Guid.Empty, Guid.Empty, (Guid?)null, 0L, 0),
            (
                entity.Id != Guid.Empty,
                entity.GeneratedGuid != Guid.Empty,
                entity.StoreGuid == Guid.Empty,
                entity.GuidWithDefaultSql,
                entity.GuidWithComputedSql,
                entity.GuidWithDefaultValue,
                entity.NullableGuidOnUpdate,
                entity.SequenceStyleLong,
                entity.NotAuditedComputed
            )
        );
    }



    [Fact]
    public void A_keyless_type_needs_no_second_pass_of_its_own()
    {
        using var context = CreateOwnModel(nameof(Generated.GeneratedGuid));

        var plan = AuditEntityPlan.For(context.Model.FindEntityType(typeof(Summary))!);

        Assert.Equal
        (
            (true, false, nameof(Summary.Name), string.Empty),
            (plan.KeyProperties is null, plan.NeedsTwoPasses, plan.Properties.Single().ColumnName, new Summary().Name)
        );
    }



    // No service-provider caching: a context gets a service provider, and so a model, of its own.
    private PlannerContext CreateOwnModel(string generatedProperty)
    {
        var options = new DbContextOptionsBuilder()
            .UseSqlite(_connection)
            .EnableServiceProviderCaching(false)
            .Options;

        return new PlannerContext(options, generatedProperty);
    }



    public sealed class Generated
    {
        public Guid Id { get; set; }

        public Guid GeneratedGuid { get; set; }

        public Guid StoreGuid { get; set; }

        public Guid GuidWithDefaultSql { get; set; }

        public Guid GuidWithComputedSql { get; set; }

        public Guid GuidWithDefaultValue { get; set; }

        public Guid? NullableGuidOnUpdate { get; set; }

        public long SequenceStyleLong { get; set; }

        [NotAudited]
        public int NotAuditedComputed { get; set; }
    }



    public sealed class Summary
    {
        public string Name { get; set; } = string.Empty;
    }



    /// <summary>
    /// Configures one of <see cref="Generated"/>'s properties as generated. Built through
    /// <see cref="CreateOwnModel"/>, each instance gets a model of its own.
    /// </summary>
    private sealed class PlannerContext : DbContext
    {
        public PlannerContext(DbContextOptions options, string generatedProperty)
            : base(options)
        {
            GeneratedProperty = generatedProperty;
        }



        public string GeneratedProperty { get; }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            var entity = modelBuilder.Entity<Generated>();
            switch (GeneratedProperty)
            {
                case nameof(Generated.GeneratedGuid):
                    entity.Property(g => g.GeneratedGuid).ValueGeneratedOnAdd().HasValueGenerator<GuidValueGenerator>();
                    break;
                case nameof(Generated.StoreGuid):
                    entity.Property(g => g.StoreGuid).ValueGeneratedOnAdd();
                    break;
                case nameof(Generated.GuidWithDefaultSql):
                    entity.Property(g => g.GuidWithDefaultSql).HasDefaultValueSql("(randomblob(16))");
                    break;
                case nameof(Generated.GuidWithComputedSql):
                    entity.Property(g => g.GuidWithComputedSql).HasComputedColumnSql("(randomblob(16))").ValueGeneratedOnAdd();
                    break;
                case nameof(Generated.GuidWithDefaultValue):
                    entity.Property(g => g.GuidWithDefaultValue).HasDefaultValue(Guid.Empty);
                    break;
                case nameof(Generated.NullableGuidOnUpdate):
                    entity.Property(g => g.NullableGuidOnUpdate).ValueGeneratedOnUpdate();
                    break;
                case nameof(Generated.SequenceStyleLong):
                    entity.Property(g => g.SequenceStyleLong).ValueGeneratedOnAdd();
                    break;
                default:
                    entity.Property(g => g.NotAuditedComputed).HasComputedColumnSql("1");
                    break;
            }

            modelBuilder.Entity<Summary>().HasNoKey().ToView("Summaries");
            modelBuilder.ApplyAuditing(new AuditOptions());
        }
    }
}
