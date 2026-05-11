using System.ComponentModel.DataAnnotations;

namespace CanvasBid.DTOS.BidDtos
{
    public class CreateBidDto
    {
        [Required]
        public int ArtworkId { get; set; }

        [Required]
        [Range(10.0, (double)decimal.MaxValue, ErrorMessage = "Bid amount must be at least $10")]
        public decimal Amount { get; set; }
    }
}
