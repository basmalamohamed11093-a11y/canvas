namespace CanvasBid.DTOS.ArtworkDtos
{
public class AdminArtworkApprovalDto
{
    public int ArtworkId { get; set; }
    public string Status { get; set; } = string.Empty;
    public string? Reason { get; set; }
}
}
