namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// Compile-time constants shared across the schema-migration components.
/// </summary>
public static class AuditSchemaConstants
{
    /// <summary>
    /// Name of the version tracking table. Underscore-prefixed to make its
    /// "internal bookkeeping" intent obvious next to the consumer's own tables,
    /// and distinct from EF Core's <c>__EFMigrationsHistory</c>.
    /// </summary>
    public const string VersionTableName = "__AuditSchemaVersion";

    /// <summary>
    /// Schema version this build of the library installs / upgrades to. Bump
    /// alongside a model change, together with the explicit upgrade step that
    /// takes the previous version to the new one (see <c>AuditSchemaUpgrades</c>).
    /// </summary>
    public const int CurrentSchemaVersion = 3;



    /// <summary>
    /// Maximum length of <c>AuditDetail.ValueType</c>. Schema version 3 raised it from
    /// 256 so the <c>"Enum:" + AssemblyQualifiedName</c> discriminator fits an enum
    /// nested in a generic type.
    /// </summary>
    internal const int ValueTypeMaxLength = 1024;
}
