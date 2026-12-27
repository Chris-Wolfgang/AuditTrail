using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;

namespace Wolfgang.AuditTrail.Internal;



/// <summary>
/// Decides per save whether the audit rows go in the same save as the data
/// (<see cref="AuditOptions.SaveMode"/>, #688), from the per-type
/// <see cref="AuditEntityPlan.NeedsTwoPasses"/> worked out once per model.
/// </summary>
internal static class AuditSavePlanner
{
    private const string SinglePassProblemsAnnotation = "Wolfgang.AuditTrail:SinglePassProblems";



    /// <summary>
    /// For <see cref="AuditingDbContext"/>, before the save: decided from the change tracker.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// <see cref="AuditSaveMode.SinglePass"/> on a model with audited members the database sets.
    /// </exception>
    public static bool UseSinglePass(DbContext context, AuditOptions options, IAuditBulkWriter? bulkWriter)
    {
        switch (options.SaveMode)
        {
            case AuditSaveMode.SinglePass:
                EnsureSinglePassModel(context.Model);
                return true;

            case AuditSaveMode.Automatic:
                var headerCount = 0;
                foreach (var entry in context.ChangeTracker.Entries())
                {
                    if (!AuditCapture.WouldCapture(entry))
                    {
                        continue;
                    }

                    if (AuditEntityPlan.For(entry.Metadata).NeedsTwoPasses)
                    {
                        return false;
                    }

                    headerCount++;
                }

                return !AuditCapture.BulkWriterApplies(context, options, bulkWriter, headerCount);

            default:
                return false;
        }
    }



    /// <summary>
    /// For <see cref="AuditSaveChangesInterceptor"/>, which has captured the save already.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// <see cref="AuditSaveMode.SinglePass"/> on a model with audited members the database sets.
    /// </exception>
    public static bool UseSinglePass(DbContext context, AuditOptions options, IAuditBulkWriter? bulkWriter, List<PendingAuditEntry> pending)
    {
        switch (options.SaveMode)
        {
            case AuditSaveMode.SinglePass:
                EnsureSinglePassModel(context.Model);
                return true;

            case AuditSaveMode.Automatic:
                return !pending.Any(static p => AuditEntityPlan.For(p.Entry.Metadata).NeedsTwoPasses)
                    && !AuditCapture.BulkWriterApplies(context, options, bulkWriter, pending.Count);

            default:
                return false;
        }
    }



    /// <summary>
    /// Checks every audited entity type of <paramref name="model"/> once, and remembers the
    /// answer on the model, so a misconfigured type fails on the first save of any type.
    /// </summary>
    /// <exception cref="InvalidOperationException">Some audited member is set by the database.</exception>
    public static void EnsureSinglePassModel(IModel model)
    {
        var problems = model.GetOrAddRuntimeAnnotationValue
        (
            SinglePassProblemsAnnotation,
            static m => FindProblems(m!),
            model
        );

        if (problems.Length > 0)
        {
            throw new InvalidOperationException
            (
                "AuditOptions.SaveMode is SinglePass, but the database sets the saved value of these " +
                $"audited members, so their audit rows need a second pass: {problems}. Make each value " +
                "app-generated (a Guid key generated on add, or a Guid with a value generator, with no " +
                "default SQL; or a value the app sets, with ValueGeneratedNever()), mark the property " +
                "[NotAudited], or use " +
                "AuditSaveMode.Automatic, which takes two passes only for saves that need them."
            );
        }
    }



    private static string FindProblems(IModel model)
    {
        return string.Join
        (
            ", ",
            model.GetEntityTypes()
                .Select(AuditEntityPlan.For)
                .SelectMany(static plan => plan.StoreGeneratedMembers)
                .Distinct(StringComparer.Ordinal)
                .OrderBy(static member => member, StringComparer.Ordinal)
        );
    }
}
