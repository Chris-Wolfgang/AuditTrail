using System.Net;
using Xunit.Abstractions;

namespace Wolfgang.AuditTrail.Tests.DocExamples;

/// <summary>
/// A single <c>&lt;example&gt;&lt;code&gt;</c> block extracted from the library's
/// XML-doc comments, together with the source location it came from so a failure
/// can point back at the exact doc comment to fix.
/// </summary>
public sealed class DocExample : IXunitSerializable
{
    // Parameterless ctor + settable members are required by IXunitSerializable so
    // xunit can round-trip the case through the test runner.
    public DocExample()
    {
    }


    public DocExample(string file, int line, string code)
    {
        File = file;
        Line = line;
        Code = code;
    }


    /// <summary>Repository-relative path (forward-slashed) of the file the example lives in.</summary>
    public string File { get; set; } = string.Empty;


    /// <summary>1-based line number of the first line of the <c>&lt;code&gt;</c> block.</summary>
    public int Line { get; set; }


    /// <summary>The decoded snippet text (XML entities resolved, <c>///</c> prefixes stripped).</summary>
    public string Code { get; set; } = string.Empty;


    public void Deserialize(IXunitSerializationInfo info)
    {
        ArgumentNullException.ThrowIfNull(info);
        File = info.GetValue<string>("file");
        Line = info.GetValue<int>("line");
        Code = info.GetValue<string>("code");
    }


    public void Serialize(IXunitSerializationInfo info)
    {
        ArgumentNullException.ThrowIfNull(info);
        info.AddValue("file", File);
        info.AddValue("line", Line);
        info.AddValue("code", Code);
    }


    // Drives the theory's per-case display name.
    public override string ToString() => $"{File}:{Line}";
}


/// <summary>
/// Locates the repository's <c>src</c> tree and scans it for <c>&lt;example&gt;&lt;code&gt;</c>
/// blocks in <c>///</c> documentation comments.
/// </summary>
public static class DocExampleSource
{
    /// <summary>
    /// Finds every multi-line <c>&lt;code&gt;</c> block in a doc comment under <c>src/</c>.
    /// </summary>
    public static IReadOnlyList<DocExample> DiscoverAll()
    {
        var sourceDirectory = LocateSourceDirectory(AppContext.BaseDirectory);
        var examples = new List<DocExample>();

        foreach (var file in Directory.EnumerateFiles(sourceDirectory, "*.cs", SearchOption.AllDirectories))
        {
            if (IsGeneratedPath(file))
            {
                continue;
            }

            var relative = Path.GetRelativePath(sourceDirectory, file).Replace('\\', '/');
            examples.AddRange(ExtractFromFile(file, relative));
        }

        return examples;
    }


    private static IEnumerable<DocExample> ExtractFromFile(string file, string relative)
        => Extract(System.IO.File.ReadAllLines(file), relative);


    /// <summary>
    /// Extracts every multi-line <c>&lt;code&gt;</c> block from the doc comments in
    /// <paramref name="lines"/>: inside <c>&lt;example&gt;</c>, <c>&lt;remarks&gt;</c> or any other
    /// element, with or without attributes (<c>&lt;code language="csharp"&gt;</c>), and with the
    /// opening tag on its own line or after <c>&lt;example&gt;</c> on the same line. A
    /// <c>&lt;code&gt;</c> that opens and closes on one line is inline text, like
    /// <c>&lt;c&gt;</c>, and is not extracted.
    /// </summary>
    internal static IEnumerable<DocExample> Extract(IReadOnlyList<string> lines, string relative)
    {
        var inCode = false;
        var codeStartLine = 0;
        var buffer = new List<string>();

        for (var i = 0; i < lines.Count; i++)
        {
            var content = StripDocPrefix(lines[i]);
            if (content is null)
            {
                // A non-doc line cannot appear inside a well-formed doc block; reset defensively.
                inCode = false;
                continue;
            }

            var tag = content.Trim();
            if (!inCode)
            {
                if (OpensCodeBlock(tag))
                {
                    inCode = true;
                    buffer.Clear();
                    codeStartLine = i + 2; // first code line, 1-based
                }

                continue;
            }

            if (tag.StartsWith("</code>", StringComparison.Ordinal))
            {
                inCode = false;
                yield return new DocExample(relative, codeStartLine, Decode(string.Join("\n", buffer)));
                continue;
            }

            buffer.Add(content);
        }
    }


    /// <summary>
    /// <see langword="true"/> when a trimmed doc line is an opening <c>&lt;code&gt;</c> tag, with
    /// optional attributes and an optional <c>&lt;example&gt;</c> before it, and nothing after it.
    /// </summary>
    internal static bool OpensCodeBlock(string tag)
    {
        if (tag.StartsWith("<example>", StringComparison.Ordinal))
        {
            tag = tag.Substring("<example>".Length).TrimStart();
        }

        return tag.EndsWith(">", StringComparison.Ordinal)
            && (string.Equals(tag, "<code>", StringComparison.Ordinal)
                || (tag.StartsWith("<code ", StringComparison.Ordinal) && tag.IndexOf('>') == tag.Length - 1));
    }


    // Strips a leading `///` (and the single conventional space after it) while preserving
    // the snippet's own indentation. Returns null for lines that are not doc comments.
    private static string? StripDocPrefix(string line)
    {
        var trimmed = line.TrimStart();
        if (!trimmed.StartsWith("///", StringComparison.Ordinal))
        {
            return null;
        }

        var rest = trimmed.Substring(3);
        if (rest.StartsWith(" ", StringComparison.Ordinal))
        {
            rest = rest.Substring(1);
        }

        return rest;
    }


    // XML doc comments escape `<`, `>` and `&` as entities; decode them back to real C#.
    private static string Decode(string code) => WebUtility.HtmlDecode(code);


    private static bool IsGeneratedPath(string file)
    {
        var sep = Path.DirectorySeparatorChar;
        return file.Contains($"{sep}bin{sep}", StringComparison.Ordinal)
            || file.Contains($"{sep}obj{sep}", StringComparison.Ordinal);
    }


    // Walks up from the test assembly's base directory to the checked-out tree. Deliberately
    // avoids [CallerFilePath], which bakes in the build-machine path and resolves to a
    // non-existent '/_/...' location under CI's deterministic-build settings.
    //
    // Scans the whole `src` tree (not just EntityFrameworkCore) because examples live in
    // both Wolfgang.AuditTrail.Abstractions and Wolfgang.AuditTrail.EntityFrameworkCore.
    // A future example in a src project this test project doesn't reference (Cli, TestKit,
    // TestKit.Xunit) would fail to compile -- add the reference alongside the example.
    internal static string LocateSourceDirectory(string startDirectory)
    {
        var directory = new DirectoryInfo(startDirectory);
        while (directory is not null)
        {
            var candidate = Path.Combine(directory.FullName, "src");
            var anchor = Path.Combine(candidate, "Wolfgang.AuditTrail.Abstractions", "Wolfgang.AuditTrail.Abstractions.csproj");
            if (Directory.Exists(candidate) && System.IO.File.Exists(anchor))
            {
                return candidate;
            }

            directory = directory.Parent;
        }

        throw new DirectoryNotFoundException(
            $"Could not locate 'src' above '{startDirectory}'.");
    }
}
