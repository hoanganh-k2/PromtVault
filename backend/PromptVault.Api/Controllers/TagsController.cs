using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PromptVault.Api.Extensions;
using PromptVault.Application.Prompts;

namespace PromptVault.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/tags")]
public sealed class TagsController(IPromptService promptService) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<TagDto>>> GetTags(CancellationToken cancellationToken)
    {
        return Ok(await promptService.GetTagsAsync(User.GetUserId(), cancellationToken));
    }
}
