using System;
using System.Collections.Generic;
using System.Data.Common;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage;

namespace Wolfgang.AuditTrail.Tests.Unit.TestSupport;



/// <summary>
/// The model and contexts for the <see cref="AuditSaveMode"/> tests (#688): one entity type
/// whose values are all app-generated, and one per reason a type needs the second pass.
/// </summary>
internal static class SaveModeModel
{
    /// <summary>App-generated key (a Guid generated on add) and no generated value.</summary>
    public class Note
    {
        public Guid NoteId { get; set; }

        public string Text { get; set; } = string.Empty;
    }



    /// <summary>Identity key.</summary>
    public class Tally
    {
        public int TallyId { get; set; }

        public string Label { get; set; } = string.Empty;
    }



    /// <summary>A property with default-value SQL.</summary>
    public class Flavoured
    {
        public Guid FlavouredId { get; set; }

        public string? Flavour { get; set; }
    }



    /// <summary>A computed column.</summary>
    public class Doubled
    {
        public Guid DoubledId { get; set; }

        public int Amount { get; set; }

        public int? Twice { get; set; }
    }



    /// <summary>A rowversion.</summary>
    public class Versioned
    {
        public Guid VersionedId { get; set; }

        public string Label { get; set; } = string.Empty;

        public byte[]? Version { get; set; }
    }



    /// <summary>A foreign key to an identity key.</summary>
    public class TallyLine
    {
        public Guid TallyLineId { get; set; }

        public int TallyId { get; set; }
    }



    /// <summary>What the hooks write; not audited.</summary>
    [NotAudited]
    public class Outbox
    {
        public Guid OutboxId { get; set; }

        public string Payload { get; set; } = string.Empty;
    }



    public static void Configure(ModelBuilder modelBuilder, bool appGeneratedOnly)
    {
        modelBuilder.Entity<Note>();
        modelBuilder.Entity<Outbox>();
        if (appGeneratedOnly)
        {
            return;
        }

        modelBuilder.Entity<Tally>();
        modelBuilder.Entity<Flavoured>().Property(f => f.Flavour).HasDefaultValueSql("'vanilla'");
        modelBuilder.Entity<Doubled>().Property(d => d.Twice).HasComputedColumnSql("Amount * 2");
        modelBuilder.Entity<Versioned>().Property(v => v.Version).IsRowVersion();
        modelBuilder.Entity<TallyLine>().HasOne<Tally>().WithMany().HasForeignKey(l => l.TallyId);
    }



    /// <summary>The <see cref="AuditingDbContext"/> path, every entity type.</summary>
    public class AuditedContext : AuditingDbContext
    {
        public AuditedContext
        (
            DbContextOptions options,
            AuditOptions auditOptions,
            IAuditBulkWriter? bulkWriter,
            IEnumerable<IAuditRowsWrittenHook> hooks
        )
            : base(options, new StaticAuditUserProvider("mode-user"), auditOptions, bulkWriter, hooks)
        {
        }



        protected virtual bool AppGeneratedOnly => false;



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            Configure(modelBuilder, AppGeneratedOnly);
            base.OnModelCreating(modelBuilder);
        }
    }



    /// <summary>The <see cref="AuditingDbContext"/> path, app-generated types only.</summary>
    public sealed class AppGeneratedAuditedContext : AuditedContext
    {
        public AppGeneratedAuditedContext
        (
            DbContextOptions options,
            AuditOptions auditOptions,
            IAuditBulkWriter? bulkWriter,
            IEnumerable<IAuditRowsWrittenHook> hooks
        )
            : base(options, auditOptions, bulkWriter, hooks)
        {
        }



        protected override bool AppGeneratedOnly => true;
    }



    /// <summary>The interceptor path (and the seed / read context), every entity type.</summary>
    public class PlainContext : DbContext
    {
        private readonly AuditOptions _auditOptions;



        public PlainContext(DbContextOptions options, AuditOptions auditOptions)
            : base(options)
        {
            _auditOptions = auditOptions;
        }



        protected virtual bool AppGeneratedOnly => false;



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            Configure(modelBuilder, AppGeneratedOnly);
            modelBuilder.ApplyAuditing(_auditOptions);
        }
    }



    /// <summary>The interceptor path, app-generated types only.</summary>
    public sealed class AppGeneratedPlainContext : PlainContext
    {
        public AppGeneratedPlainContext(DbContextOptions options, AuditOptions auditOptions)
            : base(options, auditOptions)
        {
        }



        protected override bool AppGeneratedOnly => true;
    }



    /// <summary>Counts the saves: two-pass mode saves twice, one-save mode once.</summary>
    public sealed class SaveCounter : SaveChangesInterceptor
    {
        public int Saves { get; private set; }



        public override InterceptionResult<int> SavingChanges(DbContextEventData eventData, InterceptionResult<int> result)
        {
            Saves++;
            return result;
        }



        public override ValueTask<InterceptionResult<int>> SavingChangesAsync
        (
            DbContextEventData eventData,
            InterceptionResult<int> result,
            CancellationToken cancellationToken = default
        )
        {
            Saves++;
            return ValueTask.FromResult(result);
        }
    }



    /// <summary>Throws while the audit header insert runs, as often as asked.</summary>
    public sealed class FailingAuditInsert : DbCommandInterceptor
    {
        public int FailuresLeft { get; set; }

        public Func<Exception> CreateException { get; set; } = static () => new InvalidOperationException("audit insert failed");



        public override InterceptionResult<DbDataReader> ReaderExecuting(DbCommand command, CommandEventData eventData, InterceptionResult<DbDataReader> result)
        {
            Check(command);
            return result;
        }



        public override ValueTask<InterceptionResult<DbDataReader>> ReaderExecutingAsync
        (
            DbCommand command,
            CommandEventData eventData,
            InterceptionResult<DbDataReader> result,
            CancellationToken cancellationToken = default
        )
        {
            Check(command);
            return ValueTask.FromResult(result);
        }



        private void Check(DbCommand command)
        {
            if (FailuresLeft > 0 && command.CommandText.Contains("INSERT INTO \"AuditHeader\"", StringComparison.Ordinal))
            {
                FailuresLeft--;
                throw CreateException();
            }
        }
    }



    /// <summary>Thrown by <see cref="FailingAuditInsert"/> when the strategy should retry.</summary>
    public sealed class TransientTestException : Exception
    {
        public TransientTestException()
            : base("Injected transient failure.")
        {
        }
    }



    /// <summary>
    /// EF Core's own <see cref="ExecutionStrategy"/>, retrying once; a zero maximum delay
    /// caps every wait at zero.
    /// </summary>
    public sealed class RetryOnceStrategy : ExecutionStrategy
    {
        public RetryOnceStrategy(DbContext context)
            : base(context, maxRetryCount: 1, maxRetryDelay: TimeSpan.Zero)
        {
        }



        protected override bool ShouldRetryOn(Exception exception) => exception is TransientTestException;
    }



    public sealed class RetryOnceStrategyFactory : IExecutionStrategyFactory
    {
        private readonly ICurrentDbContext _current;



        public RetryOnceStrategyFactory(ICurrentDbContext current)
        {
            _current = current;
        }



        public IExecutionStrategy Create() => new RetryOnceStrategy(_current.Context);
    }
}
