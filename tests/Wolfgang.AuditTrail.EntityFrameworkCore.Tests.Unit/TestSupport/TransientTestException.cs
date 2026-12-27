using System;

namespace Wolfgang.AuditTrail.Tests.Unit.TestSupport;



/// <summary>Thrown by <see cref="SaveModeModel.FailingAuditInsert"/> when the strategy should retry.</summary>
public sealed class TransientTestException : Exception
{
    public TransientTestException()
        : base("Injected transient failure.")
    {
    }
}
