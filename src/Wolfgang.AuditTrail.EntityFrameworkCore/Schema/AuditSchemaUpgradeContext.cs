#if NET8_0_OR_GREATER
using System;
using System.Diagnostics.CodeAnalysis;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Storage;
using Wolfgang.AuditTrail.Entities;

namespace Wolfgang.AuditTrail.Schema;



/// <summary>
/// The names an upgrade step needs in order to target the right tables.
/// Resolved from the live EF model rather than from constants, so a consumer
/// who renamed the audit tables through <see cref="AuditOptions"/> gets their
/// own tables altered instead of the defaults.
/// </summary>
internal sealed class AuditSchemaUpgradeContext
{
    /// <summary>The design-time model the upgrade is being generated against.</summary>
    public IModel Model { get; }



    /// <summary>Table name backing <see cref="AuditHeader"/>.</summary>
    public string HeaderTable { get; }



    /// <summary>Table name backing <see cref="AuditDetail"/>.</summary>
    public string DetailTable { get; }



    /// <summary>Schema the audit tables live in, or <c>null</c> for the provider default.</summary>
    public string? Schema { get; }



    /// <summary>
    /// The EF Core provider the step targets (<c>DatabaseFacade.ProviderName</c>), for the steps
    /// that need provider-specific SQL; <see langword="null"/> when unknown.
    /// </summary>
    public string? ProviderName { get; }



    /// <summary>The provider's identifier quoting; <see langword="null"/> when unknown.</summary>
    public ISqlGenerationHelper? Sql { get; }



    private AuditSchemaUpgradeContext
    (
        IModel model,
        string headerTable,
        string detailTable,
        string? schema,
        string? providerName,
        ISqlGenerationHelper? sql
    )
    {
        Model        = model;
        HeaderTable  = headerTable;
        DetailTable  = detailTable;
        Schema       = schema;
        ProviderName = providerName;
        Sql          = sql;
    }



    /// <summary>
    /// Reads the audit table and schema names out of <paramref name="model"/>.
    /// </summary>
    /// <param name="model">The design-time model of the migrations context.</param>
    /// <param name="providerName">The provider the steps target, for steps with provider-specific SQL.</param>
    /// <param name="sql">The provider's identifier quoting, for the same steps.</param>
    /// <exception cref="ArgumentNullException">If <paramref name="model"/> is <c>null</c>.</exception>
    /// <exception cref="InvalidOperationException">
    /// If the model does not map the audit entities to tables, which would mean
    /// the migrations context was built without <c>ApplyAuditing</c>.
    /// </exception>
    public static AuditSchemaUpgradeContext FromModel(IModel model, string? providerName = null, ISqlGenerationHelper? sql = null)
    {
        ArgumentNullException.ThrowIfNull(model);

        var header = FindTable(model, typeof(AuditHeader));
        var detail = FindTable(model, typeof(AuditDetail));

        return new AuditSchemaUpgradeContext
        (
            model,
            header.Table,
            detail.Table,
            header.Schema,
            providerName,
            sql
        );
    }



    private const DynamicallyAccessedMemberTypes EntityTypeMembers =
        DynamicallyAccessedMemberTypes.PublicConstructors
        | DynamicallyAccessedMemberTypes.NonPublicConstructors
        | DynamicallyAccessedMemberTypes.PublicFields
        | DynamicallyAccessedMemberTypes.NonPublicFields
        | DynamicallyAccessedMemberTypes.PublicProperties
        | DynamicallyAccessedMemberTypes.NonPublicProperties
        | DynamicallyAccessedMemberTypes.Interfaces;



    // IModel.FindEntityType(Type) carries EF's entity-type DynamicallyAccessedMembers
    // requirement; both callers pass a typeof literal, which satisfies it (IL2067).
    private static (string Table, string? Schema) FindTable
    (
        IModel model,
        [DynamicallyAccessedMembers(EntityTypeMembers)] Type clrType
    )
    {
        var entityType = model.FindEntityType(clrType)
            ?? throw new InvalidOperationException
            (
                $"The audit migrations model does not contain an entity type for {clrType.Name}. " +
                "The model must be built through ApplyAuditing.");

        var table = entityType.GetTableName()
            ?? throw new InvalidOperationException
            (
                $"The audit migrations model maps {clrType.Name} to no table.");

        return (table, entityType.GetSchema());
    }
}
#endif
