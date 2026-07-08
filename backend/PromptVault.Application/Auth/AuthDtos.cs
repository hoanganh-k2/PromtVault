using System.ComponentModel.DataAnnotations;

namespace PromptVault.Application.Auth;

public sealed record RegisterRequest(
    [Required, EmailAddress, MaxLength(256)] string Email,
    [Required, MinLength(2), MaxLength(80)] string DisplayName,
    [Required, MinLength(8), MaxLength(128)] string Password);

public sealed record LoginRequest(
    [Required, EmailAddress] string Email,
    [Required] string Password);

public sealed record AuthResponse(
    string Token,
    DateTime ExpiresAt,
    UserProfileDto User);

public sealed record UserProfileDto(Guid Id, string Email, string DisplayName);
