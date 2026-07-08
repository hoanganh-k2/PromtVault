using Microsoft.EntityFrameworkCore;
using PromptVault.Domain.Entities;

namespace PromptVault.Infrastructure.Data;

public sealed class PromptVaultDbContext(DbContextOptions<PromptVaultDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<Prompt> Prompts => Set<Prompt>();
    public DbSet<Tag> Tags => Set<Tag>();
    public DbSet<PromptTag> PromptTags => Set<PromptTag>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>(entity =>
        {
            entity.HasIndex(user => user.Email).IsUnique();
            entity.Property(user => user.Email).HasMaxLength(256).IsRequired();
            entity.Property(user => user.DisplayName).HasMaxLength(80).IsRequired();
            entity.Property(user => user.PasswordHash).IsRequired();
        });

        modelBuilder.Entity<Prompt>(entity =>
        {
            entity.HasIndex(prompt => new { prompt.UserId, prompt.UpdatedAt });
            entity.Property(prompt => prompt.Title).HasMaxLength(140).IsRequired();
            entity.Property(prompt => prompt.Description).HasMaxLength(500);
            entity.Property(prompt => prompt.Content).IsRequired();
            entity.Property(prompt => prompt.Category).HasMaxLength(80).IsRequired();
            entity.HasOne(prompt => prompt.User)
                .WithMany(user => user.Prompts)
                .HasForeignKey(prompt => prompt.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<Tag>(entity =>
        {
            entity.HasIndex(tag => new { tag.UserId, tag.Name }).IsUnique();
            entity.Property(tag => tag.Name).HasMaxLength(40).IsRequired();
            entity.HasOne(tag => tag.User)
                .WithMany()
                .HasForeignKey(tag => tag.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<PromptTag>(entity =>
        {
            entity.HasKey(promptTag => new { promptTag.PromptId, promptTag.TagId });
            entity.HasOne(promptTag => promptTag.Prompt)
                .WithMany(prompt => prompt.PromptTags)
                .HasForeignKey(promptTag => promptTag.PromptId)
                .OnDelete(DeleteBehavior.Cascade);
            entity.HasOne(promptTag => promptTag.Tag)
                .WithMany(tag => tag.PromptTags)
                .HasForeignKey(promptTag => promptTag.TagId)
                .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
