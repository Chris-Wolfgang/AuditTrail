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
    private static bool WouldCapture(EntityEntry entry)
    {
        var clrType = entry.Metadata.ClrType;
        if (clrType == typeof(AuditHeader) || clrType == typeof(AuditDetail) || IsNotAuditedEntityType(entry.Metadata))
        {
            return false;
        }

        return entry.State switch
        {
            EntityState.Added or EntityState.Deleted => true,
            EntityState.Modified => EntryProperties.All(entry).Any
            (
                static p => p.IsModified && !p.Metadata.IsPrimaryKey() && !IsNotAuditedProperty(p.Metadata)
            ),
            _ => false,
        };
    }



    private static PendingAuditEntry? TryCaptureEntry(EntityEntry entry, AuditOptions options)
    {
        var clrType = entry.Metadata.ClrType;
        if (clrType == typeof(AuditHeader) || clrType == typeof(AuditDetail))
        {
            return null;
        }

        if (IsNotAuditedEntityType(entry.Metadata))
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

        var changedValues = CaptureValues(entry, operation.Value, options);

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

        var keyProperties = entry.Metadata.FindPrimaryKey()?.Properties;
        IReadOnlyList<object?> keyValuesBeforeSave = keyProperties is null
            ? Array.Empty<object?>()
            : ReadKeyValues(entry, keyProperties);

        return new PendingAuditEntry
        {
            Entry = entry,
            Operation = operation.Value,
            EntityType = clrType.FullName ?? clrType.Name,
            EntityTable = entry.Metadata.GetSchemaQualifiedTableName() ?? entry.Metadata.GetTableName() ?? clrType.Name,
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
    private static AuditUser GetRequiredUser(IAuditUserProvider userProvider)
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

            var detailValue = ResolveDetailValue(entry, changed);

            var columnWriter = new ColumnValueWriter(detail);
            detail.ValueType = valueSerializer.Encode(detailValue, changed.ClrType, columnWriter);
            header.Details.Add(detail);
        }
    }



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
        AuditOperation operation,
        AuditOptions options
    )
    {
        if (operation == AuditOperation.Delete && !options.CaptureDeletedValues)
        {
            return Array.Empty<PendingAuditValue>();
        }

        // entry.CurrentValues.Properties is already a materialized IReadOnlyList
        // on EF Core's side, so .Count here is O(1) -- a safe upper-bound
        // capacity hint (actual count is <= this, since PK/[NotAudited]
        // properties get filtered out below) at no extra enumeration cost.
        var values = new List<PendingAuditValue>(entry.CurrentValues.Properties.Count);
        foreach (var property in EntryProperties.All(entry))
        {
            if (IsNotAuditedProperty(property.Metadata))
            {
                continue;
            }

            if (property.Metadata.IsPrimaryKey())
            {
                continue;
            }

            var captured = CapturePropertyValue(property, operation);
            if (captured is not null)
            {
                values.Add(captured);
            }
        }

        return values;
    }



    // IProperty metadata objects are stable for the lifetime of a DbContext
    // type's compiled model (EF Core caches and shares the compiled model
    // across instances of the same context type/options), so the resolved
    // column name is safe to cache keyed on the IProperty reference itself
    // rather than re-deriving it via StoreObjectIdentifier on every changed
    // column of every save. ConcurrentDictionary: DbContext instances of the
    // same type can run this concurrently across threads (e.g. concurrent
    // web requests).
    //
    // No eviction: the caches below are process-wide and grow by one entry per
    // distinct IProperty / CLR type ever seen. Each distinct compiled model
    // (e.g. one AuditMigrationsDbContext model per distinct AuditOptions, or a
    // test fixture that replaces IModelCacheKeyFactory) adds its own IProperty
    // entries, which are never released. That is bounded by the number of
    // models an application builds, so it is acceptable for normal use.
    private static readonly System.Collections.Concurrent.ConcurrentDictionary<IProperty, string> ColumnNameCache = new();

    // [NotAudited] lookups are constant per CLR type / per property, but
    // GetCustomAttribute reflects (and allocates) on every call. Cached for the
    // same reasons as ColumnNameCache above; inherit: false semantics unchanged.
    private static readonly System.Collections.Concurrent.ConcurrentDictionary<Type, bool> NotAuditedTypeCache = new();

    private static readonly System.Collections.Concurrent.ConcurrentDictionary<IProperty, bool> NotAuditedPropertyCache = new();



    private static bool IsNotAuditedType(Type clrType)
        => NotAuditedTypeCache.GetOrAdd
        (
            clrType,
            static type => type.GetCustomAttribute<NotAuditedAttribute>(inherit: false) is not null
        );



    // [NotAudited] on the CLR type, or .NotAudited() in the model (#690).
    private static bool IsNotAuditedEntityType(IEntityType entityType)
        => NotAuditedAnnotation.IsSet(entityType) || IsNotAuditedType(entityType.ClrType);



    private static bool IsNotAuditedProperty(IProperty metadata)
        => NotAuditedPropertyCache.GetOrAdd
        (
            metadata,
#if NET8_0_OR_GREATER
            static property => NotAuditedAnnotation.IsSet(property) || HasNotAuditedAttribute(property) || IsInNotAuditedComplexType(property)
#else
            static property => NotAuditedAnnotation.IsSet(property) || HasNotAuditedAttribute(property)
#endif
        );



    private static bool HasNotAuditedAttribute(IPropertyBase metadata)
        => metadata.PropertyInfo?.GetCustomAttribute<NotAuditedAttribute>(inherit: false) is not null;



