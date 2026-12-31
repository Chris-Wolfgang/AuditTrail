using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Metadata;
using Wolfgang.AuditTrail.Entities;

namespace Wolfgang.AuditTrail.Internal;



/// <summary>
/// Shared snapshot / materialize logic used by both the <see cref="AuditingDbContext"/>
/// base class and the auto-transaction save-changes interceptor. Capturing the
/// change-tracker state in a single place keeps the two integration models
/// behaviorally identical.
/// </summary>
internal static class AuditCapture
{
    /// <summary>
    /// Walks <see cref="DbContext.ChangeTracker"/> and produces a snapshot of every
    /// entity that should produce an audit header. Skips the audit entities themselves
    /// and anything carrying <see cref="NotAuditedAttribute"/>.
    /// </summary>
    public static List<PendingAuditEntry> CapturePending
    (
        DbContext context,
        AuditOptions options
    )
    {
        var pending = new List<PendingAuditEntry>();

        // Enumerated directly (no intermediate .ToList()) -- this runs on every
        // SaveChanges/SaveChangesAsync call, including ones with no audit-relevant
        // work, so the extra full-array copy of the change tracker's live entry
        // set isn't worth it just for a capacity hint.
        foreach (var entry in context.ChangeTracker.Entries())
        {
            var captured = TryCaptureEntry(entry, options);
            if (captured is not null)
            {
                pending.Add(captured);
            }
        }

        return pending;
    }



    /// <summary>
    /// <c>true</c> when <see cref="CapturePending"/> would return at least one entry, decided
    /// without building the snapshot. <see cref="AuditingDbContext"/> uses it to decide
    /// whether a save needs the audit transaction at all, and captures the snapshot itself
    /// only after the user pass, once every <c>SavingChanges</c> handler has run.
    /// </summary>
    public static bool HasPending(DbContext context)
    {
        // A non-capturing lambda is cached by the compiler, so Any() allocates nothing
        // beyond the enumerator the foreach it replaces already allocated.
        return context.ChangeTracker.Entries().Any(static entry => WouldCapture(entry));
    }



    // Mirrors TryCaptureEntry: audit and [NotAudited] types never produce a header,
    // Inserts and Deletes always do, and an Update only when an audited, non-key
    // property is modified.
    public static bool WouldCapture(EntityEntry entry)
    {
        var plan = AuditEntityPlan.For(entry.Metadata);
        if (!plan.IsAudited)
        {
            return false;
        }

        return entry.State switch
        {
            EntityState.Added or EntityState.Deleted => true,
            EntityState.Modified => HasModifiedAuditedProperty(entry, plan),
            _ => false,
        };
    }



    private static bool HasModifiedAuditedProperty(EntityEntry entry, AuditEntityPlan plan)
    {
        foreach (var property in plan.Properties)
        {
            if (property.EntryOf(entry).IsModified)
            {
                return true;
            }
        }

        return false;
    }



    private static PendingAuditEntry? TryCaptureEntry(EntityEntry entry, AuditOptions options)
    {
        var plan = AuditEntityPlan.For(entry.Metadata);
        if (!plan.IsAudited)
        {
            return null;
        }

        var operation = entry.State switch
        {
            EntityState.Added    => (AuditOperation?)AuditOperation.Insert,
            EntityState.Modified => AuditOperation.Update,
            EntityState.Deleted  => AuditOperation.Delete,
            _                    => null,
        };

        if (operation is null)
        {
            return null;
        }

        var changedValues = CaptureValues(entry, plan, operation.Value, options);

        // Skip Updates whose only modified properties are [NotAudited] —
        // CaptureValues filters them out and returns an empty list. A header
        // with zero detail rows isn't informative ("something on this row
        // changed but we can't tell you what") and pollutes the audit table.
        // Inserts and Deletes still produce a header (record-of-creation /
        // record-of-deletion is meaningful even without column-level changes).
        if (operation.Value == AuditOperation.Update && changedValues.Count == 0)
        {
            return null;
        }

        IReadOnlyList<object?> keyValuesBeforeSave = plan.KeyProperties is null
            ? Array.Empty<object?>()
            : ReadKeyValues(entry, plan.KeyProperties);

        return new PendingAuditEntry
        {
            Entry = entry,
            Operation = operation.Value,
            EntityType = plan.EntityTypeName,
            EntityTable = plan.EntityTable,
            ChangedValues = changedValues,
            KeyValuesBeforeSave = keyValuesBeforeSave,
        };
    }



