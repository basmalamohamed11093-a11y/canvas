namespace CanvasBid.Data.Repositories;
using CanvasBid.Models;

public interface IWatchlistItemRepository : IRepository<Watchlist>
{
    Task<IEnumerable<Watchlist>> GetByUserIdAsync(int userId);
    Task<IEnumerable<Watchlist>> GetByArtworkIdAsync(int artworkId);
    Task<Watchlist?> GetByUserAndArtworkAsync(int userId, int artworkId);
}
