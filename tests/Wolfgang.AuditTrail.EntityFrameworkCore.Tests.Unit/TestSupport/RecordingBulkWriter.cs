using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Entities;

namespace Wolfgang.AuditTrail.Tests.Unit.TestSupport;



/// <summary>
/// An <see cref="IAuditBulkWriter"/> that writes nothing and records how it was called.
/// </summary>
public sealed class RecordingBulkWriter : IAuditBulkWriter
{
    public bool CanHandleResult { get; set; } = true;

    public int CanHandleCallCount { get; private set; }

    public int WriteCallCount { get; private set; }

    public int WriteAsyncCallCount { get; private set; }

    public IReadOnlyList<AuditHeader>? LastHeaders { get; private set; }



    public bool CanHandle(DbContext context)
    {
        CanHandleCallCount++;
        return CanHandleResult;
    }



    public void Write(DbContext context, IReadOnlyList<AuditHeader> headers)
    {
        WriteCallCount++;
        LastHeaders = headers;
    }



    public Task WriteAsync(DbContext context, IReadOnlyList<AuditHeader> headers, CancellationToken cancellationToken)
    {
        WriteAsyncCallCount++;
        LastHeaders = headers;
        return Task.CompletedTask;
    }
}
