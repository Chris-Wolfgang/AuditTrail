using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Globalization;

namespace Wolfgang.AuditTrail.Serializers;

/// <summary>
/// v1 default <see cref="IAuditValueSerializer"/>. Writes every value as culture-invariant
/// text to the <c>ValueText</c> column on the <c>AuditDetail</c> table.
/// </summary>
/// <remarks>
/// <para>
/// Encoding rules:
/// </para>
/// <list type="bullet">
///   <item><description><c>String</c> stored as-is.</description></item>
///   <item><description>Integral, decimal, and floating-point types use <see cref="CultureInfo.InvariantCulture"/>.</description></item>
///   <item><description><see cref="DateTime"/>, <see cref="DateTimeOffset"/>, <see cref="DateOnly"/> and <see cref="TimeOnly"/> use the round-trip <c>"o"</c> format (the same format <see cref="PipeDelimitedEntityKeySerializer"/> uses for key parts).</description></item>
///   <item><description><see cref="TimeSpan"/> uses the invariant constant <c>"c"</c> format.</description></item>
///   <item><description><see cref="char"/> is stored as its single character.</description></item>
///   <item><description><see cref="Guid"/> uses the <c>"D"</c> format (32 digits separated by hyphens).</description></item>
///   <item><description><see cref="bool"/> renders as <c>True</c> / <c>False</c>.</description></item>
///   <item><description><c>byte[]</c> is base64-encoded.</description></item>
///   <item><description><see cref="Uri"/> is stored as its original string.</description></item>
///   <item><description>Enums use <see cref="Enum.ToString()"/> (the symbolic name); the discriminator records the enum's assembly-qualified type name (not the bare full type name — <c>Type.GetType</c> can't resolve a bare full name for a consumer-assembly enum). When the enum type cannot be resolved at decode time (for example because trimming removed it), or the enum no longer has a member of the stored name, <see cref="Decode"/> returns the stored symbolic name as text.</description></item>
///   <item><description><c>null</c> writes SQL <c>NULL</c>; the discriminator still records the declared CLR type.</description></item>
/// </list>
/// <para>
/// <see cref="Decode"/> returns the original CLR type for every discriminator listed above. Any other
/// <see cref="IFormattable"/> type (for example <c>Half</c> or <c>Int128</c>) is encoded through
/// <see cref="IFormattable"/> with the invariant culture and decodes back as its <see cref="string"/> text.
/// </para>
/// <para>
/// Any other type, such as a collection (<c>string[]</c>, <c>List&lt;int&gt;</c>) or a class, is not
/// recorded: <see cref="Encode"/> throws <see cref="NotSupportedException"/> rather than store the
/// type's name in place of its value, and the save fails. Mark such a property <c>[NotAudited]</c>,
/// map it through a value converter to a supported type, or register an
/// <see cref="IAuditValueSerializer"/> that handles it.
/// </para>
/// <para>
/// Rows written before <see cref="DateOnly"/> and <see cref="TimeOnly"/> moved to the <c>"o"</c> format
/// (invariant <c>"MM/dd/yyyy"</c> and <c>"HH:mm"</c>) still decode: <see cref="Decode"/> tries the
/// <c>"o"</c> format first and falls back to an invariant-culture parse. A legacy <see cref="TimeOnly"/> row
/// decodes at the minute precision it was written with.
/// </para>
/// </remarks>
public sealed class StringAuditValueSerializer : IAuditValueSerializer
{
    /// <summary>The name of the single text column this serializer writes.</summary>
    public const string ValueColumnName = "ValueText";

    private static readonly IReadOnlyList<AuditValueColumn> _columns = new[]
    {
        new AuditValueColumn(Name: ValueColumnName),
    };

    /// <inheritdoc />
    public IReadOnlyList<AuditValueColumn> Columns => _columns;

    /// <inheritdoc />
    /// <exception cref="NotSupportedException">
    /// <paramref name="value"/> is of a type this serializer does not record (see the remarks).
    /// </exception>
    public string Encode(object? value, Type clrType, IAuditValueWriter writer)
    {
        ArgumentNullException.ThrowIfNull(clrType);
        ArgumentNullException.ThrowIfNull(writer);

        var underlying = Nullable.GetUnderlyingType(clrType) ?? clrType;
        var valueType = ResolveValueType(underlying);

        if (value is null)
        {
            writer.WriteText(ValueColumnName, value: null);
            return valueType;
        }

        var text = FormatValue(value, underlying);
        writer.WriteText(ValueColumnName, text);
        return valueType;
    }

