namespace Wolfgang.AuditTrail;

/// <summary>
/// Configures how the audit interceptor captures changes and how the schema installer
/// creates the audit tables.
/// </summary>
/// <remarks>
/// When registered via <c>AddEfCoreAuditing</c>, this is a process-wide singleton
/// shared by every scoped <c>DbContext</c>/interceptor instance. <see cref="ValueSerializer"/>
/// and <see cref="EntityKeySerializer"/> are lazily defaulted (`??=`) by the first
/// <c>AuditingDbContext</c> or <c>AuditSaveChangesInterceptor</c> constructed
/// against this instance; that default-assignment is an unsynchronized check-then-write
/// against the shared singleton. In practice every writer converges on a
/// functionally-equivalent default instance, so this is benign, but it is not
/// formally thread-safe — avoid mutating an already-registered <see cref="AuditOptions"/>
/// after startup from application code.
/// </remarks>
public sealed class AuditOptions
{
    /// <summary>
    /// Database schema for the <c>AuditHeader</c> and <c>AuditDetail</c> tables.
    /// <c>null</c> (the default) uses the provider's default schema: <c>dbo</c> on
    /// SQL Server, <c>public</c> on PostgreSQL, none on SQLite/MySQL.
    /// </summary>
    /// <remarks>
    /// The schema migrator (<c>audittrail migrate</c>) builds the audit tables from these
    /// options alone, not from your <c>DbContext</c>'s model. A
    /// <c>HasDefaultSchema</c> call, a naming convention (snake_case and the like) or a
    /// column override on the audit entities in your <c>OnModelCreating</c> is not applied to
    /// the tables it creates, so the application would look for tables or columns that do not
    /// exist. Set the schema here, and leave the audit tables' names and columns to these
    /// options.
    /// </remarks>
    public string? Schema { get; set; }



    /// <summary>
    /// Name of the header table. Defaults to <c>AuditHeader</c>.
    /// </summary>
    public string HeaderTableName { get; set; } = "AuditHeader";



    /// <summary>
    /// Name of the detail table. Defaults to <c>AuditDetail</c>.
    /// </summary>
    public string DetailTableName { get; set; } = "AuditDetail";



    /// <summary>
    /// When <c>true</c>, <see cref="AuditOperation.Delete"/> operations write detail
    /// rows containing the pre-delete column values. When <c>false</c> (the default),
    /// Delete operations write only a header row.
    /// </summary>
    /// <remarks>
    /// <para>
    /// <strong>Important — stub-attached deletes:</strong> the captured values come
    /// from <c>PropertyEntry.OriginalValue</c>, which is meaningful only when the
    /// entity was actually loaded (or had its originals seeded) before deletion.
    /// The classic "stub delete" pattern —
    /// <code>context.Set&lt;Customer&gt;().Remove(new Customer { Id = 5 })</code>
    /// — attaches an entity whose non-key properties are CLR defaults, so the
    /// detail rows would record those defaults rather than the actual row state.
    /// When this flag is on, consumers should load the row first (or call
    /// <c>entry.Reload()</c>) before removing it. The captured values are
    /// fundamentally a snapshot of what EF Core knew at delete time, not a
    /// database read-back.
    /// </para>
    /// </remarks>
    public bool CaptureDeletedValues { get; set; }



    /// <summary>
    /// The value serializer used by the interceptor to encode column values into
    /// detail rows, and (via the schema installer) to drive the detail table's column
    /// shape. When left <c>null</c> it defaults to <c>StringAuditValueSerializer</c> —
    /// applied by <c>AddEfCoreAuditing</c> and, for non-DI construction, by the
    /// <c>AuditingDbContext</c> / <c>AuditSaveChangesInterceptor</c> constructors.
    /// </summary>
    public IAuditValueSerializer? ValueSerializer { get; set; }



    /// <summary>
    /// The entity-key serializer used to render primary-key values into the
    /// <c>EntityKey</c> column on <c>AuditHeader</c>. When left <c>null</c> it defaults
    /// to <c>PipeDelimitedEntityKeySerializer</c> — applied by <c>AddEfCoreAuditing</c>
    /// and, for non-DI construction, by the <c>AuditingDbContext</c> /
    /// <c>AuditSaveChangesInterceptor</c> constructors.
    /// </summary>
    public IAuditEntityKeySerializer? EntityKeySerializer { get; set; }



    /// <summary>
    /// Minimum number of pending audit headers in a single save before the interceptor
    /// tries a provider-specific bulk-insert fast path instead of the normal EF Core
    /// tracked-entity insert. <c>null</c> (the default) disables bulk insert entirely —
    /// every save uses the standard path regardless of size.
    /// </summary>
    /// <remarks>
    /// Only takes effect when a provider-specific <c>IAuditBulkWriter</c> is registered
    /// (e.g. via a provider integration package) AND that writer's <c>CanHandle</c>
    /// returns <c>true</c> for the current context. Providers with no registered writer,
    /// or a writer that declines, always use the standard EF Core insert path regardless
    /// of this threshold.
    /// </remarks>
    public int? BulkInsertRowThreshold { get; set; }



    /// <summary>
    /// Whether an audited save writes its audit rows in a second save after the data
    /// (<see cref="AuditSaveMode.TwoPass"/>, the default), in the same save as the data
    /// (<see cref="AuditSaveMode.SinglePass"/>), or decides per save
    /// (<see cref="AuditSaveMode.Automatic"/>).
    /// </summary>
    /// <remarks>
    /// <para>
    /// In one-save mode the audit rows are added to the change tracker before the save, so
    /// EF Core writes them in the same <c>SaveChanges</c>, under the same execution strategy,
    /// with no transaction of AuditTrail's own. A save over
    /// <see cref="BulkInsertRowThreshold"/> uses two saves under
    /// <see cref="AuditSaveMode.Automatic"/>, so it keeps the bulk writer; under
    /// <see cref="AuditSaveMode.SinglePass"/> its rows go in EF Core's batch, so very large
    /// saves lose the bulk speed-up.
    /// </para>
    /// <para>
    /// In one-save mode the rows are captured before <c>SavingChanges</c> interceptors run on
    /// <c>AuditingDbContext</c>, as they always are on the interceptor: set columns such as
    /// <c>ModifiedBy</c> before calling <c>SaveChanges</c>, or in an interceptor registered
    /// before the audit interceptor. <see cref="CreatedAtAttribute"/> and
    /// <see cref="ModifiedAtAttribute"/> properties are set before the capture in every mode.
    /// </para>
    /// </remarks>
    public AuditSaveMode SaveMode { get; set; } = AuditSaveMode.TwoPass;
}
