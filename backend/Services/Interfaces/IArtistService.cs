namespace CanvasBid.Services;

public interface IArtistService
{
    Task<bool> RegisterArtistAsync(int userId);
    Task<bool> ApproveArtistAsync(int artistId);
}
