using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.AuditTrail.Tests.Integration.TestSupport;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Integration;

/// <summary>
/// Pure-logic Db2 facts (drop retries, native-library resolution). They take no
/// <see cref="Db2Fixture"/>, so they run, and fail, independently of whether the
/// Db2 container starts.
/// </summary>
public class Db2TableOnlyDatabaseCreatorLogicTests
{
    [Fact]
    public async Task DropWithRetriesAsync_when_a_table_fails_first_drops_it_on_a_later_pass()
    {
        var attempts = new List<string>();
        var tables = new List<(string Schema, string Table)> { ("S", "Parent"), ("S", "Child") };

        await Db2TableOnlyDatabaseCreator.DropWithRetriesAsync
        (
            tables,
            (_, table, _) =>
            {
                attempts.Add(table);
                // Parent cannot go until Child has been dropped.
                return Task.FromResult(!string.Equals(table, "Parent", StringComparison.Ordinal) || attempts.Contains("Child"));
            },
            CancellationToken.None
        );

        Assert.Equal(new[] { "Parent", "Child", "Parent" }, attempts);
    }



    [Fact]
    public async Task DropWithRetriesAsync_when_a_table_never_drops_throws_naming_it()
    {
        var tables = new List<(string Schema, string Table)> { ("S", "Stuck") };

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            () => Db2TableOnlyDatabaseCreator.DropWithRetriesAsync(tables, static (_, _, _) => Task.FromResult(false), CancellationToken.None)
        );

        Assert.Contains("\"S\".\"Stuck\"", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void ResolveNativeLibrary_when_library_is_not_in_clidriver_returns_zero()
    {
        var handle = Db2Fixture.ResolveNativeLibrary("no-such-native-library", typeof(Db2TableOnlyDatabaseCreatorLogicTests).Assembly, searchPath: null);

        Assert.Equal(IntPtr.Zero, handle);
    }
}
