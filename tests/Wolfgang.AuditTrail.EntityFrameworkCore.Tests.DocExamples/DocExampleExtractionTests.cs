using Xunit;

namespace Wolfgang.AuditTrail.Tests.DocExamples;

/// <summary>
/// Which doc-comment shapes <see cref="DocExampleSource.Extract"/> picks up (#615).
/// </summary>
public sealed class DocExampleExtractionTests
{
    [Theory]
    [InlineData("<code>")]
    [InlineData("<code language=\"csharp\">")]
    [InlineData("<example><code>")]
    [InlineData("<example> <code lang=\"cs\">")]
    public void A_multi_line_block_is_extracted_whatever_the_form_of_its_opening_tag(string openingTag)
    {
        var example = Assert.Single
        (
            DocExampleSource.Extract
            (
                new[] { "    /// <example>", "    /// " + openingTag, "    /// var x = 1 &lt; 2;", "    /// </code>", "    /// </example>" },
                "a.cs"
            )
        );

        Assert.Equal("var x = 1 < 2;", example.Code);
    }



    [Fact]
    public void A_block_inside_remarks_is_extracted_with_the_line_of_its_first_code_line()
    {
        var example = Assert.Single
        (
            DocExampleSource.Extract
            (
                new[] { "/// <remarks>", "/// <para>Register via:</para>", "/// <code>", "/// Call();", "///     Next();", "/// </code></remarks>" },
                "b.cs"
            )
        );

        Assert.Equal(4, example.Line);
        Assert.Equal("Call();\n    Next();", example.Code);
    }



    [Theory]
    [InlineData("/// <code>context.Remove(entity)</code>")]
    [InlineData("/// <codeblock>")]
    [InlineData("/// <code> trailing text")]
    public void A_line_that_does_not_open_a_multi_line_block_extracts_nothing(string line)
    {
        Assert.Empty(DocExampleSource.Extract(new[] { line, "/// Call();", "/// </code>" }, "c.cs"));
    }



    [Fact]
    public void A_block_cut_off_by_a_non_doc_line_extracts_nothing()
    {
        Assert.Empty(DocExampleSource.Extract(new[] { "/// <code>", "/// Call();", "public void M()", "/// </code>" }, "d.cs"));
    }
}
