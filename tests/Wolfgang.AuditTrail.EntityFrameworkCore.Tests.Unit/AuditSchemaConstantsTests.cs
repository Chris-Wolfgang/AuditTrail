using System;
using System.Reflection;
using Wolfgang.AuditTrail.Schema;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// #607: the schema version is read at run time through
/// <see cref="AuditSchemaConstants.LatestSchemaVersion"/>; the old constant stays, obsolete,
/// with the same value until it is removed.
/// </summary>
public class AuditSchemaConstantsTests
{
    [Fact]
    public void The_obsolete_constant_and_the_run_time_version_agree()
    {
        var constant = typeof(AuditSchemaConstants).GetField("CurrentSchemaVersion", BindingFlags.Public | BindingFlags.Static)!;

        Assert.Equal(AuditSchemaConstants.LatestSchemaVersion, constant.GetRawConstantValue());
        Assert.Contains
        (
            nameof(AuditSchemaConstants.LatestSchemaVersion),
            constant.GetCustomAttribute<ObsoleteAttribute>()!.Message,
            StringComparison.Ordinal
        );
    }



    [Fact]
    public void The_version_is_a_property_so_callers_never_compile_it_in()
    {
        var property = typeof(AuditSchemaConstants).GetProperty(nameof(AuditSchemaConstants.LatestSchemaVersion))!;

        Assert.Equal((typeof(int), true), (property.PropertyType, property.GetMethod!.IsStatic));
    }
}