    /// <summary>
    /// Materializes <see cref="AuditHeader"/> + <see cref="AuditDetail"/> entities from
    /// the pending snapshot, then either bulk-writes them via <paramref name="bulkWriter"/>
    /// (when applicable — see <see cref="TryGetBulkWriter"/>) or attaches them to
    /// <paramref name="context"/> for the caller's subsequent <c>SaveChanges</c>. See
    /// <see cref="AddAuditEntitiesAsync"/> for the async counterpart used by the async
    /// save path. Returns the headers, for the <see cref="IAuditRowsWrittenHook"/>s.
    /// </summary>
    public static List<AuditHeader> AddAuditEntities
    (
        DbContext context,
        List<PendingAuditEntry> pending,
        IAuditUserProvider userProvider,
        AuditOptions options,
        Guid transactionId,
        IAuditBulkWriter? bulkWriter,
        TimeProvider timeProvider,
        Func<Guid> guidProvider
    )
    {
        var headers = BuildHeaders(pending, userProvider, options, transactionId, timeProvider, guidProvider);

        if (TryGetBulkWriter(context, options, bulkWriter, headers.Count, out var writer))
        {
            writer.Write(context, headers);
            return headers;
        }

        foreach (var header in headers)
        {
            context.Add(header);
        }

        return headers;
    }



    /// <summary>
    /// Async counterpart to <see cref="AddAuditEntities"/> — awaits the bulk writer's
    /// <see cref="IAuditBulkWriter.WriteAsync"/> instead of blocking on it, when a bulk
    /// write applies. Otherwise identical.
    /// </summary>
    public static async Task<List<AuditHeader>> AddAuditEntitiesAsync
    (
        DbContext context,
        List<PendingAuditEntry> pending,
        IAuditUserProvider userProvider,
        AuditOptions options,
        Guid transactionId,
        IAuditBulkWriter? bulkWriter,
        TimeProvider timeProvider,
        Func<Guid> guidProvider,
        CancellationToken cancellationToken
    )
    {
        var headers = BuildHeaders(pending, userProvider, options, transactionId, timeProvider, guidProvider);

        if (TryGetBulkWriter(context, options, bulkWriter, headers.Count, out var writer))
        {
            await writer.WriteAsync(context, headers, cancellationToken).ConfigureAwait(false);
            return headers;
        }

        foreach (var header in headers)
        {
            context.Add(header);
        }

        return headers;
    }



    /// <summary>
    /// Reads the current user and rejects one with no <see cref="AuditUser.UserId"/>.
    /// default(AuditUser), or a provider that found no user, would otherwise reach the
    /// required UserId column and fail as a database NOT NULL error that never names the
    /// provider. Throwing here fails the save the same way (the transaction rolls back),
    /// with a message that says what to fix.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// The provider returned a user whose <see cref="AuditUser.UserId"/> is null, empty or
    /// whitespace.
    /// </exception>
    internal static AuditUser GetRequiredUser(IAuditUserProvider userProvider)
    {
        var user = userProvider.GetCurrentUser();

        if (string.IsNullOrWhiteSpace(user.UserId))
        {
            throw new InvalidOperationException
            (
                $"{userProvider.GetType().FullName}.GetCurrentUser() returned an AuditUser with no UserId. " +
                "Every audited save needs a user: return a non-empty UserId (for example a service-account " +
                "name for background work)."
            );
        }

        return user;
    }



