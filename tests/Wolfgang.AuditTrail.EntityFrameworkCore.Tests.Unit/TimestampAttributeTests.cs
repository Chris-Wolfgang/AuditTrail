using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage;
using Microsoft.Extensions.DependencyInjection;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;
using static Wolfgang.AuditTrail.Tests.Unit.TestSupport.SaveModeModel;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// #808: <see cref="CreatedAtAttribute"/> and <see cref="ModifiedAtAttribute"/> (and their fluent
/// forms) set the current UTC time on save, before the audit rows are captured, on both save
/// paths and in every save mode.
/// </summary>
public sealed class TimestampAttributeTests : IDisposable
{
    private static readonly DateTimeOffset First = new(2026, 1, 2, 3, 4, 5, TimeSpan.Zero);
    private static readonly DateTimeOffset Second = First.AddHours(1);
    private static readonly DateTimeOffset Imported = new(2001, 2, 3, 4, 5, 6, TimeSpan.Zero);

    private readonly SqliteConnection _connection = new("Filename=:memory:");
    private readonly SteppingClock _clock = new(First);

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };



    public TimestampAttributeTests()
    {
        _connection.Open();
        using var seed = ReadContext();
        seed.Database.EnsureCreated();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    /// <summary>Both save paths, sync and async, in both save modes.</summary>
    public static TheoryData<bool, bool, AuditSaveMode> Paths()
    {
        var data = new TheoryData<bool, bool, AuditSaveMode>();
        foreach (var auditingContext in new[] { false, true })
        {
            foreach (var useAsync in new[] { false, true })
            {
                data.Add(auditingContext, useAsync, AuditSaveMode.TwoPass);
                data.Add(auditingContext, useAsync, AuditSaveMode.SinglePass);
            }
        }

        return data;
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task An_insert_sets_both_times_to_one_instant_and_audits_them(bool auditingContext, bool useAsync, AuditSaveMode mode)
    {
        _options.SaveMode = mode;
        await using (var context = CreateContext(auditingContext))
        {
            context.Add(new Article { Title = "a" });
            context.Add(new Article { Title = "b" });
            await SaveAsync(context, useAsync);
        }

        await using var read = ReadContext();
        Assert.All(await read.Set<Article>().ToListAsync(), a => Assert.Equal((First, First), (a.CreatedAtUtc, a.ModifiedAtUtc)));
        Assert.Equal
        (
            new[] { "CreatedAtUtc", "CreatedAtUtc", "ModifiedAtUtc", "ModifiedAtUtc" },
            (await AuditedTimesAsync(read, AuditOperation.Insert, First)).ToArray()
        );
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task An_update_sets_and_audits_only_the_modified_time(bool auditingContext, bool useAsync, AuditSaveMode mode)
    {
        await SeedArticleAsync();
        _options.SaveMode = mode;

        await using (var context = CreateContext(auditingContext))
        {
            (await context.Set<Article>().SingleAsync()).Title = "changed";
            await SaveAsync(context, useAsync);
        }

        await using var read = ReadContext();
        var article = await read.Set<Article>().SingleAsync();
        Assert.Equal((First, Second), (article.CreatedAtUtc, article.ModifiedAtUtc));
        Assert.Equal(new[] { "ModifiedAtUtc" }, (await AuditedTimesAsync(read, AuditOperation.Update, Second)).ToArray());
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task An_insert_keeps_a_creation_time_the_application_set(bool auditingContext)
    {
        await using (var context = CreateContext(auditingContext))
        {
            context.Add(new Article { Title = "import", CreatedAtUtc = Imported, ModifiedAtUtc = Imported });
            await context.SaveChangesAsync();
        }

        await using var read = ReadContext();
        var article = await read.Set<Article>().SingleAsync();
        Assert.Equal((Imported, First), (article.CreatedAtUtc, article.ModifiedAtUtc));
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task Updating_a_detached_entity_does_not_overwrite_its_creation_time(bool auditingContext)
    {
        var id = await SeedArticleAsync();

        await using (var context = CreateContext(auditingContext))
        {
            context.Update(new Article { ArticleId = id, Title = "detached" });
            await context.SaveChangesAsync();
        }

        await using var read = ReadContext();
        var article = await read.Set<Article>().SingleAsync();
        Assert.Equal(("detached", First, Second), (article.Title, article.CreatedAtUtc, article.ModifiedAtUtc));
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_change_to_the_creation_time_alone_is_discarded_and_saves_nothing(bool auditingContext)
    {
        await SeedArticleAsync();

        await using (var context = CreateContext(auditingContext))
        {
            var article = await context.Set<Article>().SingleAsync();
            article.CreatedAtUtc = Imported;

            Assert.Equal(0, await context.SaveChangesAsync());
            Assert.Equal((First, First), (article.CreatedAtUtc, article.ModifiedAtUtc));
        }

        await using var read = ReadContext();
        Assert.False(await read.Set<AuditHeader>().AnyAsync(h => h.Operation == AuditOperation.Update));
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task An_entity_with_no_changed_column_is_not_stamped(bool auditingContext)
    {
        await SeedArticleAsync();

        await using var context = CreateContext(auditingContext);
        var article = await context.Set<Article>().SingleAsync();
        article.Title = "other";
        article.Title = "seed";

        Assert.Equal(0, await context.SaveChangesAsync());
        Assert.Equal(First, article.ModifiedAtUtc);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_change_to_a_column_that_is_not_audited_records_the_new_modified_time_alone(bool auditingContext)
    {
        await SeedArticleAsync();

        await using (var context = CreateContext(auditingContext))
        {
            (await context.Set<Article>().SingleAsync()).Draft = "secret";
            await context.SaveChangesAsync();
        }

        await using var read = ReadContext();
        var header = await read.Set<AuditHeader>().Include(h => h.Details).SingleAsync(h => h.Operation == AuditOperation.Update);
        Assert.Equal("ModifiedAtUtc", Assert.Single(header.Details).ColumnName);
        Assert.Equal(Second, (await read.Set<Article>().SingleAsync()).ModifiedAtUtc);
    }



    [Theory]
    [InlineData(false, false)]
    [InlineData(false, true)]
    [InlineData(true, false)]
    [InlineData(true, true)]
    public async Task An_entity_that_is_not_audited_is_stamped_without_audit_rows(bool auditingContext, bool useAsync)
    {
        await using (var context = CreateContext(auditingContext))
        {
            var visit = context.Add(new Visit()).Entity;
            await SaveAsync(context, useAsync);
            _clock.Now = Second;
            visit.Page = "home";
            await SaveAsync(context, useAsync);
        }

        await using var read = ReadContext();
        var saved = await read.Set<Visit>().SingleAsync();
        Assert.Equal((First.UtcDateTime, Second.UtcDateTime), (saved.CreatedAt, saved.ModifiedAt));
        Assert.False(await read.Set<AuditHeader>().AnyAsync());
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task Fluent_marks_work_on_nullable_utc_date_times_and_shadow_properties(bool auditingContext)
    {
        await using var context = CreateContext(auditingContext);
        var visit = context.Add(new Visit());
        await context.SaveChangesAsync();

        Assert.Equal
        (
            (DateTimeKind.Utc, DateTimeKind.Utc, First),
            (visit.Entity.CreatedAt!.Value.Kind, visit.Entity.ModifiedAt!.Value.Kind, visit.Property<DateTimeOffset?>("Seen").CurrentValue)
        );
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_delete_does_not_stamp_the_entity(bool auditingContext)
    {
        await SeedArticleAsync();

        await using var context = CreateContext(auditingContext);
        var article = await context.Set<Article>().SingleAsync();
        context.Remove(article);
        await context.SaveChangesAsync();

        Assert.Equal(First, article.ModifiedAtUtc);
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_failed_insert_can_be_saved_again_with_equal_times(bool auditingContext, bool useAsync, AuditSaveMode mode)
    {
        _options.SaveMode = mode;
        var failure = new FailingSave { FailuresLeft = 1 };

        await using (var context = CreateContext(auditingContext, failure))
        {
            var article = context.Add(new Article { Title = "retry" }).Entity;

            await Assert.ThrowsAsync<DbUpdateException>(() => SaveAsync(context, useAsync));
            Assert.Equal((default, default), (article.CreatedAtUtc, article.ModifiedAtUtc));

            _clock.Now = Second;
            await SaveAsync(context, useAsync);
        }

        await using var read = ReadContext();
        var saved = await read.Set<Article>().SingleAsync();
        Assert.Equal((Second, Second), (saved.CreatedAtUtc, saved.ModifiedAtUtc));
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_failed_update_puts_the_modified_time_back(bool auditingContext, bool useAsync, AuditSaveMode mode)
    {
        await SeedArticleAsync();
        _options.SaveMode = mode;
        var failure = new FailingSave { FailuresLeft = 1 };

        await using var context = CreateContext(auditingContext, failure);
        var article = await context.Set<Article>().SingleAsync();
        article.Title = "changed";

        await Assert.ThrowsAsync<DbUpdateException>(() => SaveAsync(context, useAsync));

        var entry = context.Entry(article);
        Assert.Equal
        (
            (First, false, true),
            (article.ModifiedAtUtc, entry.Property(a => a.ModifiedAtUtc).IsModified, entry.Property(a => a.Title).IsModified)
        );
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_failed_audit_pass_puts_the_times_back_before_a_strategy_retry(bool useAsync)
    {
        // The interceptor stamps once per attempt, so the retry must not take the failed
        // attempt's creation time for one the application set.
        var failure = new FailingAuditInsert { FailuresLeft = 1, CreateException = () => { _clock.Now = Second; return new TransientTestException(); } };

        await using (var context = CreateContext(auditingContext: false, failure, retrying: true))
        {
            context.Add(new Article { Title = "kept" });
            var strategy = context.Database.CreateExecutionStrategy();

            _ = useAsync
                ? await strategy.ExecuteInTransactionAsync(context, (c, ct) => c.SaveChangesAsync(ct), (_, _) => Task.FromResult(false))
                : strategy.ExecuteInTransaction(context, c => c.SaveChanges(), _ => false);
        }

        await using var read = ReadContext();
        var saved = await read.Set<Article>().SingleAsync();
        Assert.Equal((Second, Second), (saved.CreatedAtUtc, saved.ModifiedAtUtc));
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_retry_inside_the_auditing_context_keeps_the_saves_one_instant(bool useAsync)
    {
        var failure = new FailingAuditInsert { FailuresLeft = 1, CreateException = () => { _clock.Now = Second; return new TransientTestException(); } };

        await using (var context = CreateContext(auditingContext: true, failure, retrying: true))
        {
            context.Add(new Article { Title = "kept" });
            await SaveAsync(context, useAsync);
        }

        await using var read = ReadContext();
        var saved = await read.Set<Article>().SingleAsync();
        Assert.Equal((First, First), (saved.CreatedAtUtc, saved.ModifiedAtUtc));
    }



    [Fact]
    public async Task A_save_another_interceptor_stopped_does_not_leave_its_times_behind()
    {
        // Registered after the audit interceptor, so EF raises no failure hook.
        var blocker = new BlockingInterceptor { Blocks = 1 };

        await using var context = CreateContext(auditingContext: false, blocker);
        var visit = context.Add(new Visit()).Entity;
        await Assert.ThrowsAsync<InvalidOperationException>(() => context.SaveChangesAsync());

        _clock.Now = Second;
        await context.SaveChangesAsync();

        Assert.Equal((Second.UtcDateTime, Second.UtcDateTime), (visit.CreatedAt, visit.ModifiedAt));
    }



    [Fact]
    public async Task A_rejected_save_that_does_not_accept_changes_puts_the_times_back()
    {
        await using var context = CreateContext(auditingContext: false);
        var article = context.Add(new Article { Title = "rejected" }).Entity;

        await Assert.ThrowsAsync<InvalidOperationException>(() => context.SaveChangesAsync(acceptAllChangesOnSuccess: false));

        Assert.Equal((default, default), (article.CreatedAtUtc, article.ModifiedAtUtc));
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task What_a_hook_adds_gets_the_saves_instant(bool auditingContext, bool useAsync, AuditSaveMode mode)
    {
        _options.SaveMode = mode;

        await using (var context = CreateContext(auditingContext, hooks: new IAuditRowsWrittenHook[] { new VisitHook() }))
        {
            context.Add(new Article { Title = "hooked" });
            await SaveAsync(context, useAsync);
        }

        await using var read = ReadContext();
        var visit = await read.Set<Visit>().SingleAsync();
        Assert.Equal((First.UtcDateTime, First.UtcDateTime), (visit.CreatedAt, visit.ModifiedAt));
    }



    [Fact]
    public async Task UseAuditing_takes_the_clock_from_the_container()
    {
        var services = new ServiceCollection();
        services.AddSingleton<TimeProvider>(_clock);
        services.AddEfCoreAuditing<DefaultCtorTestUserProvider>();
        await using var provider = services.BuildServiceProvider();

        await using (var context = new PlainTimesContext(new DbContextOptionsBuilder().UseSqlite(_connection).UseAuditing(provider).Options, _options))
        {
            context.Add(new Article { Title = "di" });
            await context.SaveChangesAsync();
        }

        await using var read = ReadContext();
        Assert.Equal
        (
            (First, First.UtcDateTime),
            ((await read.Set<Article>().SingleAsync()).CreatedAtUtc, (await read.Set<AuditHeader>().SingleAsync()).AuditedAtUtc)
        );
    }



    [Fact]
    public void A_property_that_cannot_be_stamped_fails_the_first_save_of_any_type_naming_each_one()
    {
        var options = new DbContextOptionsBuilder().UseSqlite(_connection).AddInterceptors(CreateInterceptor()).Options;
        using var context = new InvalidContext(options, _options);
        context.Add(new Note { Text = "innocent" });

        var message = Assert.Throws<InvalidOperationException>(() => context.SaveChanges()).Message;

        Assert.Equal
        (
            "AuditTrail cannot set these [CreatedAt] / [ModifiedAt] properties: "
#if NET8_0_OR_GREATER
            + "Inner.At is on a complex type; mark a property of the entity that contains it. "
            + "Invalid.Both is marked as both. "
#else
            + "Invalid.Both is marked as both. "
#endif
            + "Invalid.Computed is configured so that EF Core does not write it. "
            + "Invalid.Frozen is configured so that EF Core does not write it. "
            + "Invalid.InvalidId is part of a key. "
            + "Invalid.Text is a String, not a DateTimeOffset or a DateTime. "
            + "OwnedPart.At is on an owned type; mark a property of the owning entity.",
            message
        );
    }



    [Fact]
    public void Fluent_marks_reject_other_property_types_and_a_null_builder()
    {
        var builder = new ModelBuilder();
        var text = builder.Entity<Note>().Property(n => n.Text);

        Assert.Equal
        (
            ("builder", "builder"),
            (
                Assert.Throws<ArgumentException>(() => text.IsCreatedAt()).ParamName,
                Assert.Throws<ArgumentException>(() => text.IsModifiedAt()).ParamName
            )
        );
        Assert.Throws<ArgumentNullException>(() => ((PropertyBuilder)null!).IsCreatedAt());
        Assert.Throws<ArgumentNullException>(() => ((PropertyBuilder)null!).IsModifiedAt());
    }



    private static async Task<List<string>> AuditedTimesAsync(DbContext read, AuditOperation operation, DateTimeOffset expected)
    {
        var details = await read
            .Set<AuditHeader>()
            .Where(h => h.Operation == operation)
            .SelectMany(h => h.Details)
            .Where(d => d.ColumnName == "CreatedAtUtc" || d.ColumnName == "ModifiedAtUtc")
            .ToListAsync();

        Assert.All(details, d => Assert.Equal(expected, DateTimeOffset.Parse(d.ValueText!, System.Globalization.CultureInfo.InvariantCulture)));
        return details.Select(d => d.ColumnName).OrderBy(n => n, StringComparer.Ordinal).ToList();
    }



    /// <summary>Saves one article at <see cref="First"/>, then moves the clock to <see cref="Second"/>.</summary>
    private async Task<Guid> SeedArticleAsync()
    {
        await using var context = CreateContext(auditingContext: true);
        var article = context.Add(new Article { Title = "seed" }).Entity;
        await context.SaveChangesAsync();
        _clock.Now = Second;
        return article.ArticleId;
    }



    private static async Task SaveAsync(DbContext context, bool useAsync)
    {
        if (useAsync)
        {
            await context.SaveChangesAsync();
        }
        else
        {
            context.SaveChanges();
        }
    }



    private AuditSaveChangesInterceptor CreateInterceptor(IReadOnlyCollection<IAuditRowsWrittenHook>? hooks = null)
        => new(new StaticAuditUserProvider("time-user"), _options, bulkWriter: null, _clock, guidProvider: null, hooks);



    private PlainTimesContext ReadContext()
        => new(new DbContextOptionsBuilder().UseSqlite(_connection).Options, _options);



    private DbContext CreateContext(bool auditingContext, IInterceptor? extra = null, bool retrying = false, IReadOnlyCollection<IAuditRowsWrittenHook>? hooks = null)
    {
        var builder = new DbContextOptionsBuilder().UseSqlite(_connection);
        if (!auditingContext)
        {
            builder.AddInterceptors(CreateInterceptor(hooks));
        }

        if (extra is not null)
        {
            builder.AddInterceptors(extra);
        }

        if (retrying)
        {
            builder.ReplaceService<IExecutionStrategyFactory, RetryOnceStrategyFactory>();
        }

        return auditingContext
            ? new AuditedTimesContext(builder.Options, _options, _clock, hooks)
            : new PlainTimesContext(builder.Options, _options);
    }



    private static void ConfigureTimes(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Article>();
        modelBuilder.Entity<Visit>(b =>
        {
            b.Property(v => v.CreatedAt).IsCreatedAt();
            b.Property(v => v.ModifiedAt).IsModifiedAt();
            ((PropertyBuilder)b.Property<DateTimeOffset?>("Seen")).IsModifiedAt();
            ((PropertyBuilder)b.Property<DateTimeOffset?>("Born")).IsCreatedAt();
        });
    }



    // EF Core reads and writes these properties by reflection, so some have no caller in code.
    // ReSharper disable UnusedMember.Local
    // ReSharper disable UnusedAutoPropertyAccessor.Local
    private sealed class Article
    {
        public Guid ArticleId { get; set; }

        public string Title { get; set; } = string.Empty;

        [NotAudited]
        public string? Draft { get; set; }

        [CreatedAt]
        public DateTimeOffset CreatedAtUtc { get; set; }

        [ModifiedAt]
        public DateTimeOffset ModifiedAtUtc { get; set; }
    }



    [NotAudited]
    [ExcludeFromCodeCoverage]
    private sealed class Visit
    {
        public Guid VisitId { get; set; }

        public string? Page { get; set; }

        public DateTime? CreatedAt { get; set; }

        public DateTime? ModifiedAt { get; set; }
    }



    [ExcludeFromCodeCoverage]
    private sealed class Invalid
    {
        [CreatedAt]
        public DateTime InvalidId { get; set; }

        [ModifiedAt]
        public string Text { get; set; } = string.Empty;

        [CreatedAt]
        [ModifiedAt]
        public DateTime Both { get; set; }

        [CreatedAt]
        public DateTime Computed { get; set; }

        [ModifiedAt]
        public DateTime Frozen { get; set; }

        public OwnedPart Part { get; set; } = new();

        public Outer Outer { get; set; } = new();
    }



    [ExcludeFromCodeCoverage]
    private sealed class OwnedPart
    {
        [ModifiedAt]
        public DateTime At { get; set; }
    }



    [ExcludeFromCodeCoverage]
    private sealed class Outer
    {
        public Inner Inner { get; set; } = new();
    }



    [ExcludeFromCodeCoverage]
    private sealed class Inner
    {
        [CreatedAt]
        public DateTime At { get; set; }
    }
    // ReSharper restore UnusedAutoPropertyAccessor.Local
    // ReSharper restore UnusedMember.Local



    private sealed class PlainTimesContext : DbContext
    {
        private readonly AuditOptions _auditOptions;



        public PlainTimesContext(DbContextOptions options, AuditOptions auditOptions)
            : base(options)
        {
            _auditOptions = auditOptions;
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            ConfigureTimes(modelBuilder);
            modelBuilder.ApplyAuditing(_auditOptions);
        }
    }



    private sealed class AuditedTimesContext : AuditingDbContext
    {
        public AuditedTimesContext(DbContextOptions options, AuditOptions auditOptions, TimeProvider clock, IEnumerable<IAuditRowsWrittenHook>? hooks)
            : base(options, new StaticAuditUserProvider("time-user"), auditOptions, bulkWriter: null, clock, guidProvider: null, hooks)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            ConfigureTimes(modelBuilder);
            base.OnModelCreating(modelBuilder);
        }
    }



    private sealed class InvalidContext : DbContext
    {
        private readonly AuditOptions _auditOptions;



        public InvalidContext(DbContextOptions options, AuditOptions auditOptions)
            : base(options)
        {
            _auditOptions = auditOptions;
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Note>();
            modelBuilder.Entity<Invalid>(b =>
            {
                b.Property(i => i.Computed).HasComputedColumnSql("CURRENT_TIMESTAMP");
                b.Property(i => i.Frozen).Metadata.SetAfterSaveBehavior(Microsoft.EntityFrameworkCore.Metadata.PropertySaveBehavior.Ignore);
                b.OwnsOne(i => i.Part);
#if NET8_0_OR_GREATER
                b.ComplexProperty(i => i.Outer, o => o.ComplexProperty(x => x.Inner));
#else
                b.Ignore(i => i.Outer);
#endif
            });
            modelBuilder.ApplyAuditing(_auditOptions);
        }
    }



    private sealed class SteppingClock : TimeProvider
    {
        public SteppingClock(DateTimeOffset now)
        {
            Now = now;
        }



        public DateTimeOffset Now { get; set; }



        // A local offset, so a stamp that is not converted to UTC shows.
        public override DateTimeOffset GetUtcNow() => Now.ToOffset(TimeSpan.FromHours(5));
    }



    private sealed class VisitHook : IAuditRowsWrittenHook
    {
        public void OnAuditRowsWritten(AuditRowsWrittenEventData eventData)
        {
            eventData.DbContext.Add(new Visit { Page = "hook" });
        }



        public Task OnAuditRowsWrittenAsync(AuditRowsWrittenEventData eventData, CancellationToken cancellationToken)
        {
            OnAuditRowsWritten(eventData);
            return Task.CompletedTask;
        }
    }



    /// <summary>Throws from SavingChanges, after the audit interceptor has run.</summary>
    private sealed class BlockingInterceptor : SaveChangesInterceptor
    {
        public int Blocks { get; set; }



        public override ValueTask<InterceptionResult<int>> SavingChangesAsync
        (
            DbContextEventData eventData,
            InterceptionResult<int> result,
            CancellationToken cancellationToken = default
        )
        {
            return Blocks-- > 0 ? throw new InvalidOperationException("blocked") : ValueTask.FromResult(result);
        }
    }



    /// <summary>Fails the statement that writes an article, as often as asked.</summary>
    private sealed class FailingSave : DbCommandInterceptor
    {
        public int FailuresLeft { get; set; }



        public override InterceptionResult<System.Data.Common.DbDataReader> ReaderExecuting
        (
            System.Data.Common.DbCommand command,
            CommandEventData eventData,
            InterceptionResult<System.Data.Common.DbDataReader> result
        )
        {
            Check(command);
            return result;
        }



        public override ValueTask<InterceptionResult<System.Data.Common.DbDataReader>> ReaderExecutingAsync
        (
            System.Data.Common.DbCommand command,
            CommandEventData eventData,
            InterceptionResult<System.Data.Common.DbDataReader> result,
            CancellationToken cancellationToken = default
        )
        {
            Check(command);
            return ValueTask.FromResult(result);
        }



        private void Check(System.Data.Common.DbCommand command)
        {
            if
            (
                FailuresLeft > 0
                && (command.CommandText.Contains("INSERT INTO \"Article\"", StringComparison.Ordinal)
                    || command.CommandText.Contains("UPDATE \"Article\"", StringComparison.Ordinal))
            )
            {
                FailuresLeft--;
                throw new InvalidOperationException("write failed");
            }
        }
    }
}
