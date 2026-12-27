using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// #597: capture fails closed on a value the serializer cannot record, rather than storing the
/// type's name, and a shared-type entity is recorded under EF Core's name for it.
/// </summary>
public sealed class UnrecordableValueTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };



    public UnrecordableValueTests()
    {
        _connection.Open();

        using var context = CreateContext();
        context.Database.EnsureCreated();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    [Fact]
    public async Task A_value_the_serializer_cannot_record_fails_the_save_and_names_the_column()
    {
        await using var context = CreateContext();
        context.Add(new Painting { Title = "Dawn", Colour = new Colour("ochre") });

        var error = await Assert.ThrowsAsync<InvalidOperationException>(() => context.SaveChangesAsync());

        Assert.Contains($"{typeof(Painting).FullName}.Colour", error.Message, StringComparison.Ordinal);
        Assert.IsType<NotSupportedException>(error.InnerException);
        Assert.Empty(await ReadHeadersAsync());
        Assert.Equal("ochre", new Colour("ochre").Name);
    }



    [Fact]
    public async Task An_unrecordable_column_marked_NotAudited_saves()
    {
        var frame = new Frame { Material = "oak", Colour = new Colour("gilt") };
        await using (var context = CreateContext())
        {
            context.Add(frame);
            await context.SaveChangesAsync();
        }

        var header = Assert.Single(await ReadHeadersAsync());
        Assert.Equal
        (
            (Key: frame.FrameId.ToString(CultureInfo.InvariantCulture), Columns: "Material"),
            (Key: header.EntityKey, Columns: string.Join(",", header.Details.Select(d => d.ColumnName)))
        );
    }



    [Fact]
    public async Task An_implicit_join_entity_is_recorded_under_its_EF_Core_name()
    {
        var painting = new Painting { Title = "Dusk" };
        var gallery = new Gallery { Name = "North", Paintings = new List<Painting> { painting } };
        await using (var context = CreateContext())
        {
            context.Add(gallery);
            await context.SaveChangesAsync();
        }

        var headers = await ReadHeadersAsync();
        var join = Assert.Single(headers, h => !h.EntityType.StartsWith(typeof(Painting).Namespace!, StringComparison.Ordinal));
        Assert.Equal("GalleryPainting", join.EntityType);
        Assert.Equal
        (
            new[] { gallery.GalleryId, painting.PaintingId }.Select(id => id.ToString(CultureInfo.InvariantCulture)).OrderBy(k => k, StringComparer.Ordinal),
            join.EntityKey.Split('|').OrderBy(k => k, StringComparer.Ordinal)
        );
    }



    private Model CreateContext() =>
        new(new DbContextOptionsBuilder<Model>().UseSqlite(_connection).Options, _options);



    private async Task<List<AuditHeader>> ReadHeadersAsync()
    {
        await using var context = CreateContext();
        return await context.Set<AuditHeader>().Include(h => h.Details).ToListAsync();
    }



    internal sealed class Colour
    {
        public Colour(string name)
        {
            Name = name;
        }



        public string Name { get; }
    }



    internal sealed class Painting
    {
        public int PaintingId { get; set; }

        public string Title { get; set; } = string.Empty;

        public Colour? Colour { get; set; }

        public List<Gallery> Galleries { get; set; } = new();
    }



    internal sealed class Frame
    {
        public int FrameId { get; set; }

        public string Material { get; set; } = string.Empty;

        [NotAudited]
        public Colour? Colour { get; set; }
    }



    internal sealed class Gallery
    {
        public int GalleryId { get; set; }

        public string Name { get; set; } = string.Empty;

        public List<Painting> Paintings { get; set; } = new();
    }



    internal sealed class Model : AuditingDbContext
    {
        public Model(DbContextOptions<Model> options, AuditOptions auditOptions)
            : base(options, new StaticAuditUserProvider("value-user"), auditOptions)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Painting>().Property(p => p.Colour).HasConversion(c => c!.Name, s => new Colour(s));
            modelBuilder.Entity<Frame>().Property(f => f.Colour).HasConversion(c => c!.Name, s => new Colour(s));
            modelBuilder.Entity<Gallery>().HasMany(g => g.Paintings).WithMany(p => p.Galleries);
            base.OnModelCreating(modelBuilder);
        }
    }
}
