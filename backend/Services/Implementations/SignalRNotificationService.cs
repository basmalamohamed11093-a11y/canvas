using CanvasBid.SignalR;
using Microsoft.AspNetCore.SignalR;

namespace CanvasBid.Services.Implementations;

public class SignalRNotificationService
{
    private readonly IHubContext<AuctionHub> _hubContext;

    public SignalRNotificationService(IHubContext<AuctionHub> hubContext)
    {
        _hubContext = hubContext;
    }

    public async Task SendBidUpdateAsync(int artworkId, decimal newBidAmount, string bidderName)
    {
        await _hubContext.Clients.Group($"auction_{artworkId}")
            .SendAsync("ReceiveNewBid", new { ArtworkId = artworkId, Amount = newBidAmount, Bidder = bidderName });
    }

    public async Task SendAuctionEndNotificationAsync(int artworkId, string winnerName)
    {
        await _hubContext.Clients.Group($"auction_{artworkId}")
            .SendAsync("AuctionEnded", new { ArtworkId = artworkId, Winner = winnerName });
    }
}
