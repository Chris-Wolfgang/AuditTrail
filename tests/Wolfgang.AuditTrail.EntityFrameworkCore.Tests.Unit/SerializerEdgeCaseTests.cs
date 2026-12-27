using Wolfgang.AuditTrail.Serializers;
using Wolfgang.AuditTrail.TestKit.Xunit;
using Xunit;

namespace Wolfgang.AuditTrail.Tests.Unit;



/// <summary>
/// Plugs small coverage holes in the v1 serializers: catch-all branches in
/// <see cref="StringAuditValueSerializer.Encode"/> / <c>Decode</c> and the
/// null-value branch in <see cref="PipeDelimitedEntityKeySerializer"/>.
/// </summary>
public class SerializerEdgeCaseTests
{
    private sealed class NonFormattableThing
    {
        public override string ToString() => "non-formattable";
    }



    [Fact]
    public void StringAuditValueSerializer_Encode_refuses_a_type_it_would_record_only_by_name()
    {
        var sut = new StringAuditValueSerializer();
        var buffer = new InMemoryAuditValueBuffer();

        var thing = new NonFormattableThing();
        var error = Assert.Throws<System.NotSupportedException>(() => sut.Encode(thing, thing.GetType(), buffer));

        // Fail closed (#597): nothing is written, and the message names the type.
        Assert.Contains(typeof(NonFormattableThing).FullName!, error.Message, System.StringComparison.Ordinal);
        Assert.Null(buffer.ReadText(StringAuditValueSerializer.ValueColumnName));
        Assert.Equal("non-formattable", thing.ToString());
    }



    [Theory]
    [InlineData("https://example.com/a?b=c")]
    [InlineData("relative/path")]
    public void StringAuditValueSerializer_records_a_Uri_as_its_original_string(string text)
    {
        var sut = new StringAuditValueSerializer();
        var buffer = new InMemoryAuditValueBuffer();

        var valueType = sut.Encode(new System.Uri(text, System.UriKind.RelativeOrAbsolute), typeof(System.Uri), buffer);

        Assert.Equal(("Uri", text), (valueType, buffer.ReadText(StringAuditValueSerializer.ValueColumnName)));
        Assert.Equal(new System.Uri(text, System.UriKind.RelativeOrAbsolute), sut.Decode(buffer, valueType));
    }



    [Fact]
    public void StringAuditValueSerializer_Decode_returns_raw_text_for_unknown_valueType()
    {
        var sut = new StringAuditValueSerializer();
        var buffer = new InMemoryAuditValueBuffer();
        buffer.WriteText(StringAuditValueSerializer.ValueColumnName, "raw-payload");

        // Unknown valueType discriminator — Decode falls through to the catch-all
        // and returns the text as-is.
        var roundTripped = sut.Decode(buffer, valueType: "SomeUnknownDiscriminator");

        Assert.Equal("raw-payload", roundTripped);
    }



    [Fact]
    public void PipeDelimitedEntityKeySerializer_when_part_is_null_emits_empty_segment()
    {
        var sut = new PipeDelimitedEntityKeySerializer();

        // Two-part composite key with the first part null: rendered as "|abc".
        var result = sut.Serialize(new object?[] { null, "abc" });

        Assert.Equal("|abc", result);
    }
}
