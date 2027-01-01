using System.Diagnostics.CodeAnalysis;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Hosting;

namespace Wolfgang.AuditTrail.Cli.Framework;



internal enum ConfigurationFileMethod
{
    SingleFile,
}



// ReSharper disable once InconsistentNaming
[ExcludeFromCodeCoverage]
internal static class IHostBuilderExtensions
{
    /// <summary>
    /// Adds <c>AppSettings.json</c> to the host's configuration, layered with
    /// environment variables on top.
    /// </summary>
    /// <param name="builder">Host builder to extend.</param>
    /// <param name="method">
    /// Which file-loading strategy to use. Only <see cref="ConfigurationFileMethod.SingleFile"/>
    /// is supported today; the enum is kept so a future per-environment overlay
    /// can be wired in without changing call sites.
    /// </param>
    /// <param name="optional">Whether the JSON file is required to exist.</param>
    /// <param name="reloadOnChange">Whether to re-read the file when it changes on disk.</param>
    /// <exception cref="ArgumentNullException">If <paramref name="builder"/> is <c>null</c>.</exception>
    /// <exception cref="ArgumentOutOfRangeException">If <paramref name="method"/> is not a recognised value.</exception>
    public static IHostBuilder AddConfigurationFile
    (
        this IHostBuilder builder,
        ConfigurationFileMethod method,
        bool optional = false,
        bool reloadOnChange = false
    )
    {
        ArgumentNullException.ThrowIfNull(builder);

        return method switch
        {
            ConfigurationFileMethod.SingleFile => AddSingleConfigFile(builder, optional, reloadOnChange),
            _ => throw new ArgumentOutOfRangeException(nameof(method), method, null),
        };
    }



    private static IHostBuilder AddSingleConfigFile
    (
        IHostBuilder builder,
        bool optional,
        bool reloadOnChange
    )
    {
        builder.ConfigureAppConfiguration((_, configurationBuilder) =>
        {
            configurationBuilder
                .SetBasePath(AppContext.BaseDirectory)
                .AddJsonFile("AppSettings.json", optional, reloadOnChange)
                .AddEnvironmentVariables();

            // The default log path belongs to the File sink AppSettings.json declares at
            // WriteTo index 1. Add it only when that sink is there and has no path of its
            // own: on its own (the file is optional) it is a sink with a path and no name,
            // which Serilog refuses, and the CLI could not even print --help.
            var loaded = configurationBuilder.Build();
            if (string.Equals(loaded["Serilog:WriteTo:1:Name"], "File", StringComparison.OrdinalIgnoreCase)
                && string.IsNullOrWhiteSpace(loaded["Serilog:WriteTo:1:Args:path"]))
            {
                configurationBuilder.AddInMemoryCollection(DefaultLogFileSettings());
            }
        });

        return builder;
    }



    // Default path for the File sink (WriteTo index 1 in AppSettings.json): the
    // per-user temp directory, so running `audittrail migrate` from a repository
    // root no longer drops a logs/ folder there. Added only when neither that file
    // nor an environment variable sets a "path", so either still wins.
    private static Dictionary<string, string?> DefaultLogFileSettings()
        => new(StringComparer.Ordinal)
        {
            ["Serilog:WriteTo:1:Args:path"] = Path.Combine(Path.GetTempPath(), "audittrail", "logs", "Wolfgang.AuditTrail.Cli-.log"),
        };
}
