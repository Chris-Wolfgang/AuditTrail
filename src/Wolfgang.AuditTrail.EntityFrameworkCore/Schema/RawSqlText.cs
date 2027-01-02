using System;

namespace Wolfgang.AuditTrail.Schema;

/// <summary>
/// Prepares generated SQL for <c>ExecuteSqlRaw</c>, which runs its text through
/// <see cref="string.Format(string, object[])"/> even when no parameters are passed.
/// </summary>
internal static class RawSqlText
{
    /// <summary>
    /// Doubles every brace so a table or schema name that contains one reaches the
    /// database unchanged instead of being read as a format placeholder.
    /// </summary>
    public static string EscapeBraces(string sql)
    {
        ArgumentNullException.ThrowIfNull(sql);

        return sql
            .Replace("{", "{{", StringComparison.Ordinal)
            .Replace("}", "}}", StringComparison.Ordinal);
    }
}
