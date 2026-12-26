using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using Wolfgang.AuditTrail.Entities;

namespace Wolfgang.AuditTrail;

/// <summary>
/// What an <see cref="IAuditRowsWrittenHook"/> receives: the context being saved, the save's
/// audit transaction id, and the audit rows just written.
/// </summary>
public sealed class AuditRowsWrittenEventData
{
    /// <summary>
    /// Initializes a new <see cref="AuditRowsWrittenEventData"/>. AuditTrail creates these;
    /// the constructor is public so a hook can be tested on its own.
    /// </summary>
    /// <param name="dbContext">The context being saved.</param>
    /// <param name="transactionId">The <see cref="AuditHeader.TransactionId"/> of every header in this save.</param>
    /// <param name="headers">The headers just written, in <see cref="AuditHeader.Ordinal"/> order, each with its details.</param>
    /// <exception cref="ArgumentNullException"><paramref name="dbContext"/> or <paramref name="headers"/> is <see langword="null"/>.</exception>
    public AuditRowsWrittenEventData
    (
        DbContext dbContext,
        Guid transactionId,
        IReadOnlyList<AuditHeader> headers
    )
    {
        DbContext = dbContext ?? throw new ArgumentNullException(nameof(dbContext));
        TransactionId = transactionId;
        Headers = headers ?? throw new ArgumentNullException(nameof(headers));
    }



    /// <summary>
    /// The context being saved. Add other entities through it; AuditTrail saves them in the
    /// same transaction.
    /// </summary>
    public DbContext DbContext { get; }



    /// <summary>
    /// The save's audit transaction id, the <see cref="AuditHeader.TransactionId"/> of every
    /// row in <see cref="Headers"/>.
    /// </summary>
    public Guid TransactionId { get; }



    /// <summary>
    /// The headers just written, in <see cref="AuditHeader.Ordinal"/> order. Each header's
    /// <see cref="AuditHeader.Details"/> holds its detail rows. Read-only: see
    /// <see cref="IAuditRowsWrittenHook"/>.
    /// </summary>
    public IReadOnlyList<AuditHeader> Headers { get; }
}