#if NET8_0_OR_GREATER
    // [NotAudited] on a complex type's class, or on the property that holds it, excludes
    // every member, at any nesting depth.
    private static bool IsInNotAuditedComplexType(IProperty metadata)
    {
        for (var type = metadata.DeclaringType as IComplexType; type is not null; type = type.ComplexProperty.DeclaringType as IComplexType)
        {
            if (IsNotAuditedType(type.ClrType) || HasNotAuditedAttribute(type.ComplexProperty))
            {
                return true;
            }
        }

        return false;
    }
#endif




    /// <summary>
    /// Returns the database column name EF Core mapped the property to, honouring
    /// <c>[Column]</c> / <c>HasColumnName(...)</c> overrides. Falls back to the
    /// CLR property name for providers / shapes where no column mapping exists
    /// (e.g. owned-entity edge cases), matching pre-fix behaviour.
    /// </summary>
    private static string GetMappedColumnName(PropertyEntry property)
        => ColumnNameCache.GetOrAdd(property.Metadata, static metadata => ResolveMappedColumnName(metadata));

    private static string ResolveMappedColumnName(IProperty metadata)
    {
        // Use the StoreObjectIdentifier overload (available net6+ and not
        // obsolete) — the parameterless GetColumnName() was marked obsolete
        // on EF Core 7+ because it didn't disambiguate inheritance / table-
        // sharing scenarios. The StoreObjectIdentifier created here resolves
        // to the property's primary table mapping. EF Core 8+ moved the
        // declaring-type accessor from DeclaringEntityType (obsolete) to
        // DeclaringType (returns ITypeBase) which the conditional below picks
        // depending on TFM. A complex type's members are columns of the entity
        // that contains it.
#if NET8_0_OR_GREATER
        var entityType = metadata.DeclaringType.ContainingEntityType;
#else
        var entityType = metadata.DeclaringEntityType;
#endif
        if (entityType is not null)
        {
            var storeObject = StoreObjectIdentifier.Create(entityType, StoreObjectType.Table);
            if (storeObject is not null)
            {
                var name = metadata.GetColumnName(storeObject.Value);
                if (!string.IsNullOrEmpty(name))
                {
                    return name;
                }
            }
        }
        return metadata.Name;
    }



    /// <summary>
    /// Builds the per-operation <see cref="PendingAuditValue"/> for one property.
    /// Inserts/Updates record <c>CurrentValue</c> (re-read post-save), Deletes
    /// record <c>OriginalValue</c> (the only authoritative source after detach),
    /// and Updates with <c>!IsModified</c> are skipped.
    /// </summary>
    private static PendingAuditValue? CapturePropertyValue(PropertyEntry property, AuditOperation operation)
    {
        return operation switch
        {
            AuditOperation.Insert => Build(property, property.CurrentValue),
            AuditOperation.Update => property.IsModified ? Build(property, property.CurrentValue) : null,
            AuditOperation.Delete => Build(property, property.OriginalValue),
            _ => null,
        };

        static PendingAuditValue Build(PropertyEntry property, object? value) => new()
        {
            ColumnName   = GetMappedColumnName(property),
            ClrType      = property.Metadata.ClrType,
            Property     = property,
            Value        = value,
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
        var keyProperties = entry.Entry.Metadata.FindPrimaryKey()?.Properties;
        return keyProperties is null
            ? entry.KeyValuesBeforeSave
            : ReadKeyValues(entry.Entry, keyProperties);
    }



    private static IReadOnlyList<object?> ReadKeyValues(EntityEntry entry, IReadOnlyList<IProperty> keyProperties)
        => keyProperties.Select(p => entry.Property(p.Name).CurrentValue).ToList();
}
