namespace CanvasBid.DTOS.WatchlistDtos
{
    public class WatchlistItemDto
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public int ArtworkId { get; set; }
        public string ArtworkTitle { get; set; } = string.Empty;
        public DateTime AddedAt { get; set; }
        public bool NotifyOnNewBid { get; set; }
        public bool NotifyOnAuctionEnding { get; set; }
    }
}
