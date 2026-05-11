namespace CanvasBid.DTOS.AdminDtos
{
    public class AdminStatsDto
    {
        public int TotalUsers { get; set; }
        public int TotalArtists { get; set; }
        public int TotalBuyers { get; set; }
        public int TotalArtworks { get; set; }
        public int TotalBids { get; set; }
        public int TotalWatchlistItems { get; set; }
        public int TotalNotifications { get; set; }
        public int PendingArtistApprovals { get; set; }
    }
}