    private static List<AuditHeader> BuildHeaders
    (
        List<PendingAuditEntry> pending,
        IAuditUserProvider userProvider,
        AuditOptions options,
        Guid transactionId,
        TimeProvider timeProvider,
        Func<Guid> guidProvider
    )
    {
        var user = GetRequiredUser(userProvider);
        var auditedAt = timeProvider.GetUtcNow().UtcDateTime;

        // AuditingDbContext / AuditSaveChangesInterceptor default these on
        // construction (EnsureDefaultSerializers), so they're only null here if
        // a caller mutated the shared AuditOptions instance back to null after
        // registration -- surface that clearly rather than an unexplained NRE.
        var keySerializer = options.EntityKeySerializer
            ?? throw new InvalidOperationException(
                "AuditOptions.EntityKeySerializer was null when building audit headers. " +
                "It's defaulted to PipeDelimitedEntityKeySerializer at construction time -- " +
                "something set it back to null on the shared AuditOptions instance afterward.");
        var valueSerializer = options.ValueSerializer
            ?? throw new InvalidOperationException(
                "AuditOptions.ValueSerializer was null when building audit headers. " +
                "It's defaulted to StringAuditValueSerializer at construction time -- " +
                "something set it back to null on the shared AuditOptions instance afterward.");
        var headers = new List<AuditHeader>(pending.Count);

        // Position within this save, in the order the change tracker reported the
        // entities. `pending` preserves that order from the ChangeTracker.Entries()
        // walk, so the counter is the 0-based ordinal.
        var ordinal = 0;

        foreach (var entry in pending)
        {
            var keyValues = entry.Operation == AuditOperation.Delete
                ? entry.KeyValuesBeforeSave
                : ResolvePostSaveKey(entry);

            var header = new AuditHeader
            {
                HeaderId = guidProvider(),
                TransactionId = transactionId,
                Ordinal = ordinal++,
                AuditedAtUtc = auditedAt,
                UserId = user.UserId,
                OnBehalfOfUserId = user.OnBehalfOfUserId,
                EntityType = entry.EntityType,
                EntityTable = entry.EntityTable,
                EntityKey = keySerializer.Serialize(keyValues),
                Operation = entry.Operation,
            };

            AddDetails(header, entry, valueSerializer);

            headers.Add(header);
        }

        return headers;
    }



    /// <summary>
    /// Builds the per-column detail rows for one header. Extracted from
    /// <see cref="BuildHeaders"/> to keep that method within the length limit; it is
    /// one logical step of the same loop, not a reusable operation.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// The value serializer cannot record a column's value (#597).
    /// </exception>
    private static void AddDetails
    (
        AuditHeader header,
        PendingAuditEntry entry,
        IAuditValueSerializer valueSerializer
    )
    {
        foreach (var changed in entry.ChangedValues)
        {
            var detail = new AuditDetail
            {
                HeaderId = header.HeaderId,
                ColumnName = changed.ColumnName,
            };

            if (changed.IsRedacted)
            {
                // #706: the row records that the column changed; the value is never encoded.
                detail.ValueType = AuditDetail.RedactedValueType;
                header.Details.Add(detail);
                continue;
            }

            var detailValue = ResolveDetailValue(entry, changed);

            var columnWriter = new ColumnValueWriter(detail);
            try
            {
                detail.ValueType = valueSerializer.Encode(detailValue, changed.ClrType, columnWriter);
            }
            catch (NotSupportedException ex)
            {
                // Fail closed (#597): name the entity and column, so the fix is obvious.
                throw new InvalidOperationException
                (
                    $"AuditTrail cannot record {entry.EntityType}.{changed.ColumnName}: {ex.Message}",
                    ex
                );
            }
            header.Details.Add(detail);
        }
    }



    /// <summary>
    /// <c>true</c> when a save of <paramref name="headerCount"/> headers would use
    /// <paramref name="bulkWriter"/>. <see cref="AuditSaveMode.Automatic"/> keeps such a save
    /// on two passes so it keeps the bulk writer.
    /// </summary>
    public static bool BulkWriterApplies(DbContext context, AuditOptions options, IAuditBulkWriter? bulkWriter, int headerCount)
        => TryGetBulkWriter(context, options, bulkWriter, headerCount, out _);



