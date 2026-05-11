using CanvasBid.DTOS.WatchlistDtos;

namespace CanvasBid.Services;

public interface IWatchlistService
{
    Task<IEnumerable<WatchlistItemDto>> GetUserWatchlistAsync(int userId);
    Task<bool> AddToWatchlistAsync(CreateWatchlistDto dto, int userId);
    Task<bool> RemoveFromWatchlistAsync(int userId, int artworkId);
}
