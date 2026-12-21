using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using FsCheck.Xunit;
using Xunit;

namespace Wolfgang.AuditTrail.TestKit.Xunit;

/// <summary>
/// Contract test base every <see cref="IAuditValueSerializer"/> implementation should
/// inherit. Mixes FsCheck-generated property tests (~100 random inputs per type per
/// run) with explicit boundary theories that document known edge cases.
/// </summary>
/// <typeparam name="TSut">The serializer type under test.</typeparam>
public abstract class AuditValueSerializerContractTests<TSut>
    where TSut : IAuditValueSerializer
{
    /// <summary>Override to construct a fresh serializer for each test.</summary>
    protected abstract TSut CreateSut();

    private object? RoundTrip<T>(T value)
    {
        var sut = CreateSut();
        var buffer = new InMemoryAuditValueBuffer();
        var valueType = sut.Encode(value, typeof(T), buffer);
        return sut.Decode(buffer, valueType);
    }

    private object? RoundTripAs(object? value, Type declaredType)
    {
        var sut = CreateSut();
        var buffer = new InMemoryAuditValueBuffer();
        var valueType = sut.Encode(value, declaredType, buffer);
        return sut.Decode(buffer, valueType);
    }

    [Fact]
    public void Columns_returns_at_least_one_column()
    {
        var sut = CreateSut();
        Assert.NotEmpty(sut.Columns);
    }

    [Property]
    public bool String_round_trips(string? value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool Byte_round_trips(byte value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool SByte_round_trips(sbyte value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool Int16_round_trips(short value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool UInt16_round_trips(ushort value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool Int32_round_trips(int value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool UInt32_round_trips(uint value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool Int64_round_trips(long value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool UInt64_round_trips(ulong value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool Decimal_round_trips(decimal value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool Boolean_round_trips(bool value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool Guid_round_trips(Guid value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool Single_round_trips_for_finite_values(float value)
    {
        if (float.IsNaN(value) || float.IsInfinity(value))
        {
            return true;
        }

        return Equals(value, RoundTrip(value));
    }

    [Property]
    public bool Double_round_trips_for_finite_values(double value)
    {
        if (double.IsNaN(value) || double.IsInfinity(value))
        {
            return true;
        }

        return Equals(value, RoundTrip(value));
    }

    [Fact]
    public void Double_NaN_round_trips()
    {
        var decoded = Assert.IsType<double>(RoundTrip(double.NaN));
        Assert.True(double.IsNaN(decoded));
    }

    [Fact]
    public void Double_PositiveInfinity_round_trips()
    {
        Assert.Equal(double.PositiveInfinity, RoundTrip(double.PositiveInfinity));
    }

    [Fact]
    public void Double_NegativeInfinity_round_trips()
    {
        Assert.Equal(double.NegativeInfinity, RoundTrip(double.NegativeInfinity));
    }

    [Fact]
    public void Single_NaN_round_trips()
    {
        var decoded = Assert.IsType<float>(RoundTrip(float.NaN));
        Assert.True(float.IsNaN(decoded));
    }

    [Fact]
    public void Single_PositiveInfinity_round_trips()
    {
        Assert.Equal(float.PositiveInfinity, RoundTrip(float.PositiveInfinity));
    }

    [Fact]
    public void Single_NegativeInfinity_round_trips()
    {
        Assert.Equal(float.NegativeInfinity, RoundTrip(float.NegativeInfinity));
    }

    /// <summary>
    /// A property declared as <c>int?</c> round-trips its value, or <see langword="null"/>. EF
    /// Core passes the declared type, so the serializer sees <see cref="Nullable{T}"/>, not
    /// <see cref="int"/>.
    /// </summary>
    /// <param name="value">FsCheck-generated value, <see langword="null"/> included.</param>
    /// <returns><see langword="true"/> when the decoded value equals the original.</returns>
    [Property]
    public bool Nullable_Int32_round_trips(int? value) =>
        Equals(value, RoundTripAs(value, typeof(int?)));

    /// <summary>A property declared as <c>decimal?</c> round-trips its value, or <see langword="null"/>.</summary>
    /// <param name="value">FsCheck-generated value, <see langword="null"/> included.</param>
    /// <returns><see langword="true"/> when the decoded value equals the original.</returns>
    [Property]
    public bool Nullable_Decimal_round_trips(decimal? value) =>
        Equals(value, RoundTripAs(value, typeof(decimal?)));

    /// <summary>A property declared as <c>Guid?</c> round-trips its value, or <see langword="null"/>.</summary>
    /// <param name="value">FsCheck-generated value, <see langword="null"/> included.</param>
    /// <returns><see langword="true"/> when the decoded value equals the original.</returns>
    [Property]
    public bool Nullable_Guid_round_trips(Guid? value) =>
        Equals(value, RoundTripAs(value, typeof(Guid?)));

    /// <summary>A property declared as <c>DateTimeOffset?</c> round-trips its value, or <see langword="null"/>.</summary>
    /// <param name="value">FsCheck-generated value, <see langword="null"/> included.</param>
    /// <returns><see langword="true"/> when the decoded value equals the original.</returns>
    [Property]
    public bool Nullable_DateTimeOffset_round_trips(DateTimeOffset? value) =>
        Equals(value, RoundTripAs(value, typeof(DateTimeOffset?)));

    /// <summary>
    /// A value encoded by a process running in one culture decodes to the same value in a
    /// process running in another. A serializer that formats or parses with the current
    /// culture ("1,5" for 1.5 in de-DE, the Turkish dotless i in tr-TR) fails here.
    /// </summary>
    /// <param name="encodeCulture">The culture the value is encoded in.</param>
    /// <param name="decodeCulture">The culture it is decoded in.</param>
    [Theory]
    [InlineData("de-DE", "en-US")]
    [InlineData("en-US", "de-DE")]
    [InlineData("tr-TR", "en-US")]
    [InlineData("en-US", "tr-TR")]
    [InlineData("fr-FR", "ar-SA")]
    public void Values_encoded_in_one_culture_decode_the_same_in_another(string encodeCulture, string decodeCulture)
    {
        foreach (var (value, declaredType) in CultureSensitiveSamples())
        {
            var sut = CreateSut();
            var buffer = new InMemoryAuditValueBuffer();
            var valueType = InCulture(encodeCulture, () => sut.Encode(value, declaredType, buffer));
            var decoded = InCulture(decodeCulture, () => CreateSut().Decode(buffer, valueType));

            Assert.Equal(value, decoded);
        }
    }

    private static IEnumerable<(object Value, Type DeclaredType)> CultureSensitiveSamples()
    {
        yield return (1.5m, typeof(decimal));
        yield return (-1234567.891m, typeof(decimal?));
        yield return (1.5d, typeof(double));
        yield return (-0.25f, typeof(float));
        yield return (true, typeof(bool));
        yield return (false, typeof(bool?));
        yield return (new DateTime(2026, 12, 21, 13, 14, 15, DateTimeKind.Utc), typeof(DateTime));
        yield return (new DateTimeOffset(2026, 12, 21, 13, 14, 15, TimeSpan.FromHours(-5)), typeof(DateTimeOffset));
        yield return (TimeSpan.FromHours(36.5), typeof(TimeSpan));
        yield return ("istanbul ISTANBUL", typeof(string));
    }

    private static T InCulture<T>(string culture, Func<T> action)
    {
        var current = CultureInfo.CurrentCulture;
        var currentUi = CultureInfo.CurrentUICulture;
        try
        {
            CultureInfo.CurrentCulture = CultureInfo.GetCultureInfo(culture);
            CultureInfo.CurrentUICulture = CultureInfo.GetCultureInfo(culture);
            return action();
        }
        finally
        {
            CultureInfo.CurrentCulture = current;
            CultureInfo.CurrentUICulture = currentUi;
        }
    }

    [Fact]
    public void DateTime_MinValue_round_trips()
    {
        Assert.Equal(DateTime.MinValue, RoundTrip(DateTime.MinValue));
    }

    [Fact]
    public void DateTime_MaxValue_round_trips()
    {
        Assert.Equal(DateTime.MaxValue, RoundTrip(DateTime.MaxValue));
    }

    [Fact]
    public void DateTimeOffset_with_nonzero_offset_round_trips()
    {
        var original = new DateTimeOffset(2026, 5, 12, 9, 30, 0, TimeSpan.FromHours(5.5));
        Assert.Equal(original, RoundTrip(original));
    }

    [Fact]
    public void Decimal_MaxValue_round_trips()
    {
        Assert.Equal(decimal.MaxValue, RoundTrip(decimal.MaxValue));
    }

    [Fact]
    public void Decimal_MinValue_round_trips()
    {
        Assert.Equal(decimal.MinValue, RoundTrip(decimal.MinValue));
    }

    [Fact]
    public void Guid_Empty_round_trips()
    {
        Assert.Equal(Guid.Empty, RoundTrip(Guid.Empty));
    }

    [Fact]
    public void Empty_string_round_trips()
    {
        Assert.Equal(string.Empty, RoundTrip(string.Empty));
    }

    [Fact]
    public void String_with_embedded_null_round_trips()
    {
        const string value = "a\0b";
        Assert.Equal(value, RoundTrip(value));
    }

    [Fact]
    public void Null_string_round_trips()
    {
        Assert.Null(RoundTrip<string?>(value: null));
    }

    [Fact]
    public void Empty_byte_array_round_trips()
    {
        var decoded = RoundTrip(Array.Empty<byte>());
        Assert.Equal(Array.Empty<byte>(), decoded);
    }

    [Fact]
    public void Byte_array_with_high_bytes_round_trips()
    {
        var value = new byte[] { 0x00, 0xFF, 0x7F, 0x80, 0x01 };
        Assert.Equal(value, RoundTrip(value));
    }

    [Property]
    public bool Byte_array_round_trips(byte[]? value)
    {
        if (value is null)
        {
            return RoundTrip(value) is null;
        }
        var decoded = RoundTrip(value);
        return decoded is byte[] bytes && bytes.SequenceEqual(value);
    }

    // Local values inside a DST spring-forward gap never existed and cannot round-trip (#277),
    // so the generator skips them.
    [Property(Arbitrary = new[] { typeof(ExistingLocalTimeArbitrary) })]
    public bool DateTime_with_random_kind_round_trips(DateTime value)
    {
        var decoded = RoundTrip(value);
        // ISO 8601 round-trip ("o") preserves both ticks and Kind on the wire.
        return decoded is DateTime dt
            && dt.Ticks == value.Ticks
            && dt.Kind == value.Kind;
    }

    [Property]
    public bool DateTimeOffset_round_trips(DateTimeOffset value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool TimeSpan_round_trips(TimeSpan value) =>
        Equals(value, RoundTrip(value));

    [Property]
    public bool Char_round_trips(char value) =>
        Equals(value, RoundTrip(value));

    /// <summary>
    /// <c>DateOnly</c> round-trips. The generated <see cref="DateTime"/> supplies the date, so the
    /// signature stays the same on <c>netstandard2.0</c>, where <c>DateOnly</c> does not exist and the
    /// date part of the <see cref="DateTime"/> is round-tripped instead.
    /// </summary>
    /// <param name="value">FsCheck-generated source of the date.</param>
    /// <returns><see langword="true"/> when the decoded value equals the original.</returns>
    [Property]
    public bool DateOnly_round_trips(DateTime value)
    {
#if NET6_0_OR_GREATER
        var original = DateOnly.FromDateTime(value);
        return Equals(original, RoundTrip(original));
#else
        var original = value.Date;
        return Equals(original, RoundTrip(original));
#endif
    }

    /// <summary>
    /// <c>TimeOnly</c> round-trips to the tick. The generated <see cref="DateTime"/> supplies the time
    /// of day, so the signature stays the same on <c>netstandard2.0</c>, where <c>TimeOnly</c> does not
    /// exist and the time of day is round-tripped as a <see cref="TimeSpan"/> instead.
    /// </summary>
    /// <param name="value">FsCheck-generated source of the time of day.</param>
    /// <returns><see langword="true"/> when the decoded value equals the original.</returns>
    [Property]
    public bool TimeOnly_round_trips(DateTime value)
    {
#if NET6_0_OR_GREATER
        var original = TimeOnly.FromDateTime(value);
        return Equals(original, RoundTrip(original));
#else
        var original = value.TimeOfDay;
        return Equals(original, RoundTrip(original));
#endif
    }

    [Fact]
    public void Enum_discriminator_includes_full_type_name()
    {
        var sut = CreateSut();
        var buffer = new InMemoryAuditValueBuffer();
        var valueType = sut.Encode(SampleEnum.Beta, typeof(SampleEnum), buffer);
        Assert.StartsWith("Enum:", valueType, StringComparison.Ordinal);
        Assert.Contains(typeof(SampleEnum).FullName!, valueType, StringComparison.Ordinal);
    }

    [Fact]
    public void Enum_round_trips_through_the_symbolic_name()
    {
        // String serializers can't always resolve a cross-assembly enum Type at
        // decode time (Type.GetType(FullName) only finds types in the calling
        // assembly or mscorlib). The contract pinned here: either the decoded
        // value is the enum itself, OR the decoder returned the raw symbolic
        // name as a fallback. Both are acceptable round-trip behavior.
        var sut = CreateSut();
        var buffer = new InMemoryAuditValueBuffer();
        var valueType = sut.Encode(SampleEnum.Beta, typeof(SampleEnum), buffer);
        var decoded = sut.Decode(buffer, valueType);

        var matchedEnum = decoded is SampleEnum se && se == SampleEnum.Beta;
        var matchedText = string.Equals(decoded?.ToString(), nameof(SampleEnum.Beta), StringComparison.Ordinal);

        Assert.True(matchedEnum || matchedText, $"Expected SampleEnum.Beta or \"Beta\" but got {decoded ?? "null"}.");
    }

    /// <summary>
    /// A small enum used exclusively by the contract tests so consumers inheriting this
    /// base get coverage of the <c>Enum:&lt;FullName&gt;</c> discriminator path. The
    /// <c>Enum</c> suffix is intentional — the type name appears in tests that read
    /// "Sample enum value Beta" and the suffix keeps that wording precise.
    /// </summary>
#pragma warning disable S2344 // Intentional naming — see XML doc above.
    public enum SampleEnum
#pragma warning restore S2344
    {
        Alpha,
        Beta,
        Gamma,
    }
}
