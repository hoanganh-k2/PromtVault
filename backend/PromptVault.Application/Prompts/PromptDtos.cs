using System.ComponentModel.DataAnnotations;

namespace PromptVault.Application.Prompts;

public sealed record PromptDto(
    Guid Id,
    string Title,
    string? Description,
    string Content,
    string Category,
    IReadOnlyList<string> Tags,
    bool IsFavorite,
    DateTime CreatedAt,
    DateTime UpdatedAt);

public sealed record PromptSummaryDto(
    Guid Id,
    string Title,
    string? Description,
    string Category,
    IReadOnlyList<string> Tags,
    bool IsFavorite,
    DateTime CreatedAt,
    DateTime UpdatedAt);

public sealed record PromptQuery(
    string? Search,
    string? Tag,
    bool? Favorite);

public sealed record UpsertPromptRequest(
    [Required, MinLength(2), MaxLength(140)] string Title,
    [MaxLength(500)] string? Description,
    [Required, MinLength(5)] string Content,
    [Required, MinLength(2), MaxLength(80)] string Category,
    IReadOnlyList<string>? Tags,
    bool IsFavorite);

public sealed record TagDto(string Name, int PromptCount);
