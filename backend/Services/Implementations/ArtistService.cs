namespace CanvasBid.Services;

public class ArtistService : IArtistService
{
    public async Task<bool> ApproveArtistAsync(int artistId)
    {
        // TODO: Implement approval logic
        return await Task.FromResult(true);
    }

    public async Task<bool> RegisterArtistAsync(int userId)
    {
        // TODO: Implement registration logic
        return await Task.FromResult(true);
    }
}
