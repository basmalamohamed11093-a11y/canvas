
namespace CanvasBid.Models;
public enum UserRole
{
    Admin,
    Artist,
    Buyer
}

public enum ArtworkStatus
{
    Active,
    Sold,
    Expired,
    Approved,
    Rejected,
    Pending
}

public enum ArtistStatus
{
    Active,
    Suspended,
    Banned,
    PendingVerification
}

public enum NotificationType
{
    Information,
    Warning,
    Success,
    Error,
    AuctionUpdate,
    BidPlaced,
    BidWon,
    BidLost
}
