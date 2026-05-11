using CanvasBid.DTOS.BidDtos;

namespace CanvasBid.Services;

public interface IBidService
{
    Task<bool> PlaceBidAsync(CreateBidDto bidDto, int bidderId);
    Task<decimal> GetHighestBidAsync(int artworkId);
    Task<BidHistoryDto?> GetBidHistoryAsync(int artworkId);
}
