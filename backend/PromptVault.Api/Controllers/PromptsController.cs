using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PromptVault.Api.Extensions;
using PromptVault.Application.Prompts;

namespace PromptVault.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/prompts")]
public sealed class PromptsController(IPromptService promptService) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<PromptSummaryDto>>> GetPrompts(
        [FromQuery] string? search,
        [FromQuery] string? tag,
        [FromQuery] bool? favorite,
        CancellationToken cancellationToken)
    {
        var prompts = await promptService.GetPromptsAsync(User.GetUserId(), new PromptQuery(search, tag, favorite), cancellationToken);
        return Ok(prompts);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<PromptDto>> GetPrompt(Guid id, CancellationToken cancellationToken)
    {
        var result = await promptService.GetPromptAsync(User.GetUserId(), id, cancellationToken);
        return result.Succeeded ? Ok(result.Value) : NotFound(new { message = result.Error });
    }

    [HttpPost]
    public async Task<ActionResult<PromptDto>> CreatePrompt(UpsertPromptRequest request, CancellationToken cancellationToken)
    {
        var result = await promptService.CreatePromptAsync(User.GetUserId(), request, cancellationToken);
        return CreatedAtAction(nameof(GetPrompt), new { id = result.Value!.Id }, result.Value);
    }

    [HttpPut("{id:guid}")]
    public async Task<ActionResult<PromptDto>> UpdatePrompt(Guid id, UpsertPromptRequest request, CancellationToken cancellationToken)
    {
        var result = await promptService.UpdatePromptAsync(User.GetUserId(), id, request, cancellationToken);
        return result.Succeeded ? Ok(result.Value) : NotFound(new { message = result.Error });
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> DeletePrompt(Guid id, CancellationToken cancellationToken)
    {
        var result = await promptService.DeletePromptAsync(User.GetUserId(), id, cancellationToken);
        return result.Succeeded ? NoContent() : NotFound(new { message = result.Error });
    }
}
