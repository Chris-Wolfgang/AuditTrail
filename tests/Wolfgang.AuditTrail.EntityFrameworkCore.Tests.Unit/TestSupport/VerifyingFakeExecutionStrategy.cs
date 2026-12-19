using System;
using System.Data.Common;
using System.Diagnostics.CodeAnalysis;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;

namespace Wolfgang.AuditTrail.Tests.Unit.TestSupport;



/// <summary>
/// Test-double <see cref="IExecutionStrategy"/> that actually runs the
/// operation AND calls <c>verifySucceeded</c> afterwards, simulating the
/// commit-lost retry probe that retrying strategies (e.g.
/// <c>SqlServerRetryingExecutionStrategy</c>) perform when a transient
/// failure during <c>COMMIT</c> leaves the outcome ambiguous.
/// </summary>
/// <remarks>
/// EF Core's stock <see cref="ExecutionStrategy"/> base class never calls
/// <c>verifySucceeded</c> on a successful first attempt — the probe only
/// fires when a transient error during commit triggers a retry. To exercise
/// <c>AuditingDbContext.VerifyAuditCommitted{,Async}</c> we need a strategy
/// that calls the probe unconditionally so the delegate body runs in tests.
/// The probe's <see cref="ExecutionResult{TResult}.IsSuccessful"/> is recorded
/// per context (<see cref="GetLastProbeResult"/>) so tests can assert it. With
/// <c>simulateLostCommit</c> the rows the operation wrote to the audit tables
/// are deleted (raw SQL, SQLite rowids) before the probe runs, which simulates
/// a commit that never reached the database. EF Core's ExecuteInTransaction
/// only calls the caller's probe after its own commit attempt, so the probe
/// cannot simply run first.
/// </remarks>
internal sealed class VerifyingFakeExecutionStrategy : IExecutionStrategy
{
    private static readonly ConditionalWeakTable<DbContext, StrongBox<bool?>> _lastProbe = new();

    private readonly DbContext _context;
    private readonly bool _simulateLostCommit;



    public VerifyingFakeExecutionStrategy(DbContext context, bool simulateLostCommit = false)
    {
        _context = context;
        _simulateLostCommit = simulateLostCommit;
    }



    /// <summary>
    /// The <see cref="ExecutionResult{TResult}.IsSuccessful"/> value of the last
    /// probe run for <paramref name="context"/>, or <c>null</c> when none ran.
    /// </summary>
    public static bool? GetLastProbeResult(DbContext context)
        => _lastProbe.TryGetValue(context, out var box) ? box.Value : null;



    private void Record(bool isSuccessful)
        => _lastProbe.GetValue(_context, static _ => new StrongBox<bool?>()).Value = isSuccessful;



    public bool RetriesOnFailure => false;



    public TResult Execute<TState, TResult>
    (
        TState state,
        Func<DbContext, TState, TResult> operation,
        Func<DbContext, TState, ExecutionResult<TResult>>? verifySucceeded
    )
    {
        var marks = _simulateLostCommit ? ReadMaxRowIds() : default;

        var result = operation(_context, state);

        if (_simulateLostCommit)
        {
            DeleteRowsAbove(marks);
        }

        // Always probe via verifySucceeded so the delegate body runs in tests.
        // The real strategies only do this after a transient commit failure.
        if (verifySucceeded is not null)
        {
            Record(verifySucceeded(_context, state).IsSuccessful);
        }

        return result;
    }



    public async Task<TResult> ExecuteAsync<TState, TResult>
    (
        TState state,
        Func<DbContext, TState, CancellationToken, Task<TResult>> operation,
        Func<DbContext, TState, CancellationToken, Task<ExecutionResult<TResult>>>? verifySucceeded,
        CancellationToken cancellationToken
    )
    {
        var marks = _simulateLostCommit ? ReadMaxRowIds() : default;

        var result = await operation(_context, state, cancellationToken).ConfigureAwait(false);

        if (_simulateLostCommit)
        {
            DeleteRowsAbove(marks);
        }

        if (verifySucceeded is not null)
        {
            Record((await verifySucceeded(_context, state, cancellationToken).ConfigureAwait(false)).IsSuccessful);
        }

        return result;
    }



    private (string Header, string Detail, long HeaderMark, long DetailMark) ReadMaxRowIds()
    {
        var header = _context.Model.FindEntityType(typeof(AuditHeader))!.GetTableName()!;
        var detail = _context.Model.FindEntityType(typeof(AuditDetail))!.GetTableName()!;
        return (header, detail, ReadMaxRowId(header), ReadMaxRowId(detail));
    }



    private long ReadMaxRowId(string table)
    {
        using var command = CreateCommand($"SELECT COALESCE(MAX(rowid), 0) FROM \"{table}\"");
        return Convert.ToInt64(command.ExecuteScalar(), System.Globalization.CultureInfo.InvariantCulture);
    }



    private void DeleteRowsAbove((string Header, string Detail, long HeaderMark, long DetailMark) marks)
    {
        using var command = CreateCommand
        (
            $"DELETE FROM \"{marks.Detail}\" WHERE rowid > {marks.DetailMark}; " +
            $"DELETE FROM \"{marks.Header}\" WHERE rowid > {marks.HeaderMark};"
        );
        command.ExecuteNonQuery();
    }



    // Raw ADO.NET on the context's (already open) connection, so the SQL does
    // not route back through this strategy.
    private DbCommand CreateCommand(string sql)
    {
        var command = _context.Database.GetDbConnection().CreateCommand();
        command.CommandText = sql;
        return command;
    }
}



/// <summary>
/// <see cref="IExecutionStrategyFactory"/> that yields
/// <see cref="VerifyingFakeExecutionStrategy"/> instances bound to the
/// current <see cref="DbContext"/>.
/// </summary>
internal sealed class VerifyingFakeExecutionStrategyFactory : IExecutionStrategyFactory
{
    private readonly ICurrentDbContext _current;



    public VerifyingFakeExecutionStrategyFactory(ICurrentDbContext current)
    {
        _current = current;
    }



    public IExecutionStrategy Create() => new VerifyingFakeExecutionStrategy(_current.Context);
}



/// <summary>
/// <see cref="IExecutionStrategyFactory"/> that yields
/// <see cref="VerifyingFakeExecutionStrategy"/> instances that simulate a lost
/// commit: the save's audit rows are gone when the probe runs, so it must
/// report that nothing was committed. SQLite only.
/// </summary>
internal sealed class LostCommitVerifyingFakeExecutionStrategyFactory : IExecutionStrategyFactory
{
    private readonly ICurrentDbContext _current;



    public LostCommitVerifyingFakeExecutionStrategyFactory(ICurrentDbContext current)
    {
        _current = current;
    }



    public IExecutionStrategy Create() => new VerifyingFakeExecutionStrategy(_current.Context, simulateLostCommit: true);
}
