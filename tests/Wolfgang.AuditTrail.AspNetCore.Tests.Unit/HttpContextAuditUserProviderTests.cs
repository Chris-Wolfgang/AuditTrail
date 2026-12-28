using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Xunit;

namespace Wolfgang.AuditTrail.AspNetCore.Tests.Unit;



public sealed class HttpContextAuditUserProviderTests
{
    private readonly HttpContextAccessor _accessor = new();



    [Fact]
    public void The_name_identifier_claim_is_the_user_id_by_default()
    {
        SignIn(SignedIn(new Claim(ClaimTypes.Name, "Jane"), new Claim(ClaimTypes.NameIdentifier, "42")));

        Assert.Equal(new AuditUser("42"), CreateProvider().GetCurrentUser());
    }



    [Fact]
    public void A_configured_claim_is_the_user_id()
    {
        SignIn(SignedIn(new Claim(ClaimTypes.NameIdentifier, "42"), new Claim("sub", "jane")));

        Assert.Equal(new AuditUser("jane"), CreateProvider(o => o.UserIdClaimType = "sub").GetCurrentUser());
    }



    [Theory]
    [InlineData(null)]
    [InlineData(" ")]
    public void The_identity_name_is_used_when_the_claim_is_missing_or_blank(string? id)
    {
        var claims = new List<Claim> { new(ClaimTypes.Name, "Jane") };
        if (id is not null)
        {
            claims.Add(new Claim(ClaimTypes.NameIdentifier, id));
        }

        SignIn(SignedIn(claims.ToArray()));

        Assert.Equal(new AuditUser("Jane"), CreateProvider().GetCurrentUser());
    }



    [Fact]
    public void The_on_behalf_of_claim_is_recorded_when_configured()
    {
        SignIn(SignedIn(new Claim(ClaimTypes.NameIdentifier, "admin"), new Claim("impersonated", "jane")));

        Assert.Equal(new AuditUser("admin", "jane"), CreateProvider(o => o.OnBehalfOfClaimType = "impersonated").GetCurrentUser());
    }



    [Fact]
    public void A_user_without_the_on_behalf_of_claim_is_recorded_without_it()
    {
        SignIn(SignedIn(new Claim(ClaimTypes.NameIdentifier, "admin")));

        Assert.Equal(new AuditUser("admin"), CreateProvider(o => o.OnBehalfOfClaimType = "impersonated").GetCurrentUser());
    }



    /// <summary>
    /// A principal can carry several identities; claims on one that was never authenticated
    /// prove nothing about the user.
    /// </summary>
    [Fact]
    public void Claims_on_an_unauthenticated_identity_are_ignored()
    {
        SignIn
        (
            new ClaimsIdentity([new Claim(ClaimTypes.NameIdentifier, "forged"), new Claim("impersonated", "forged")]),
            SignedIn(new Claim(ClaimTypes.NameIdentifier, "42"))
        );

        Assert.Equal(new AuditUser("42"), CreateProvider(o => o.OnBehalfOfClaimType = "impersonated").GetCurrentUser());
    }



    [Fact]
    public void The_fallback_is_recorded_outside_a_request()
    {
        Assert.Equal(new AuditUser("system"), CreateProvider(o => o.FallbackUserId = "system").GetCurrentUser());
    }



    [Fact]
    public void The_fallback_is_recorded_for_an_anonymous_request()
    {
        _accessor.HttpContext = new DefaultHttpContext();

        Assert.Equal(new AuditUser("anonymous"), CreateProvider(o => o.FallbackUserId = "anonymous").GetCurrentUser());
    }



    [Fact]
    public void Without_a_fallback_a_save_outside_a_request_throws()
    {
        var error = Assert.Throws<InvalidOperationException>(() => CreateProvider().GetCurrentUser());

        Assert.StartsWith("There is no current HTTP request, so", error.Message, StringComparison.Ordinal);
        Assert.Contains("HttpContextAuditUserOptions.FallbackUserId", error.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void Without_a_fallback_an_anonymous_request_throws()
    {
        _accessor.HttpContext = new DefaultHttpContext();

        var error = Assert.Throws<InvalidOperationException>(() => CreateProvider().GetCurrentUser());

        Assert.StartsWith("The current HTTP request has no signed-in user, so", error.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void A_signed_in_user_without_an_id_throws_instead_of_being_recorded_as_the_fallback()
    {
        SignIn(SignedIn(new Claim("email", "jane@example.com")));

        var error = Assert.Throws<InvalidOperationException>(() => CreateProvider(o => o.FallbackUserId = "anonymous").GetCurrentUser());

        Assert.Contains($"no '{ClaimTypes.NameIdentifier}' claim and no name", error.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void One_provider_reads_each_request_as_it_is_at_the_time()
    {
        var provider = CreateProvider();

        SignIn(SignedIn(new Claim(ClaimTypes.NameIdentifier, "first")));
        var first = provider.GetCurrentUser();
        SignIn(SignedIn(new Claim(ClaimTypes.NameIdentifier, "second")));

        Assert.Equal((new AuditUser("first"), new AuditUser("second")), (first, provider.GetCurrentUser()));
    }



    [Theory]
    [InlineData("UserIdClaimType")]
    [InlineData("OnBehalfOfClaimType")]
    [InlineData("FallbackUserId")]
    public void A_blank_option_is_rejected_by_name(string option)
    {
        var options = new HttpContextAuditUserOptions();
        typeof(HttpContextAuditUserOptions).GetProperty(option)!.SetValue(options, " ");

        var error = Assert.Throws<ArgumentException>(() => new HttpContextAuditUserProvider(_accessor, options));

        Assert.StartsWith(option, error.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void Null_arguments_are_rejected()
    {
        Assert.Throws<ArgumentNullException>("httpContextAccessor", () => new HttpContextAuditUserProvider(null!, new HttpContextAuditUserOptions()));
        Assert.Throws<ArgumentNullException>("options", () => new HttpContextAuditUserProvider(_accessor, null!));
    }



    private HttpContextAuditUserProvider CreateProvider(Action<HttpContextAuditUserOptions>? configure = null)
    {
        var options = new HttpContextAuditUserOptions();
        configure?.Invoke(options);
        return new HttpContextAuditUserProvider(_accessor, options);
    }



    private void SignIn(params ClaimsIdentity[] identities)
    {
        _accessor.HttpContext = new DefaultHttpContext { User = new ClaimsPrincipal(identities) };
    }



    private static ClaimsIdentity SignedIn(params Claim[] claims) => new(claims, authenticationType: "Test");
}
