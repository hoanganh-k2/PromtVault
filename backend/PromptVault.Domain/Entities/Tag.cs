namespace PromptVault.Domain.Entities;

public sealed class Tag
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public User User { get; set; } = null!;
    public string Name { get; set; } = string.Empty;
    public ICollection<PromptTag> PromptTags { get; set; } = new List<PromptTag>();
}
