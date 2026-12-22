namespace Wolfgang.AuditTrail;

/// <summary>
/// How an audited save writes its audit rows: in a second save after the data, or in the
/// same save as the data. Set through <see cref="AuditOptions.SaveMode"/>.
/// </summary>
/// <remarks>
/// <para>
/// Writing the rows in a second save lets AuditTrail read back the values the database set
/// (identity and sequence keys, default and computed columns, rowversions), and it needs a
/// transaction AuditTrail owns so both saves commit together. When the database sets no
/// audited value, one save records the same history with one round trip less and no owned
/// transaction: a single <c>SaveChanges</c> is atomic on its own.
/// </para>
/// <para>
/// An entity type needs the second save when its key or an audited property is generated
/// and is not an app-generated <see cref="System.Guid"/>: identity and sequence values,
/// default-value or computed SQL, rowversions and any other generated type. EF Core generates
/// a <see cref="System.Guid"/> in the app when it is a key generated on add, or has a value
/// generator, and has no default SQL; such a value allows one save. A non-key
/// <see cref="System.Guid"/> generated on add with no generator is left to the database. A
/// foreign key counts as the key it points at. <see cref="NotAuditedAttribute"/> properties
/// do not count.
/// </para>
/// </remarks>
public enum AuditSaveMode
{
    /// <summary>
    /// Every audited save takes two saves in a transaction AuditTrail owns (or the caller's
    /// transaction). The default, and the behaviour of earlier versions.
    /// </summary>
    TwoPass = 0,

    /// <summary>
    /// One save when no entity type in the save needs the database's values and the bulk
    /// writer does not apply to it; otherwise two saves, as <see cref="TwoPass"/>.
    /// </summary>
    Automatic = 1,

    /// <summary>
    /// Every audited save takes one save, and the bulk writer is never used. The first save
    /// on a model in which any audited entity type needs the database's values throws an
    /// <see cref="System.InvalidOperationException"/> that lists every such type and property.
    /// </summary>
    SinglePass = 2,
}
