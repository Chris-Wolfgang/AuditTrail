using NpgsqlTypes;

namespace Wolfgang.AuditTrail.Npgsql.Tests.Unit.TestSupport;

/// <summary>
/// Records every row/value written instead of talking to a real PostgreSQL server,
/// so <see cref="NpgsqlCopyAuditBulkWriter"/>'s row-building logic (column order,
/// null handling, the <c>Operation</c> char encoding) can be asserted directly.
/// </summary>
internal sealed class FakeNpgsqlBinaryImporter : INpgsqlBinaryImporter
{
    public List<List<object?>> Rows { get; } = new();

    /// <summary>
    /// The <see cref="NpgsqlDbType"/> of every value in <see cref="Rows"/>, at the same
    /// position; <c>null</c> where <c>WriteNull</c> wrote the value.
    /// </summary>
    public List<List<NpgsqlDbType?>> Types { get; } = new();

    /// <summary>When set, the write with this 1-based number throws.</summary>
    public int? FailOnWrite { get; init; }

    private int _writes;

    public bool Completed { get; private set; }

    public bool Disposed { get; private set; }

    private List<object?>? _currentRow;

    private List<NpgsqlDbType?>? _currentTypes;



    public void StartRow()
    {
        _currentRow = new List<object?>();
        Rows.Add(_currentRow);
        _currentTypes = new List<NpgsqlDbType?>();
        Types.Add(_currentTypes);
    }

    public Task StartRowAsync(CancellationToken cancellationToken)
    {
        StartRow();
        return Task.CompletedTask;
    }

    public void Write<T>(T value, NpgsqlDbType npgsqlDbType) => Record(value, npgsqlDbType);

    public Task WriteAsync<T>(T value, NpgsqlDbType npgsqlDbType, CancellationToken cancellationToken)
    {
        Write(value, npgsqlDbType);
        return Task.CompletedTask;
    }

    public void WriteNull() => Record(null, null);

    public Task WriteNullAsync(CancellationToken cancellationToken)
    {
        WriteNull();
        return Task.CompletedTask;
    }

    public void Complete() => Completed = true;

    public Task CompleteAsync(CancellationToken cancellationToken)
    {
        Complete();
        return Task.CompletedTask;
    }

    public void Dispose() => Disposed = true;

    public ValueTask DisposeAsync()
    {
        Disposed = true;
        return ValueTask.CompletedTask;
    }



    private void Record(object? value, NpgsqlDbType? type)
    {
        if (++_writes == FailOnWrite)
        {
            throw new InvalidOperationException("Injected write failure.");
        }

        CurrentRow().Add(value);
        _currentTypes!.Add(type);
    }



    private List<object?> CurrentRow() =>
        _currentRow ?? throw new InvalidOperationException("Write called before StartRow.");
}
