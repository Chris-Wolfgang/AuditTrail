using System;
using System.Collections.Generic;
using System.Globalization;
using System.Text;

namespace Wolfgang.AuditTrail.Serializers;

/// <summary>
/// Default <see cref="IAuditEntityKeySerializer"/>. Joins key parts with the pipe
/// character (<c>'|'</c>).
/// </summary>
/// <remarks>
/// <para>
/// Each key value is rendered via <see cref="object.ToString"/> with
/// <see cref="CultureInfo.InvariantCulture"/> where applicable. <c>null</c> parts are
/// rendered as the empty string. <see cref="decimal"/> parts drop trailing zeros, so
/// <c>1.0m</c> and <c>1.00m</c> both render as <c>1</c> and one entity keeps one key.
/// A part whose type does not override <see cref="object.ToString"/> is refused
/// (<see cref="NotSupportedException"/>): its text would be the type's name.
/// </para>
/// <para>
/// In a composite key, a <c>'\'</c> inside a part is written as <c>\\</c> and a
/// <c>'|'</c> as <c>\|</c>, so <c>("a|b", "c")</c> and <c>("a", "b|c")</c> never
/// produce the same key. A single-part key is written as-is: with no separator there
/// is nothing to confuse it with.
/// </para>
/// </remarks>
public sealed class PipeDelimitedEntityKeySerializer : IAuditEntityKeySerializer
{
    /// <inheritdoc />
    /// <exception cref="NotSupportedException">
    /// A key part is of a type that does not override <see cref="object.ToString"/>, so its text
    /// would be the type's name instead of its value.
    /// </exception>
    public string Serialize(IReadOnlyList<object?> keyValues)
    {
        ArgumentNullException.ThrowIfNull(keyValues);

        // Single-key fast path. Keyless entity types (HasNoKey) never reach this
        // serializer because they can't be in Added/Modified/Deleted state in the
        // change tracker — but if they ever did, the loop below produces "" naturally.
        if (keyValues.Count == 1)
        {
            return FormatPart(keyValues[0]);
        }

        var sb = new StringBuilder();
        for (var i = 0; i < keyValues.Count; i++)
        {
            if (i > 0)
            {
                sb.Append('|');
            }

            AppendEscaped(sb, FormatPart(keyValues[i]));
        }

        return sb.ToString();
    }

    private static string FormatPart(object? value)
    {
        return value switch
        {
            null => string.Empty,
            // byte[]: ToString() returns the type name ("System.Byte[]"), so
            // every binary key would collide. Hex-encode for a stable,
            // collision-free representation.
            byte[] bytes => FormatBytes(bytes),
            // DateTime / DateTimeOffset: IFormattable.ToString(null, Invariant)
            // uses the "G" format which truncates fractional seconds — distinct
            // instants can collide. Force "o" (round-trip ISO 8601).
            // decimal: IFormattable.ToString keeps the scale, so 1.0m and 1.00m
            // would give two keys for one entity. The custom format drops trailing
            // zeros without switching to exponent notation (unlike "G29").
            decimal m => FormatDecimal(m),
            DateTime dt => dt.ToString("o", CultureInfo.InvariantCulture),
            DateTimeOffset dto => dto.ToString("o", CultureInfo.InvariantCulture),
#if NET6_0_OR_GREATER
            DateOnly d => d.ToString("o", CultureInfo.InvariantCulture),
            TimeOnly t => t.ToString("o", CultureInfo.InvariantCulture),
#endif
            IFormattable f => f.ToString(format: null, CultureInfo.InvariantCulture),
            _ => FormatWithToString(value),
        };
    }



    // A type that does not override ToString prints its own name, so every key of that
    // type would be recorded as the same text. Fail the save instead, as the value
    // serializer does for such a type.
    private static string FormatWithToString(object value)
    {
        var text = value.ToString() ?? string.Empty;
        if (string.Equals(text, value.GetType().ToString(), StringComparison.Ordinal))
        {
            throw new NotSupportedException
            (
                $"{nameof(PipeDelimitedEntityKeySerializer)} cannot record a key part of type {value.GetType().FullName}: " +
                "its text is the type's name, not its value, so every key of that type would look the same. " +
                "Override ToString on the key type, or register an IAuditEntityKeySerializer that handles it."
            );
        }

        return text;
    }



    private static string FormatDecimal(decimal value)
    {
        // 28 optional digits covers decimal's maximum scale. A negative value that
        // is zero (-0.0m) has no '-' to drop, so it renders as "0" like 0m.
        return value.ToString("0.############################", CultureInfo.InvariantCulture);
    }



    private static void AppendEscaped(StringBuilder sb, string part)
    {
        foreach (var c in part)
        {
            if (c is '\\' or '|')
            {
                sb.Append('\\');
            }

            sb.Append(c);
        }
    }



    private static string FormatBytes(byte[] bytes)
    {
#if NET6_0_OR_GREATER
        return Convert.ToHexString(bytes);
#else
        var sb = new StringBuilder(bytes.Length * 2);
        foreach (var b in bytes)
        {
            sb.Append(b.ToString("X2", CultureInfo.InvariantCulture));
        }
        return sb.ToString();
#endif
    }
}