    // Bulk insert only applies when the caller opted in (BulkInsertRowThreshold set),
    // the batch meets that threshold, a provider-specific writer was actually supplied,
    // and that writer accepts the current context. Any missing piece falls back to the
    // standard EF Core tracked-entity insert -- bulk insert is strictly an opt-in
    // fast path, never a behavior change consumers didn't ask for.
    private static bool TryGetBulkWriter
    (
        DbContext context,
        AuditOptions options,
        IAuditBulkWriter? candidate,
        int headerCount,
        [System.Diagnostics.CodeAnalysis.NotNullWhen(true)] out IAuditBulkWriter? writer
    )
    {
        writer = null;

        if (candidate is null)
        {
            return false;
        }

        if (options.BulkInsertRowThreshold is not { } threshold || headerCount < threshold)
        {
            return false;
        }

        if (!candidate.CanHandle(context))
        {
            return false;
        }

        writer = candidate;
        return true;
    }



    private static IReadOnlyList<PendingAuditValue> CaptureValues
    (
        EntityEntry entry,
        AuditEntityPlan plan,
        AuditOperation operation,
        AuditOptions options
    )
    {
        if (operation == AuditOperation.Delete && !options.CaptureDeletedValues)
        {
            return Array.Empty<PendingAuditValue>();
        }

        var values = new List<PendingAuditValue>(plan.Properties.Count);
        foreach (var property in plan.Properties)
        {
            var captured = CapturePropertyValue(property, property.EntryOf(entry), operation);
            if (captured is not null)
            {
                values.Add(captured);
            }
        }

        return values;
    }



    /// <summary>
    /// Builds the per-operation <see cref="PendingAuditValue"/> for one property.
    /// Inserts/Updates record <c>CurrentValue</c> (re-read post-save), Deletes
    /// record <c>OriginalValue</c> (the only authoritative source after detach),
    /// and Updates with <c>!IsModified</c> are skipped.
    /// </summary>
    private static PendingAuditValue? CapturePropertyValue(AuditedProperty audited, PropertyEntry property, AuditOperation operation)
    {
        return operation switch
        {
            AuditOperation.Insert => Build(audited, property, property.CurrentValue),
            AuditOperation.Update => property.IsModified ? Build(audited, property, property.CurrentValue) : null,
            AuditOperation.Delete => Build(audited, property, property.OriginalValue),
            _ => null,
        };

        static PendingAuditValue Build(AuditedProperty audited, PropertyEntry property, object? value) => new()
        {
            ColumnName   = audited.ColumnName,
            ClrType      = audited.Metadata.ClrType,
            Property     = property,
            Value        = audited.IsRedacted ? null : value,
            IsRedacted   = audited.IsRedacted,
        };
    }



    /// <summary>
    /// For Inserts and Updates, re-reads <c>CurrentValue</c> from the still-tracked
    /// <see cref="EntityEntry"/> after the user's <c>SaveChanges</c> has run.
    /// This is the only way to capture database-generated values (defaults,
    /// computed columns, identity columns, server-side <c>ValueConverter</c>
    /// output) — the pre-save snapshot only has the CLR default.
    /// For Deletes the snapshot is authoritative (the entry has detached).
    /// </summary>
    private static object? ResolveDetailValue(PendingAuditEntry entry, PendingAuditValue changed)
    {
        if (entry.Operation == AuditOperation.Delete)
        {
            return changed.Value;
        }

        return changed.Property.CurrentValue;
    }



    private static IReadOnlyList<object?> ResolvePostSaveKey(PendingAuditEntry entry)
    {
        var keyProperties = AuditEntityPlan.For(entry.Entry.Metadata).KeyProperties;
        return keyProperties is null
            ? entry.KeyValuesBeforeSave
            : ReadKeyValues(entry.Entry, keyProperties);
    }



    private static IReadOnlyList<object?> ReadKeyValues(EntityEntry entry, IReadOnlyList<IProperty> keyProperties)
#if NET8_0_OR_GREATER
        => keyProperties.Select(p => entry.Property(p).CurrentValue).ToList();
#else
        => keyProperties.Select(p => entry.Property(p.Name).CurrentValue).ToList();
#endif
}
