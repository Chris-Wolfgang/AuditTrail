using System;

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// Constants and values shared across the schema-migration components.
/// </summary>
public static class AuditSchemaConstants
{
    /// <summary>
    /// Name of the version tracking table. Underscore-prefixed to make its
    /// "internal bookkeeping" intent obvious next to the consumer's own tables,
    /// and distinct from EF Core's <c>__EFMigrationsHistory</c>.
    /// </summary>
    public const string VersionTableName = "__AuditSchemaVersion";

    // The one place the version is set. Bump it alongside a model change, together
    // with the explicit upgrade step that takes the previous version to the new one
    // (see AuditSchemaUpgrades).
    private const int SchemaVersion = 5;



    /// <summary>
    /// Schema version this build of the library installs / upgrades to.
    /// </summary>
    /// <remarks>
    /// A property, not a constant: it is read from the library at run time, so code compiled
    /// against an older release still sees the version of the library it runs with.
    /// </remarks>
    public static int LatestSchemaVersion => SchemaVersion;



    /// <summary>
    /// Schema version this build of the library installs / upgrades to.
    /// </summary>
    /// <remarks>
    /// A constant is copied into the calling assembly when it compiles, so after a library
    /// upgrade that assembly still holds the old version until it is rebuilt. Use
    /// <see cref="LatestSchemaVersion"/>, which is read at run time.
    /// </remarks>
    // S1133: deprecated on purpose; removing a public constant is a breaking change, so it
    // stays until a later minor release.
#pragma warning disable S1133
    [Obsolete("Use AuditSchemaConstants.LatestSchemaVersion: a constant is copied into the calling assembly at compile time and goes stale when the library is upgraded.")]
#pragma warning restore S1133
    public const int CurrentSchemaVersion = SchemaVersion;



    /// <summary>
    /// Maximum length of <c>AuditDetail.ValueType</c>. Schema version 3 raised it from
    /// 256 so the <c>"Enum:" + AssemblyQualifiedName</c> discriminator fits an enum
    /// nested in a generic type.
    /// </summary>
    internal const int ValueTypeMaxLength = 1024;
}
