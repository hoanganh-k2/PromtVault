using PromptVault.Application.Common;

namespace PromptVault.Application.Prompts;

public interface IPromptService
{
    Task<IReadOnlyList<PromptSummaryDto>> GetPromptsAsync(Guid userId, PromptQuery query, CancellationToken cancellationToken);
    Task<ServiceResult<PromptDto>> GetPromptAsync(Guid userId, Guid promptId, CancellationToken cancellationToken);
    Task<ServiceResult<PromptDto>> CreatePromptAsync(Guid userId, UpsertPromptRequest request, CancellationToken cancellationToken);
    Task<ServiceResult<PromptDto>> UpdatePromptAsync(Guid userId, Guid promptId, UpsertPromptRequest request, CancellationToken cancellationToken);
    Task<ServiceResult<bool>> DeletePromptAsync(Guid userId, Guid promptId, CancellationToken cancellationToken);
    Task<IReadOnlyList<TagDto>> GetTagsAsync(Guid userId, CancellationToken cancellationToken);
}
