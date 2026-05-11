namespace CanvasBid.DTOS.AdminDtos
{
    public class AdminApprovalDto
    {
        public int ArtistId { get; set; }
        public string Status { get; set; } = string.Empty;
        public string? Reason { get; set; }
    }
}
