using Microsoft.AspNetCore.Identity;

namespace RentHubPro.Data.Entities;

public class ApplicationUser : IdentityUser
{
    public string FullName { get; set; } = string.Empty;

    [System.ComponentModel.DataAnnotations.StringLength(100)]
    public string? DisplayName { get; set; }

    [System.ComponentModel.DataAnnotations.StringLength(400)]
    public string? AvatarPath { get; set; }

    public LandlordEntityType EntityType { get; set; } = LandlordEntityType.Individual;

    [System.ComponentModel.DataAnnotations.StringLength(200)]
    public string? OrganizationName { get; set; }

    [System.ComponentModel.DataAnnotations.StringLength(20)]
    public string? Unp { get; set; }

    [System.ComponentModel.DataAnnotations.StringLength(20)]
    public string? RegistrationNumber { get; set; }

    [System.ComponentModel.DataAnnotations.StringLength(300)]
    public string? LegalAddress { get; set; }

    public AppTheme Theme { get; set; } = AppTheme.Light;

    public bool IsBlocked { get; set; }

    [System.ComponentModel.DataAnnotations.StringLength(500)]
    public string? BlockReason { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public string ShownName => string.IsNullOrWhiteSpace(DisplayName) ? FullName : DisplayName!;

    public ICollection<Premise> Premises { get; set; } = new List<Premise>();
    public ICollection<Contract> Contracts { get; set; } = new List<Contract>();
}
