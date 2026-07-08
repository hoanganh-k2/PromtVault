namespace PromptVault.Infrastructure.Auth;

public sealed class JwtOptions
{
    public const string SectionName = "Jwt";
    public string Issuer { get; set; } = "PromptVault";
    public string Audience { get; set; } = "PromptVault";
    public string Secret { get; set; } = "replace-with-at-least-32-characters-secret";
    public int ExpirationMinutes { get; set; } = 120;
}
