namespace CanvasBid.DTOS.BidDtos
{
    public class BidDto
    {
        public int Id { get; set; }
        public int ArtworkId { get; set; }
        public int BidderId { get; set; }
        public string BidderName { get; set; } = string.Empty;
        public decimal Amount { get; set; }
        public DateTime BiddingTime { get; set; }
        public bool IsOutbid { get; set; }
    }
}
