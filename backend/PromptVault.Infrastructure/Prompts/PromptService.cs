using Microsoft.EntityFrameworkCore;
using PromptVault.Application.Common;
using PromptVault.Application.Prompts;
using PromptVault.Domain.Entities;
using PromptVault.Infrastructure.Data;

namespace PromptVault.Infrastructure.Prompts;

public sealed class PromptService(PromptVaultDbContext dbContext) : IPromptService
{
    public async Task<IReadOnlyList<PromptSummaryDto>> GetPromptsAsync(Guid userId, PromptQuery query, CancellationToken cancellationToken)
    {
        var prompts = dbContext.Prompts
            .AsNoTracking()
            .Include(prompt => prompt.PromptTags)
            .ThenInclude(promptTag => promptTag.Tag)
            .Where(prompt => prompt.UserId == userId);

        if (!string.IsNullOrWhiteSpace(query.Search))
        {
            var search = $"%{query.Search.Trim()}%";
            prompts = prompts.Where(prompt =>
                EF.Functions.ILike(prompt.Title, search) ||
                EF.Functions.ILike(prompt.Content, search) ||
                EF.Functions.ILike(prompt.Category, search) ||
                prompt.PromptTags.Any(promptTag => EF.Functions.ILike(promptTag.Tag.Name, search)));
        }

        if (!string.IsNullOrWhiteSpace(query.Tag))
        {
            var tag = query.Tag.Trim();
            prompts = prompts.Where(prompt => prompt.PromptTags.Any(promptTag => promptTag.Tag.Name == tag));
        }

        if (query.Favorite is not null)
        {
            prompts = prompts.Where(prompt => prompt.IsFavorite == query.Favorite);
        }

        return await prompts
            .OrderByDescending(prompt => prompt.UpdatedAt)
            .Select(prompt => new PromptSummaryDto(
                prompt.Id,
                prompt.Title,
                prompt.Description,
                prompt.Category,
                prompt.PromptTags.OrderBy(promptTag => promptTag.Tag.Name).Select(promptTag => promptTag.Tag.Name).ToList(),
                prompt.IsFavorite,
                prompt.CreatedAt,
                prompt.UpdatedAt))
            .ToListAsync(cancellationToken);
    }

    public async Task<ServiceResult<PromptDto>> GetPromptAsync(Guid userId, Guid promptId, CancellationToken cancellationToken)
    {
        var prompt = await FindPromptAsync(userId, promptId, cancellationToken);
        return prompt is null
            ? ServiceResult<PromptDto>.Failure("Prompt not found.")
            : ServiceResult<PromptDto>.Success(ToDto(prompt));
    }

    public async Task<ServiceResult<PromptDto>> CreatePromptAsync(Guid userId, UpsertPromptRequest request, CancellationToken cancellationToken)
    {
        var prompt = new Prompt
        {
            UserId = userId,
            Title = request.Title.Trim(),
            Description = NormalizeOptional(request.Description),
            Content = request.Content.Trim(),
            Category = request.Category.Trim(),
            IsFavorite = request.IsFavorite
        };

        await ReplaceTagsAsync(userId, prompt, request.Tags, cancellationToken);
        dbContext.Prompts.Add(prompt);
        await dbContext.SaveChangesAsync(cancellationToken);
        return ServiceResult<PromptDto>.Success(ToDto(prompt));
    }

    public async Task<ServiceResult<PromptDto>> UpdatePromptAsync(Guid userId, Guid promptId, UpsertPromptRequest request, CancellationToken cancellationToken)
    {
        var prompt = await FindPromptAsync(userId, promptId, cancellationToken);
        if (prompt is null)
        {
            return ServiceResult<PromptDto>.Failure("Prompt not found.");
        }

        prompt.Title = request.Title.Trim();
        prompt.Description = NormalizeOptional(request.Description);
        prompt.Content = request.Content.Trim();
        prompt.Category = request.Category.Trim();
        prompt.IsFavorite = request.IsFavorite;
        prompt.UpdatedAt = DateTime.UtcNow;

        await ReplaceTagsAsync(userId, prompt, request.Tags, cancellationToken);
        await dbContext.SaveChangesAsync(cancellationToken);
        return ServiceResult<PromptDto>.Success(ToDto(prompt));
    }

    public async Task<ServiceResult<bool>> DeletePromptAsync(Guid userId, Guid promptId, CancellationToken cancellationToken)
    {
        var prompt = await dbContext.Prompts.SingleOrDefaultAsync(candidate => candidate.UserId == userId && candidate.Id == promptId, cancellationToken);
        if (prompt is null)
        {
            return ServiceResult<bool>.Failure("Prompt not found.");
        }

        dbContext.Prompts.Remove(prompt);
        await dbContext.SaveChangesAsync(cancellationToken);
        return ServiceResult<bool>.Success(true);
    }

    public async Task<IReadOnlyList<TagDto>> GetTagsAsync(Guid userId, CancellationToken cancellationToken)
    {
        return await dbContext.Tags
            .AsNoTracking()
            .Where(tag => tag.UserId == userId)
            .OrderBy(tag => tag.Name)
            .Select(tag => new TagDto(tag.Name, tag.PromptTags.Count))
            .ToListAsync(cancellationToken);
    }

    private async Task<Prompt?> FindPromptAsync(Guid userId, Guid promptId, CancellationToken cancellationToken)
    {
        return await dbContext.Prompts
            .Include(prompt => prompt.PromptTags)
            .ThenInclude(promptTag => promptTag.Tag)
            .SingleOrDefaultAsync(prompt => prompt.UserId == userId && prompt.Id == promptId, cancellationToken);
    }

    private async Task ReplaceTagsAsync(Guid userId, Prompt prompt, IReadOnlyList<string>? tagNames, CancellationToken cancellationToken)
    {
        prompt.PromptTags.Clear();
        var normalizedTags = (tagNames ?? [])
            .Select(tag => tag.Trim().ToLowerInvariant())
            .Where(tag => tag.Length is >= 2 and <= 40)
            .Distinct()
            .Order()
            .ToList();

        foreach (var tagName in normalizedTags)
        {
            var tag = await dbContext.Tags.SingleOrDefaultAsync(candidate => candidate.UserId == userId && candidate.Name == tagName, cancellationToken)
                ?? new Tag { UserId = userId, Name = tagName };

            prompt.PromptTags.Add(new PromptTag { Prompt = prompt, Tag = tag });
        }
    }

    private static PromptDto ToDto(Prompt prompt)
    {
        return new PromptDto(
            prompt.Id,
            prompt.Title,
            prompt.Description,
            prompt.Content,
            prompt.Category,
            prompt.PromptTags.OrderBy(promptTag => promptTag.Tag.Name).Select(promptTag => promptTag.Tag.Name).ToList(),
            prompt.IsFavorite,
            prompt.CreatedAt,
            prompt.UpdatedAt);
    }

    private static string? NormalizeOptional(string? value)
    {
        return string.IsNullOrWhiteSpace(value) ? null : value.Trim();
    }
}
