using System.Diagnostics.CodeAnalysis;

namespace Wolfgang.AuditTrail.Internal;



/// <summary>
/// The members EF Core reads from an entity type by reflection. EF requires them on every type
/// it is given as an entity, so our own type parameters and <see cref="System.Type"/> parameters
/// that reach EF must ask for the same set, or a trimmed application could lose them.
/// </summary>
internal static class EntityTypeMembers
{
    public const DynamicallyAccessedMemberTypes Required =
        DynamicallyAccessedMemberTypes.PublicConstructors
        | DynamicallyAccessedMemberTypes.NonPublicConstructors
        | DynamicallyAccessedMemberTypes.PublicFields
        | DynamicallyAccessedMemberTypes.NonPublicFields
        | DynamicallyAccessedMemberTypes.PublicProperties
        | DynamicallyAccessedMemberTypes.NonPublicProperties
        | DynamicallyAccessedMemberTypes.Interfaces;
}
