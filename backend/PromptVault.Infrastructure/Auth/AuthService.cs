using Microsoft.EntityFrameworkCore;
using PromptVault.Application.Auth;
using PromptVault.Application.Common;
using PromptVault.Domain.Entities;
using PromptVault.Infrastructure.Data;

namespace PromptVault.Infrastructure.Auth;

public sealed class AuthService(
    PromptVaultDbContext dbContext,
    PasswordHasher passwordHasher,
    JwtTokenService jwtTokenService) : IAuthService
{
    public async Task<ServiceResult<AuthResponse>> RegisterAsync(RegisterRequest request, CancellationToken cancellationToken)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var exists = await dbContext.Users.AnyAsync(user => user.Email == email, cancellationToken);
        if (exists)
        {
            return ServiceResult<AuthResponse>.Failure("An account with this email already exists.");
        }

        var user = new User
        {
            Email = email,
            DisplayName = request.DisplayName.Trim(),
            PasswordHash = passwordHasher.Hash(request.Password)
        };

        dbContext.Users.Add(user);
        await dbContext.SaveChangesAsync(cancellationToken);
        return ServiceResult<AuthResponse>.Success(jwtTokenService.CreateToken(user));
    }

    public async Task<ServiceResult<AuthResponse>> LoginAsync(LoginRequest request, CancellationToken cancellationToken)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var user = await dbContext.Users.SingleOrDefaultAsync(candidate => candidate.Email == email, cancellationToken);
        if (user is null || !passwordHasher.Verify(request.Password, user.PasswordHash))
        {
            return ServiceResult<AuthResponse>.Failure("Invalid email or password.");
        }

        return ServiceResult<AuthResponse>.Success(jwtTokenService.CreateToken(user));
    }
}
