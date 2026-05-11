using CanvasBid.Data;
using CanvasBid.Models;
using Microsoft.EntityFrameworkCore;

namespace CanvasBid.Data.Repositories;

public class WatchlistItemRepository : Repository<Watchlist>, IWatchlistItemRepository
{
    public WatchlistItemRepository(CanvasBidDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<Watchlist>> GetByArtworkIdAsync(int artworkId)
    {
        return await _dbSet
            .Where(w => w.ArtworkId == artworkId)
            .Include(w => w.user)
            .ToListAsync();
    }

    public async Task<Watchlist?> GetByUserAndArtworkAsync(int userId, int artworkId)
    {
        return await _dbSet
            .FirstOrDefaultAsync(w => w.UserId == userId && w.ArtworkId == artworkId);
    }

    public async Task<IEnumerable<Watchlist>> GetByUserIdAsync(int userId)
    {
        return await _dbSet
            .Where(w => w.UserId == userId)
            .Include(w => w.artwork)
            .OrderByDescending(w => w.AddedAt)
            .ToListAsync();
    }
}
