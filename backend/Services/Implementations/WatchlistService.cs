using AutoMapper;
using CanvasBid.Data.Repositories;
using CanvasBid.DTOS.WatchlistDtos;
using CanvasBid.Models;

namespace CanvasBid.Services;

public class WatchlistService : IWatchlistService
{
    private readonly IWatchlistItemRepository _watchlistRepository;
    private readonly IArtworkRepository _artworkRepository;
    private readonly IMapper _mapper;

    public WatchlistService(
        IWatchlistItemRepository watchlistRepository,
        IArtworkRepository artworkRepository,
        IMapper mapper)
    {
        _watchlistRepository = watchlistRepository;
        _artworkRepository = artworkRepository;
        _mapper = mapper;
    }

    public async Task<IEnumerable<WatchlistItemDto>> GetUserWatchlistAsync(int userId)
    {
        var items = await _watchlistRepository.GetByUserIdAsync(userId);
        return _mapper.Map<IEnumerable<WatchlistItemDto>>(items);
    }

    public async Task<bool> AddToWatchlistAsync(CreateWatchlistDto dto, int userId)
    {
        var artwork = await _artworkRepository.GetByIdAsync(dto.ArtworkId);
        if (artwork == null)
        {
            return false;
        }

        var existing = await _watchlistRepository.GetByUserAndArtworkAsync(userId, dto.ArtworkId);
        if (existing != null)
        {
            return true;
        }

        var watchlistItem = new Watchlist
        {
            UserId = userId,
            ArtworkId = dto.ArtworkId,
            NotifyOnNewBid = dto.NotifyOnNewBid,
            NotifyOnAuctionEnding = dto.NotifyOnAuctionEnding,
            AddedAt = DateTime.UtcNow
        };

        await _watchlistRepository.AddAsync(watchlistItem);
        await _watchlistRepository.SaveChangesAsync();
        return true;
    }

    public async Task<bool> RemoveFromWatchlistAsync(int userId, int artworkId)
    {
        var existing = await _watchlistRepository.GetByUserAndArtworkAsync(userId, artworkId);
        if (existing == null)
        {
            return false;
        }

        _watchlistRepository.Delete(existing);
        await _watchlistRepository.SaveChangesAsync();
        return true;
    }
}