    private static string? FormatValue(object value, Type underlying)
    {
        if (underlying.IsEnum)
        {
            return value.ToString();
        }

        return value switch
        {
            string s => s,
            bool b => b ? "True" : "False",
            Guid g => g.ToString("D", CultureInfo.InvariantCulture),
            DateTime dt => dt.ToString("o", CultureInfo.InvariantCulture),
            DateTimeOffset dto => dto.ToString("o", CultureInfo.InvariantCulture),
            DateOnly d => d.ToString("o", CultureInfo.InvariantCulture),
            TimeOnly t => t.ToString("o", CultureInfo.InvariantCulture),
            TimeSpan ts => ts.ToString("c", CultureInfo.InvariantCulture),
            char c => c.ToString(),
            byte[] bytes => Convert.ToBase64String(bytes),
            Uri uri => uri.OriginalString,
            IFormattable formattable => formattable.ToString(format: null, CultureInfo.InvariantCulture),
            _ => throw new NotSupportedException
            (
                $"{nameof(StringAuditValueSerializer)} cannot record a value of type {value.GetType().FullName}: " +
                "its text would be the type's name, not its value. Mark the property [NotAudited], map it to a " +
                "supported type with a value converter, or register an IAuditValueSerializer that handles it."
            ),
        };
    }

    /// <inheritdoc />
    [UnconditionalSuppressMessage
    (
        "Trimming",
        "IL2057:Unrecognized value passed to the parameter of method. It's not possible to guarantee the availability of the target type.",
        Justification = "The enum type name comes from the stored discriminator. When trimming removed that enum, Type.GetType returns null and Decode returns the stored symbolic name as text, the documented fallback; it never throws."
    )]
    public object? Decode(IAuditValueReader reader, string valueType)
    {
        ArgumentNullException.ThrowIfNull(reader);
        ArgumentNullException.ThrowIfNull(valueType);

        var text = reader.ReadText(ValueColumnName);
        if (text is null)
        {
            return null;
        }

        if (valueType.StartsWith("Enum:", StringComparison.Ordinal))
        {
            var enumTypeName = valueType.Substring("Enum:".Length);
            var enumType = Type.GetType(enumTypeName, throwOnError: false);
            // A stored name the enum no longer has (renamed or removed since the row was
            // written) reads back as the stored text, like an enum type that is gone.
            return enumType is not null && Enum.TryParse(enumType, text, out var parsed)
                ? parsed
                : text;
        }

        return valueType switch
        {
            "String" => text,
            "Boolean" => bool.Parse(text),
            "Byte" => byte.Parse(text, CultureInfo.InvariantCulture),
            "SByte" => sbyte.Parse(text, CultureInfo.InvariantCulture),
            "Int16" => short.Parse(text, CultureInfo.InvariantCulture),
            "UInt16" => ushort.Parse(text, CultureInfo.InvariantCulture),
            "Int32" => int.Parse(text, CultureInfo.InvariantCulture),
            "UInt32" => uint.Parse(text, CultureInfo.InvariantCulture),
            "Int64" => long.Parse(text, CultureInfo.InvariantCulture),
            "UInt64" => ulong.Parse(text, CultureInfo.InvariantCulture),
            "Single" => float.Parse(text, CultureInfo.InvariantCulture),
            "Double" => double.Parse(text, CultureInfo.InvariantCulture),
            "Decimal" => decimal.Parse(text, CultureInfo.InvariantCulture),
            "Guid" => Guid.ParseExact(text, "D"),
            "DateTime" => DateTime.Parse(text, CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind),
            "DateTimeOffset" => DateTimeOffset.Parse(text, CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind),
            "DateOnly" => ParseDateOnly(text),
            "TimeOnly" => ParseTimeOnly(text),
            "TimeSpan" => TimeSpan.ParseExact(text, "c", CultureInfo.InvariantCulture),
            "Char" => char.Parse(text),
            "Bytes" => Convert.FromBase64String(text),
            "Uri" => new Uri(text, UriKind.RelativeOrAbsolute),
            _ => text,
        };
    }



    // Current rows use "o" (yyyy-MM-dd). Rows written before that used the
    // invariant default ("MM/dd/yyyy"), so fall back to an invariant parse.
    private static DateOnly ParseDateOnly(string text) =>
        DateOnly.TryParseExact(text, "o", CultureInfo.InvariantCulture, DateTimeStyles.None, out var value)
            ? value
            : DateOnly.Parse(text, CultureInfo.InvariantCulture);



    // Current rows use "o" (HH:mm:ss.fffffff). Rows written before that used the
    // invariant default short time ("HH:mm"), so fall back to an invariant parse.
    private static TimeOnly ParseTimeOnly(string text) =>
        TimeOnly.TryParseExact(text, "o", CultureInfo.InvariantCulture, DateTimeStyles.None, out var value)
            ? value
            : TimeOnly.Parse(text, CultureInfo.InvariantCulture);

    private static string ResolveValueType(Type underlying)
    {
        if (underlying.IsEnum)
        {
            // AssemblyQualifiedName (not FullName): Type.GetType only resolves
            // FullName for types in mscorlib/System.Private.CoreLib. Consumer-
            // assembly enums need the assembly hint, otherwise Decode silently
            // falls back to returning the raw text instead of the enum value.
            return "Enum:" + (underlying.AssemblyQualifiedName ?? underlying.FullName);
        }

        if (underlying == typeof(byte[]))
        {
            return "Bytes";
        }

        return underlying.Name;
    }
}
