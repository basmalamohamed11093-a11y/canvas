using System.ComponentModel.DataAnnotations;

namespace CanvasBid.DTOS.ArtworkDtos
{
    public class CreateArtworkDto : IValidatableObject
    {
        [Required(ErrorMessage = "Title is required")]
        [StringLength(100, MinimumLength = 3, ErrorMessage = "Title must be between 3 and 100 characters")]
        public string Title { get; set; } = string.Empty;

        [Required(ErrorMessage = "Description is required")]
        [StringLength(1000, ErrorMessage = "Description cannot exceed 1000 characters")]
        public string Description { get; set; } = string.Empty;

        [Required(ErrorMessage = "Category is required")]
        public string Category { get; set; } = string.Empty;

        public string Tags { get; set; } = string.Empty;

        [Required(ErrorMessage = "Image URL is required")]
        [Url(ErrorMessage = "Invalid Image URL format")]
        public string ImageUrl { get; set; } = string.Empty;
        
        [Required]
        [Range(0.01, (double)decimal.MaxValue, ErrorMessage = "Initial price must be greater than 0")]
        public decimal InitialPrice { get; set; }

        [Range(0, (double)decimal.MaxValue, ErrorMessage = "Buy now price cannot be negative")]
        public decimal BuyNowPrice { get; set; }
        
        [Required]
        public DateTime AuctionStartTime { get; set; }

        [Required]
        public DateTime AuctionEndTime { get; set; }

        public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
        {
            if (AuctionEndTime <= AuctionStartTime)
            {
                yield return new ValidationResult(
                    "Auction end time must be after the start time.",
                    new[] { nameof(AuctionEndTime) }
                );
            }

            if (BuyNowPrice > 0 && BuyNowPrice <= InitialPrice)
            {
                yield return new ValidationResult(
                    "Buy Now price must be greater than the Initial Price.",
                    new[] { nameof(BuyNowPrice) }
                );
            }
        }
    }
}
