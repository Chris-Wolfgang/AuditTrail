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
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Serializers;
using Xunit;
using static Wolfgang.AuditTrail.Tests.Unit.TestSupport.SaveModeModel;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// #814: <see cref="CreatedByAttribute"/> and <see cref="ModifiedByAttribute"/> (and their fluent
/// forms) set the current user on save, before the audit rows are captured, on both save paths
/// and in every save mode.
/// </summary>
public sealed class UserStampAttributeTests : IDisposable
{
    private const string Alice = "alice";
    private const string Bob = @"corp\bob";
    private const string Carol = "carol";

    private readonly SqliteConnection _connection = new("Filename=:memory:");
    private readonly CountingUserProvider _users = new() { UserId = Alice };

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };



    public UserStampAttributeTests()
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
    public async Task An_insert_sets_both_users_and_audits_them(bool auditingContext, bool useAsync, AuditSaveMode mode)
    {
        _options.SaveMode = mode;
        await using (var context = CreateContext(auditingContext))
        {
            context.Add(new Article { Title = "a" });
            context.Add(new Article { Title = "b" });
            await SaveAsync(context, useAsync);
        }

        await using var read = ReadContext();
        Assert.All(await read.Set<Article>().ToListAsync(), a => Assert.Equal((Alice, Alice), (a.CreatedBy, a.ModifiedBy)));
        Assert.Equal
        (
            new[] { "CreatedBy", "CreatedBy", "ModifiedBy", "ModifiedBy" },
            (await AuditedUsersAsync(read, AuditOperation.Insert, Alice)).ToArray()
        );
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task An_update_sets_and_audits_only_the_modifying_user(bool auditingContext, bool useAsync, AuditSaveMode mode)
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
        Assert.Equal((Alice, Bob), (article.CreatedBy, article.ModifiedBy));
        Assert.Equal(new[] { "ModifiedBy" }, (await AuditedUsersAsync(read, AuditOperation.Update, Bob)).ToArray());
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task An_insert_keeps_a_creator_the_application_set(bool auditingContext)
    {
        await using (var context = CreateContext(auditingContext))
        {
            context.Add(new Article { Title = "imported", CreatedBy = "importer", ModifiedBy = "importer" });
            await context.SaveChangesAsync();
        }

        await using var read = ReadContext();
        var article = await read.Set<Article>().SingleAsync();
        Assert.Equal(("importer", Alice), (article.CreatedBy, article.ModifiedBy));
    }



    [Theory]
    [InlineData(false, "")]
    [InlineData(false, "  ")]
    [InlineData(true, "")]
    [InlineData(true, "  ")]
    public async Task An_insert_replaces_a_blank_creator(bool auditingContext, string blank)
    {
        await using var context = CreateContext(auditingContext);
        var article = context.Add(new Article { Title = "blank", CreatedBy = blank }).Entity;
        await context.SaveChangesAsync();

        Assert.Equal(Alice, article.CreatedBy);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task Updating_a_detached_entity_does_not_overwrite_its_creator(bool auditingContext)
    {
        var id = await SeedArticleAsync();

        await using (var context = CreateContext(auditingContext))
        {
            context.Update(new Article { ArticleId = id, Title = "detached" });
            await context.SaveChangesAsync();
        }

        await using var read = ReadContext();
        var article = await read.Set<Article>().SingleAsync();
        Assert.Equal((Alice, Bob, "detached"), (article.CreatedBy, article.ModifiedBy, article.Title));
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_change_to_the_creator_alone_is_discarded_and_saves_nothing(bool auditingContext)
    {
        await SeedArticleAsync();

        await using (var context = CreateContext(auditingContext))
        {
            var article = await context.Set<Article>().SingleAsync();
            article.CreatedBy = "someone else";
            await context.SaveChangesAsync();

            Assert.Equal((Alice, EntityState.Unchanged), (article.CreatedBy, context.Entry(article).State));
        }

        await using var read = ReadContext();
        Assert.Equal(Alice, (await read.Set<Article>().SingleAsync()).ModifiedBy);
        Assert.Equal(1, await read.Set<AuditHeader>().CountAsync());
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task An_entity_with_no_changed_column_is_not_stamped(bool auditingContext)
    {
        await SeedArticleAsync();

        await using var context = CreateContext(auditingContext);
        var article = await context.Set<Article>().SingleAsync();
        await context.SaveChangesAsync();

        Assert.Equal(Alice, article.ModifiedBy);
    }



    [Theory]
    [InlineData(false, false)]
    [InlineData(false, true)]
    [InlineData(true, false)]
    [InlineData(true, true)]
    public async Task An_entity_that_is_not_audited_is_stamped_through_fluent_marks_without_audit_rows(bool auditingContext, bool useAsync)
    {
        await using (var context = CreateContext(auditingContext))
        {
            var visit = context.Add(new Visit());
            await SaveAsync(context, useAsync);
            Assert.Equal((Alice, Alice), (visit.Property<string?>("Owner").CurrentValue, visit.Property<string?>("Editor").CurrentValue));

            _users.UserId = Bob;
            visit.Entity.Page = "home";
            await SaveAsync(context, useAsync);
            Assert.Equal((Alice, Bob), (visit.Property<string?>("Owner").CurrentValue, visit.Property<string?>("Editor").CurrentValue));
        }

        await using var read = ReadContext();
        var saved = await read.Set<Visit>().SingleAsync();
        Assert.Equal((Alice, Bob, true), (saved.CreatedBy, saved.ModifiedBy, saved.VisitId != Guid.Empty));
        Assert.False(await read.Set<AuditHeader>().AnyAsync());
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

        Assert.Equal(Alice, article.ModifiedBy);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task One_save_asks_for_the_user_once_however_many_entities_it_stamps(bool auditingContext)
    {
        await using var context = CreateContext(auditingContext);
        context.Add(new Visit());
        context.Add(new Visit());
        await context.SaveChangesAsync();

        Assert.Equal(1, _users.Calls);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_save_with_nothing_to_stamp_or_audit_does_not_ask_for_the_user(bool auditingContext)
    {
        await using var context = CreateContext(auditingContext);
        var visit = context.Add(new Visit()).Entity;
        await context.SaveChangesAsync();
        _users.Calls = 0;

        context.Remove(visit);
        await context.SaveChangesAsync();

        Assert.Equal(0, _users.Calls);
    }



    [Theory]
    [InlineData(false, false)]
    [InlineData(false, true)]
    [InlineData(true, false)]
    [InlineData(true, true)]
    public async Task A_save_that_has_to_stamp_fails_without_a_user_and_writes_nothing(bool auditingContext, bool useAsync)
    {
        _users.UserId = " ";

        await using (var context = CreateContext(auditingContext))
        {
            context.Add(new Visit());

            var error = await Assert.ThrowsAsync<InvalidOperationException>(() => SaveAsync(context, useAsync));
            Assert.Contains(typeof(CountingUserProvider).FullName + ".GetCurrentUser() returned an AuditUser with no UserId.", error.Message, StringComparison.Ordinal);
        }

        await using var read = ReadContext();
        Assert.False(await read.Set<Visit>().AnyAsync());
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_failed_insert_can_be_saved_again_by_another_user(bool auditingContext, bool useAsync, AuditSaveMode mode)
    {
        _options.SaveMode = mode;
        var failure = new FailingSave { FailuresLeft = 1 };

        await using (var context = CreateContext(auditingContext, failure))
        {
            var article = context.Add(new Article { Title = "retry" }).Entity;

            await Assert.ThrowsAsync<DbUpdateException>(() => SaveAsync(context, useAsync));
            Assert.Equal((string.Empty, string.Empty), (article.CreatedBy, article.ModifiedBy));

            _users.UserId = Bob;
            await SaveAsync(context, useAsync);
        }

        await using var read = ReadContext();
        var saved = await read.Set<Article>().SingleAsync();
        Assert.Equal((Bob, Bob), (saved.CreatedBy, saved.ModifiedBy));
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_failed_update_puts_the_modifying_user_back(bool auditingContext, bool useAsync, AuditSaveMode mode)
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
            (Alice, false, true),
            (article.ModifiedBy, entry.Property(a => a.ModifiedBy).IsModified, entry.Property(a => a.Title).IsModified)
        );
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task What_a_hook_adds_gets_the_saves_user(bool auditingContext, bool useAsync, AuditSaveMode mode)
    {
        _options.SaveMode = mode;

        await using (var context = CreateContext(auditingContext, hooks: new IAuditRowsWrittenHook[] { new VisitHook() }))
        {
            context.Add(new Article { Title = "hooked" });
            await SaveAsync(context, useAsync);
        }

        await using var read = ReadContext();
        var visit = await read.Set<Visit>().SingleAsync();
        Assert.Equal((Alice, Alice), (visit.CreatedBy, visit.ModifiedBy));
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
            + "Invalid.Both is a String, not a DateTimeOffset or a DateTime. "
            + "AuditTrail cannot set these [CreatedBy] / [ModifiedBy] properties: "
#if NET8_0_OR_GREATER
            + "Inner.By is on a complex type; mark a property of the entity that contains it. "
            + "Invalid.Both is marked as both. "
#else
            + "Invalid.Both is marked as both. "
#endif
            + "Invalid.Computed is configured so that EF Core does not write it. "
            + "Invalid.Frozen is configured so that EF Core does not write it. "
            + "Invalid.InvalidId is part of a key. "
            + "Invalid.Number is a Int32, not a string. "
            + "Invalid.UserKey is a Nullable`1, not a string. "
            + "OwnedPart.By is on an owned type; mark a property of the owning entity.",
            message
        );
    }



    [Fact]
    public void Fluent_marks_reject_other_property_types_and_a_null_builder()
    {
        var builder = new ModelBuilder();
        var number = builder.Entity<Invalid>().Property(i => i.Number);

        Assert.Equal
        (
            ("builder", "builder"),
            (
                Assert.Throws<ArgumentException>(() => number.IsCreatedBy()).ParamName,
                Assert.Throws<ArgumentException>(() => number.IsModifiedBy()).ParamName
            )
        );
        Assert.Throws<ArgumentNullException>(() => ((PropertyBuilder)null!).IsCreatedBy());
        Assert.Throws<ArgumentNullException>(() => ((PropertyBuilder)null!).IsModifiedBy());
    }



    [Theory]
    [InlineData(false, false)]
    [InlineData(false, true)]
    [InlineData(true, false)]
    [InlineData(true, true)]
    public async Task A_save_on_behalf_of_another_user_stamps_the_actor_and_keeps_the_other_user_in_the_header_only(bool auditingContext, bool useAsync)
    {
        _users.OnBehalfOfUserId = Carol;
        await using (var context = CreateContext(auditingContext))
        {
            var article = context.Add(new Article { Title = "a" }).Entity;
            await SaveAsync(context, useAsync);

            _users.UserId = Bob;
            article.Title = "b";
            await SaveAsync(context, useAsync);
        }

        await using var read = ReadContext();
        var saved = await read.Set<Article>().SingleAsync();
        Assert.Equal((Alice, Bob), (saved.CreatedBy, saved.ModifiedBy));
        Assert.Equal(new[] { "CreatedBy", "ModifiedBy" }, (await AuditedUsersAsync(read, AuditOperation.Insert, Alice)).ToArray());
        Assert.Equal(new[] { "ModifiedBy" }, (await AuditedUsersAsync(read, AuditOperation.Update, Bob)).ToArray());
        Assert.All(await read.Set<AuditHeader>().ToListAsync(), h => Assert.Equal(Carol, h.OnBehalfOfUserId));
    }



    [Theory]
    [InlineData(false, false)]
    [InlineData(false, true)]
    [InlineData(true, false)]
    [InlineData(true, true)]
    public async Task A_stamped_property_marked_not_audited_is_stamped_but_left_out_of_the_audit_rows(bool auditingContext, bool useAsync)
    {
        await using (var context = CreateContext(auditingContext))
        {
            var draft = context.Add(new Draft { Text = "a" }).Entity;
            await SaveAsync(context, useAsync);

            _users.UserId = Bob;
            draft.Text = "b";
            await SaveAsync(context, useAsync);
        }

        await using var read = ReadContext();
        var saved = await read.Set<Draft>().SingleAsync();
        Assert.Equal((Alice, Bob, "b", true), (saved.CreatedBy, saved.ModifiedBy, saved.Text, saved.DraftId != Guid.Empty));
        Assert.Equal
        (
            new[] { (AuditOperation.Insert, "Text"), (AuditOperation.Update, "Text") },
            (await read
                .Set<AuditHeader>()
                .SelectMany(h => h.Details, (h, d) => new { h.Operation, d.ColumnName })
                .ToListAsync())
                .Select(r => (r.Operation, r.ColumnName))
                .OrderBy(r => r.Operation)
                .ToArray()
        );
    }



    private static async Task<List<string>> AuditedUsersAsync(DbContext read, AuditOperation operation, string expected)
    {
        var details = await read
            .Set<AuditHeader>()
            .Where(h => h.Operation == operation)
            .SelectMany(h => h.Details)
            .Where(d => d.ColumnName == "CreatedBy" || d.ColumnName == "ModifiedBy")
            .ToListAsync();

        Assert.All(details, d => Assert.Equal(expected, d.ValueText));
        return details.Select(d => d.ColumnName).OrderBy(n => n, StringComparer.Ordinal).ToList();
    }



    /// <summary>Saves one article as <see cref="Alice"/>, then makes <see cref="Bob"/> the current user.</summary>
    private async Task<Guid> SeedArticleAsync()
    {
        await using var context = CreateContext(auditingContext: true);
        var article = context.Add(new Article { Title = "seed" }).Entity;
        await context.SaveChangesAsync();
        _users.UserId = Bob;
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
        => new(_users, _options, bulkWriter: null, timeProvider: null, guidProvider: null, hooks);



    private PlainUsersContext ReadContext()
        => new(new DbContextOptionsBuilder().UseSqlite(_connection).Options, _options);



    private DbContext CreateContext(bool auditingContext, IInterceptor? extra = null, IReadOnlyCollection<IAuditRowsWrittenHook>? hooks = null)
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

        return auditingContext
            ? new AuditedUsersContext(builder.Options, _users, _options, hooks)
            : new PlainUsersContext(builder.Options, _options);
    }



    private static void ConfigureUsers(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Article>();
        modelBuilder.Entity<Draft>();
        modelBuilder.Entity<Visit>(b =>
        {
            b.Property(v => v.CreatedBy).IsCreatedBy();
            b.Property(v => v.ModifiedBy).IsModifiedBy();
            ((PropertyBuilder)b.Property<string?>("Owner")).IsCreatedBy();
            ((PropertyBuilder)b.Property<string?>("Editor")).IsModifiedBy();
        });
    }



    // EF Core reads and writes these properties by reflection, so some have no caller in code.
    // ReSharper disable UnusedMember.Local
    // ReSharper disable UnusedAutoPropertyAccessor.Local
    private sealed class Article
    {
        public Guid ArticleId { get; set; }

        public string Title { get; set; } = string.Empty;

        [CreatedBy]
        public string CreatedBy { get; set; } = string.Empty;

        [ModifiedBy]
        public string ModifiedBy { get; set; } = string.Empty;
    }



    /// <summary>An audited entity whose user stamps are left out of its audit rows.</summary>
    private sealed class Draft
    {
        public Guid DraftId { get; set; }

        public string Text { get; set; } = string.Empty;

        [CreatedBy]
        [NotAudited]
        public string CreatedBy { get; set; } = string.Empty;

        [ModifiedBy]
        [NotAudited]
        public string ModifiedBy { get; set; } = string.Empty;
    }



    [NotAudited]
    private sealed class Visit
    {
        public Guid VisitId { get; set; }

        public string? Page { get; set; }

        public string? CreatedBy { get; set; }

        public string? ModifiedBy { get; set; }
    }



    [ExcludeFromCodeCoverage]
    private sealed class Invalid
    {
        [CreatedBy]
        public string InvalidId { get; set; } = string.Empty;

        [ModifiedBy]
        public int Number { get; set; }

        [CreatedBy]
        public Guid? UserKey { get; set; }

        [CreatedBy]
        [ModifiedBy]
        [ModifiedAt]
        public string Both { get; set; } = string.Empty;

        [CreatedBy]
        public string Computed { get; set; } = string.Empty;

        [ModifiedBy]
        public string Frozen { get; set; } = string.Empty;

        public OwnedPart Part { get; set; } = new();

        public Outer Outer { get; set; } = new();
    }



    [ExcludeFromCodeCoverage]
    private sealed class OwnedPart
    {
        [ModifiedBy]
        public string By { get; set; } = string.Empty;
    }



    [ExcludeFromCodeCoverage]
    private sealed class Outer
    {
        public Inner Inner { get; set; } = new();
    }



    [ExcludeFromCodeCoverage]
    private sealed class Inner
    {
        [CreatedBy]
        public string By { get; set; } = string.Empty;
    }
    // ReSharper restore UnusedAutoPropertyAccessor.Local
    // ReSharper restore UnusedMember.Local



    private sealed class PlainUsersContext : DbContext
    {
        private readonly AuditOptions _auditOptions;



        public PlainUsersContext(DbContextOptions options, AuditOptions auditOptions)
            : base(options)
        {
            _auditOptions = auditOptions;
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            ConfigureUsers(modelBuilder);
            modelBuilder.ApplyAuditing(_auditOptions);
        }
    }



    private sealed class AuditedUsersContext : AuditingDbContext
    {
        public AuditedUsersContext(DbContextOptions options, IAuditUserProvider users, AuditOptions auditOptions, IEnumerable<IAuditRowsWrittenHook>? hooks)
            : base(options, users, auditOptions, bulkWriter: null, timeProvider: null, guidProvider: null, hooks)
        {
        }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            ConfigureUsers(modelBuilder);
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
                b.HasKey(i => i.InvalidId);
                b.Property(i => i.Computed).HasComputedColumnSql("'x'");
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



    /// <summary>A provider whose user the test changes, and which counts how often it is asked.</summary>
    private sealed class CountingUserProvider : IAuditUserProvider
    {
        public string UserId { get; set; } = string.Empty;



        public string? OnBehalfOfUserId { get; set; }



        public int Calls { get; set; }



        public AuditUser GetCurrentUser()
        {
            Calls++;
            return new AuditUser(UserId, OnBehalfOfUserId);
        }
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
