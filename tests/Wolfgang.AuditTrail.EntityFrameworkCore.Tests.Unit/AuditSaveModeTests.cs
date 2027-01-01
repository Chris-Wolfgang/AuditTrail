using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.Tests.Unit.TestSupport;
using Xunit;
using static Wolfgang.AuditTrail.Tests.Unit.TestSupport.SaveModeModel;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// <see cref="AuditOptions.SaveMode"/> (#688) on both the <see cref="AuditingDbContext"/> and
/// the <see cref="AuditSaveChangesInterceptor"/> path: how many saves an audited save takes,
/// what the audit rows hold, and what a failure leaves behind.
/// </summary>
public sealed class AuditSaveModeTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Filename=:memory:");

    private readonly AuditOptions _options = new()
    {
        ValueSerializer = new StringAuditValueSerializer(),
        EntityKeySerializer = new PipeDelimitedEntityKeySerializer(),
    };

    private readonly SaveCounter _counter = new();

    private readonly FailingAuditInsert _failure = new();



    public AuditSaveModeTests()
    {
        _connection.Open();

        using var seed = new PlainContext(new DbContextOptionsBuilder().UseSqlite(_connection).Options, _options);
        seed.Database.EnsureCreated();
    }



    public void Dispose()
    {
        _connection.Dispose();
    }



    public static TheoryData<bool, bool> Paths => new()
    {
        { false, false },
        { false, true },
        { true, false },
        { true, true },
    };



    [Fact]
    public void TwoPass_is_the_default()
    {
        Assert.Equal(AuditSaveMode.TwoPass, new AuditOptions().SaveMode);
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task TwoPass_saves_twice_even_when_every_value_is_app_generated(bool interceptor, bool useAsync)
    {
        var note = new Note { Text = "two" };
        await using (var context = Create(interceptor, appGeneratedOnly: true))
        {
            context.Add(note);
            await SaveAsync(context, useAsync);
        }

        Assert.Equal(2, _counter.Saves);
        AssertHeader(await ReadHeaderAsync(), note.NoteId.ToString(), "two");
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task Automatic_saves_once_when_every_value_is_app_generated(bool interceptor, bool useAsync)
    {
        _options.SaveMode = AuditSaveMode.Automatic;
        var note = new Note { Text = "first" };

        await using (var context = Create(interceptor, appGeneratedOnly: false))
        {
            context.Add(note);
            await SaveAsync(context, useAsync);
            note.Text = "second";
            await SaveAsync(context, useAsync);
            context.Remove(note);
            await SaveAsync(context, useAsync);
        }

        var headers = await ReadAsync(db => db.Set<AuditHeader>().Include(h => h.Details).ToListAsync());
        Assert.Equal(3, _counter.Saves);
        Assert.Equal
        (
            "I:first|U:second|D:",
            string.Join("|", headers.OrderBy(h => "IUD".IndexOf((char)h.Operation, StringComparison.Ordinal)).Select(h => $"{(char)h.Operation}:{h.Details.SingleOrDefault()?.ValueText}"))
        );
        Assert.All(headers, h => Assert.Equal(note.NoteId.ToString(), h.EntityKey));
    }



    public static TheoryData<bool, string> Triggers => new()
    {
        { false, "identity" },
        { false, "default SQL" },
        { false, "computed" },
        { false, "rowversion" },
        { false, "foreign key to identity" },
        { true, "identity" },
        { true, "default SQL" },
        { true, "computed" },
        { true, "rowversion" },
        { true, "foreign key to identity" },
    };



    [Theory]
    [MemberData(nameof(Triggers))]
    public async Task Automatic_saves_twice_when_the_database_sets_an_audited_value(bool interceptor, string trigger)
    {
        var tally = new Tally { Label = "existing" };
        await using (var seed = new PlainContext(new DbContextOptionsBuilder().UseSqlite(_connection).Options, _options))
        {
            seed.Add(tally);
            await seed.SaveChangesAsync();
        }

        _options.SaveMode = AuditSaveMode.Automatic;
        var entity = CreateTriggerEntity(trigger, tally.TallyId);
        await using (var context = Create(interceptor, appGeneratedOnly: false))
        {
            context.Add(entity);
            await context.SaveChangesAsync();
        }

        // The second pass reads back what the database set, so the audit row holds it.
        // The rowversion row is the exception: SQLite sets no rowversion, so for it only
        // the save count, the key and the application-set Label are checked.
        var (key, column, value) = Expected(entity);
        var header = await ReadHeaderAsync();
        Assert.Equal(2, _counter.Saves);
        Assert.Equal((key, value), (header.EntityKey, header.Details.Single(d => string.Equals(d.ColumnName, column, StringComparison.Ordinal)).ValueText));
        if (entity is Versioned versioned)
        {
            Assert.Null(versioned.Version);
        }
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task Automatic_records_the_key_the_database_generated(bool interceptor)
    {
        _options.SaveMode = AuditSaveMode.Automatic;
        var tally = new Tally { Label = "new" };
        await using (var context = Create(interceptor, appGeneratedOnly: false))
        {
            context.Add(tally);
            await context.SaveChangesAsync();
        }

        AssertHeader(await ReadHeaderAsync(), Invariant(tally.TallyId)!, "new");
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task Automatic_saves_a_mixed_save_twice(bool interceptor)
    {
        _options.SaveMode = AuditSaveMode.Automatic;
        await using (var context = Create(interceptor, appGeneratedOnly: false))
        {
            context.AddRange(new Note { Text = "app" }, new Tally { Label = "store" });
            await context.SaveChangesAsync();
        }

        Assert.Equal(2, _counter.Saves);
        Assert.Equal(2, (await ReadAsync(db => db.Set<AuditHeader>().ToListAsync())).Count);
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task SinglePass_throws_on_the_first_save_listing_every_member_the_database_sets(bool interceptor, bool useAsync)
    {
        _options.SaveMode = AuditSaveMode.SinglePass;
        await using (var context = Create(interceptor, appGeneratedOnly: false))
        {
            context.Add(new Note { Text = "fine on its own" });
            var error = await Assert.ThrowsAsync<InvalidOperationException>(() => SaveAsync(context, useAsync));

            Assert.Contains
            (
                "second pass: Doubled.Twice, Flavoured.Flavour, Tally.TallyId, TallyLine.TallyId, Versioned.Version.",
                error.Message,
                StringComparison.Ordinal
            );
        }

        Assert.Equal((0, 0), await CountsAsync());
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task SinglePass_saves_once_on_a_model_with_only_app_generated_values(bool interceptor, bool useAsync)
    {
        _options.SaveMode = AuditSaveMode.SinglePass;
        var note = new Note { Text = "once" };
        await using (var context = Create(interceptor, appGeneratedOnly: true))
        {
            context.Add(note);
            await SaveAsync(context, useAsync);
            Assert.DoesNotContain(context.ChangeTracker.Entries(), e => e.State != EntityState.Unchanged);
        }

        Assert.Equal(1, _counter.Saves);
        AssertHeader(await ReadHeaderAsync(), note.NoteId.ToString(), "once");
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task SinglePass_never_uses_the_bulk_writer(bool interceptor, bool useAsync)
    {
        _options.SaveMode = AuditSaveMode.SinglePass;
        _options.BulkInsertRowThreshold = 1;
        var writer = new CountingBulkWriter();

        await using (var context = Create(interceptor, appGeneratedOnly: true, writer))
        {
            context.Add(new Note { Text = "batched by EF" });
            await SaveAsync(context, useAsync);
        }

        Assert.Equal((0, 1), (writer.Writes, _counter.Saves));
        Assert.Single(await ReadAsync(db => db.Set<AuditHeader>().ToListAsync()));
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task Automatic_takes_two_saves_when_the_bulk_writer_applies(bool interceptor, bool useAsync)
    {
        _options.SaveMode = AuditSaveMode.Automatic;
        _options.BulkInsertRowThreshold = 1;
        var writer = new CountingBulkWriter();

        await using (var context = Create(interceptor, appGeneratedOnly: true, writer))
        {
            context.Add(new Note { Text = "bulk" });
            await SaveAsync(context, useAsync);
        }

        Assert.Equal((1, 2), (writer.Writes, _counter.Saves));
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_failed_one_save_leaves_no_data_and_no_audit_rows_and_a_retry_writes_one_set(bool interceptor, bool useAsync)
    {
        _options.SaveMode = AuditSaveMode.SinglePass;
        _failure.FailuresLeft = 1;

        await using (var context = Create(interceptor, appGeneratedOnly: true))
        {
            context.Add(new Note { Text = "kept pending" });
            var exception = await Assert.ThrowsAsync<DbUpdateException>(() => SaveAsync(context, useAsync));
            Assert.IsType<InvalidOperationException>(exception.InnerException);

            Assert.Equal((0, 0), await CountsAsync());
            AssertNoAuditRowsTracked(context);

            await SaveAsync(context, useAsync);
        }

        Assert.Equal((1, 1), await CountsAsync());
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_one_save_inside_a_caller_transaction_rolls_back_with_it(bool interceptor, bool useAsync)
    {
        _options.SaveMode = AuditSaveMode.SinglePass;
        await using (var context = Create(interceptor, appGeneratedOnly: true))
        {
            await using var transaction = await context.Database.BeginTransactionAsync();
            context.Add(new Note { Text = "rolled back" });
            await SaveAsync(context, useAsync);
            await transaction.RollbackAsync();
        }

        Assert.Equal((0, 0), await CountsAsync());
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_one_save_under_a_retrying_strategy_retries_and_writes_one_set(bool interceptor, bool useAsync)
    {
        _options.SaveMode = AuditSaveMode.SinglePass;
        _failure.FailuresLeft = 1;
        _failure.CreateException = static () => new TransientTestException();

        await using (var context = Create(interceptor, appGeneratedOnly: true, retrying: true))
        {
            context.Add(new Note { Text = "retried" });
            await SaveAsync(context, useAsync);
        }

        Assert.Equal((0, 1), (_failure.FailuresLeft, _counter.Saves));
        Assert.Equal((1, 1), await CountsAsync());
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_one_save_honours_acceptAllChangesOnSuccess_false(bool interceptor, bool useAsync)
    {
        _options.SaveMode = AuditSaveMode.SinglePass;
        await using (var context = Create(interceptor, appGeneratedOnly: true))
        {
            context.Add(new Note { Text = "accepted later" });
            if (useAsync)
            {
                await context.SaveChangesAsync(acceptAllChangesOnSuccess: false);
            }
            else
            {
                context.SaveChanges(acceptAllChangesOnSuccess: false);
            }

            Assert.Contains(context.ChangeTracker.Entries(), e => e.Entity is AuditHeader && e.State == EntityState.Added);
            context.ChangeTracker.AcceptAllChanges();
            await SaveAsync(context, useAsync);
        }

        Assert.Equal((1, 1), await CountsAsync());
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task An_unknown_save_mode_saves_twice(bool interceptor)
    {
        _options.SaveMode = (AuditSaveMode)99;
        await using (var context = Create(interceptor, appGeneratedOnly: true))
        {
            context.Add(new Note { Text = "unknown" });
            await context.SaveChangesAsync();
        }

        Assert.Equal(2, _counter.Saves);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task A_save_with_nothing_audited_is_a_plain_save_in_one_save_mode(bool interceptor)
    {
        _options.SaveMode = AuditSaveMode.SinglePass;
        await using (var context = Create(interceptor, appGeneratedOnly: true))
        {
            context.Add(new Outbox { Payload = "not audited" });
            await context.SaveChangesAsync();
        }

        Assert.Equal((1, 0), (_counter.Saves, (await CountsAsync()).Headers));
    }



    [Fact]
    public async Task One_save_rows_a_failed_save_left_behind_are_dropped_by_the_next_interceptor_save()
    {
        _options.SaveMode = AuditSaveMode.SinglePass;
        var throwing = new ThrowOnceAfterAudit();
        var options = new DbContextOptionsBuilder()
            .UseSqlite(_connection)
            .AddInterceptors(new AuditSaveChangesInterceptor(new StaticAuditUserProvider("mode-user"), _options), throwing)
            .Options;

        await using (var context = new AppGeneratedPlainContext(options, _options))
        {
            context.Add(new Note { Text = "saved second time" });
            await Assert.ThrowsAsync<InvalidOperationException>(() => context.SaveChangesAsync());
            Assert.Contains(context.ChangeTracker.Entries(), e => e.Entity is AuditHeader);

            await context.SaveChangesAsync();
        }

        Assert.Equal((1, 1), await CountsAsync());
    }



    public static TheoryData<bool, AuditSaveMode, EntityState> HookModes => new()
    {
        { false, AuditSaveMode.TwoPass, EntityState.Unchanged },
        { false, AuditSaveMode.SinglePass, EntityState.Added },
        { true, AuditSaveMode.TwoPass, EntityState.Unchanged },
        { true, AuditSaveMode.SinglePass, EntityState.Added },
    };



    [Theory]
    [MemberData(nameof(HookModes))]
    public async Task A_hook_sees_the_final_rows_in_each_mode(bool interceptor, AuditSaveMode mode, EntityState rowState)
    {
        _options.SaveMode = mode;
        var note = new Note { Text = "seen" };
        string? seen = null;
        var hook = new Hook
        {
            OnCall = data =>
            {
                var header = data.Headers.Single();
                seen = $"{header.EntityKey}:{header.Details.Single().ValueText}:{data.DbContext.Entry(header).State}";
            },
        };

        await using (var context = Create(interceptor, appGeneratedOnly: true, hooks: hook))
        {
            context.Add(note);
            await context.SaveChangesAsync();
        }

        Assert.Equal($"{note.NoteId}:seen:{rowState}", seen);
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task What_a_hook_adds_in_one_save_mode_is_written_by_the_same_save(bool interceptor, bool useAsync)
    {
        _options.SaveMode = AuditSaveMode.SinglePass;
        var hook = new Hook { OnCall = data => data.DbContext.Add(new Outbox { Payload = data.TransactionId.ToString() }) };

        await using (var context = Create(interceptor, appGeneratedOnly: true, hooks: hook))
        {
            context.Add(new Note { Text = "with outbox" });
            await SaveAsync(context, useAsync);
        }

        var header = await ReadHeaderAsync();
        var outbox = Assert.Single(await ReadAsync(db => db.Set<Outbox>().ToListAsync()));
        Assert.Equal((1, header.TransactionId.ToString()), (_counter.Saves, outbox.Payload));
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_hook_that_saves_in_one_save_mode_fails_the_save(bool interceptor, bool useAsync)
    {
        _options.SaveMode = AuditSaveMode.SinglePass;
        var hook = new Hook { OnCall = data => data.DbContext.SaveChanges(), OnCallAsync = async data => await data.DbContext.SaveChangesAsync() };

        await using (var context = Create(interceptor, appGeneratedOnly: true, hooks: hook))
        {
            context.Add(new Note { Text = "not saved" });
            var error = await Assert.ThrowsAsync<InvalidOperationException>(() => SaveAsync(context, useAsync));
            Assert.Contains("Leave the saving to AuditTrail", error.Message, StringComparison.Ordinal);
            AssertNoAuditRowsTracked(context);
        }

        Assert.Equal((0, 0), await CountsAsync());
    }



    public static TheoryData<bool, string, string> RowTampering => new()
    {
        { false, "change", "changed an AuditHeader" },
        { false, "add", "from 2 to 3" },
        { false, "remove", "from 2 to 0" },
        { true, "change", "changed an AuditHeader" },
        { true, "add", "from 2 to 3" },
        { true, "remove", "from 2 to 0" },
    };



    [Theory]
    [MemberData(nameof(RowTampering))]
    public async Task A_hook_that_touches_the_audit_rows_in_one_save_mode_fails_the_save(bool interceptor, string tampering, string expected)
    {
        _options.SaveMode = AuditSaveMode.SinglePass;
        var hook = new Hook
        {
            OnCall = data =>
            {
                var header = data.Headers.Single();
                switch (tampering)
                {
                    case "change":
                        header.UserId = "someone-else";
                        break;
                    case "add":
                        data.DbContext.Add(new AuditHeader { HeaderId = Guid.NewGuid(), UserId = "forged", EntityType = "x", EntityTable = "x", EntityKey = "x" });
                        break;
                    default:
                        data.DbContext.Remove(header);
                        break;
                }
            },
        };

        await using (var context = Create(interceptor, appGeneratedOnly: true, hooks: hook))
        {
            context.Add(new Note { Text = "tampered" });
            var error = await Assert.ThrowsAsync<InvalidOperationException>(() => context.SaveChangesAsync());
            Assert.Contains(expected, error.Message, StringComparison.Ordinal);
        }

        Assert.Equal((0, 0), await CountsAsync());
    }



    [Theory]
    [MemberData(nameof(Paths))]
    public async Task A_hook_that_throws_in_one_save_mode_undoes_its_work_and_leaves_the_users_changes_pending(bool interceptor, bool useAsync)
    {
        await using (var seed = new PlainContext(new DbContextOptionsBuilder().UseSqlite(_connection).Options, _options))
        {
            seed.Add(new Outbox { Payload = "keep me" });
            await seed.SaveChangesAsync();
        }

        _options.SaveMode = AuditSaveMode.SinglePass;
        var calls = 0;
        var hook = new Hook
        {
            OnCall = data =>
            {
                data.DbContext.Add(new Outbox { Payload = "outbox" });
                if (++calls == 1)
                {
                    data.DbContext.Set<Outbox>().Single(o => o.Payload == "keep me").Payload = "changed by the failed hook";
                    throw new InvalidOperationException("hook failed");
                }
            },
        };

        await using (var context = Create(interceptor, appGeneratedOnly: true, hooks: hook))
        {
            var note = new Note { Text = "pending" };
            context.Add(note);
            await Assert.ThrowsAsync<InvalidOperationException>(() => SaveAsync(context, useAsync));

            Assert.Equal
            (
                "Note:Added|Outbox:Unchanged:keep me",
                string.Join("|", context.ChangeTracker.Entries().Select(static e => e.Entity switch
                {
                    Outbox o => $"Outbox:{e.State}:{o.Payload}",
                    _ => $"{e.Entity.GetType().Name}:{e.State}",
                }))
            );

            await SaveAsync(context, useAsync);
        }

        var outboxes = await ReadAsync(db => db.Set<Outbox>().OrderBy(o => o.Payload).ToListAsync());
        Assert.Equal(["keep me", "outbox"], outboxes.Select(o => o.Payload));
        Assert.DoesNotContain(Guid.Empty, outboxes.Select(o => o.OutboxId));
        Assert.Equal((1, 1), await CountsAsync());
    }



    private DbContext Create(bool interceptor, bool appGeneratedOnly, IAuditBulkWriter? bulkWriter = null, bool retrying = false, params IAuditRowsWrittenHook[] hooks)
    {
        var builder = new DbContextOptionsBuilder().UseSqlite(_connection);
        if (retrying)
        {
            builder.ReplaceService<IExecutionStrategyFactory, RetryOnceStrategyFactory>();
        }

        if (interceptor)
        {
            builder.AddInterceptors(new AuditSaveChangesInterceptor(new StaticAuditUserProvider("mode-user"), _options, bulkWriter, hooks), _counter, _failure);
            return appGeneratedOnly
                ? new AppGeneratedPlainContext(builder.Options, _options)
                : new PlainContext(builder.Options, _options);
        }

        builder.AddInterceptors(_counter, _failure);
        return appGeneratedOnly
            ? new AppGeneratedAuditedContext(builder.Options, _options, bulkWriter, hooks)
            : new AuditedContext(builder.Options, _options, bulkWriter, hooks);
    }



    private static (string Key, string Column, string? Value) Expected(object entity) => entity switch
    {
        Tally t => (Invariant(t.TallyId)!, "Label", t.Label),
        Flavoured f => (f.FlavouredId.ToString(), "Flavour", f.Flavour),
        Doubled d => (d.DoubledId.ToString(), "Twice", Invariant(d.Twice)),
        Versioned v => (v.VersionedId.ToString(), "Label", v.Label),
        _ => (((TallyLine)entity).TallyLineId.ToString(), "TallyId", Invariant(((TallyLine)entity).TallyId)),
    };



    private static string? Invariant(int? value) => value?.ToString(System.Globalization.CultureInfo.InvariantCulture);



    private static void AssertNoAuditRowsTracked(DbContext context)
    {
        Assert.Equal(0, context.ChangeTracker.Entries<AuditHeader>().Count() + context.ChangeTracker.Entries<AuditDetail>().Count());
    }



    private static object CreateTriggerEntity(string trigger, int existingTallyId) => trigger switch
    {
        "identity" => new Tally { Label = "identity" },
        "default SQL" => new Flavoured(),
        "computed" => new Doubled { Amount = 2 },
        "rowversion" => new Versioned { Label = "versioned" },
        _ => new TallyLine { TallyId = existingTallyId },
    };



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



    private static void AssertHeader(AuditHeader header, string entityKey, string value)
    {
        Assert.Equal((entityKey, value), (header.EntityKey, header.Details.Single().ValueText));
    }



    private async Task<AuditHeader> ReadHeaderAsync()
    {
        return Assert.Single(await ReadAsync(db => db.Set<AuditHeader>().Include(h => h.Details).ToListAsync()));
    }



    private async Task<(int Notes, int Headers)> CountsAsync()
    {
        return await ReadAsync(async db => (await db.Set<Note>().CountAsync(), await db.Set<AuditHeader>().CountAsync()));
    }



    private async Task<T> ReadAsync<T>(Func<PlainContext, Task<T>> read)
    {
        await using var db = new PlainContext(new DbContextOptionsBuilder().UseSqlite(_connection).Options, _options);
        return await read(db);
    }



    private sealed class Hook : IAuditRowsWrittenHook
    {
        public Action<AuditRowsWrittenEventData> OnCall { get; init; } = static _ => { };

        public Func<AuditRowsWrittenEventData, Task>? OnCallAsync { get; init; }



        public void OnAuditRowsWritten(AuditRowsWrittenEventData eventData) => OnCall(eventData);



        public Task OnAuditRowsWrittenAsync(AuditRowsWrittenEventData eventData, CancellationToken cancellationToken)
        {
            if (OnCallAsync is not null)
            {
                return OnCallAsync(eventData);
            }

            OnCall(eventData);
            return Task.CompletedTask;
        }
    }



    private sealed class CountingBulkWriter : IAuditBulkWriter
    {
        public int Writes { get; private set; }



        public bool CanHandle(DbContext context) => true;



        public void Write(DbContext context, IReadOnlyList<AuditHeader> headers)
        {
            Writes++;
            context.AddRange(headers);
        }



        public Task WriteAsync(DbContext context, IReadOnlyList<AuditHeader> headers, CancellationToken cancellationToken)
        {
            Write(context, headers);
            return Task.CompletedTask;
        }
    }



    /// <summary>
    /// Registered after the audit interceptor and throws once from <c>SavingChanges</c>, so
    /// EF calls no failure hook and the audit interceptor sees the save end without one.
    /// </summary>
    private sealed class ThrowOnceAfterAudit : Microsoft.EntityFrameworkCore.Diagnostics.SaveChangesInterceptor
    {
        private bool _thrown;



        public override ValueTask<Microsoft.EntityFrameworkCore.Diagnostics.InterceptionResult<int>> SavingChangesAsync
        (
            Microsoft.EntityFrameworkCore.Diagnostics.DbContextEventData eventData,
            Microsoft.EntityFrameworkCore.Diagnostics.InterceptionResult<int> result,
            CancellationToken cancellationToken = default
        )
        {
            if (!_thrown)
            {
                _thrown = true;
                throw new InvalidOperationException("later interceptor failed");
            }

            return ValueTask.FromResult(result);
        }
    }
}
