using System.Collections.Generic;

namespace CanvasBid.DTOS.BidDtos
{
    public class BidHistoryDto
    {
        public int ArtworkId { get; set; }
        public string ArtworkTitle { get; set; } = string.Empty;
        public List<BidDto> Bids { get; set; } = new();
    }
}
