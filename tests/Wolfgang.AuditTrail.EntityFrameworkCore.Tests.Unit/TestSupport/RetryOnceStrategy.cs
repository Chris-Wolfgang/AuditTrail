using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage;

namespace Wolfgang.AuditTrail.Tests.Unit.TestSupport;



/// <summary>
/// EF Core's own <see cref="ExecutionStrategy"/>, retrying once on
/// <see cref="TransientTestException"/> with no delay.
/// </summary>
public sealed class RetryOnceStrategy : ExecutionStrategy
{
    public RetryOnceStrategy(DbContext context)
        : base(context, maxRetryCount: 1, maxRetryDelay: TimeSpan.Zero)
    {
    }



    protected override bool ShouldRetryOn(Exception exception) => exception is TransientTestException;



    protected override TimeSpan? GetNextDelay(Exception lastException)
    {
        return base.GetNextDelay(lastException) is null ? null : TimeSpan.Zero;
    }
}



/// <summary>Registers <see cref="RetryOnceStrategy"/> as the context's execution strategy.</summary>
public sealed class RetryOnceStrategyFactory : IExecutionStrategyFactory
{
    private readonly ICurrentDbContext _current;



    public RetryOnceStrategyFactory(ICurrentDbContext current)
    {
        _current = current;
    }



    public IExecutionStrategy Create() => new RetryOnceStrategy(_current.Context);
}
