using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using PromptVault.Application.Auth;
using PromptVault.Application.Prompts;
using PromptVault.Infrastructure.Auth;
using PromptVault.Infrastructure.Data;
using PromptVault.Infrastructure.Prompts;

namespace PromptVault.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<JwtOptions>(configuration.GetSection(JwtOptions.SectionName));
        services.AddDbContext<PromptVaultDbContext>(options =>
            options.UseNpgsql(configuration.GetConnectionString("DefaultConnection")));
        services.AddScoped<PasswordHasher>();
        services.AddScoped<JwtTokenService>();
        services.AddScoped<IAuthService, AuthService>();
        services.AddScoped<IPromptService, PromptService>();
        return services;
    }
}
