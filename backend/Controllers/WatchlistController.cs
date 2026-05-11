using CanvasBid.DTOS.WatchlistDtos;
using CanvasBid.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace CanvasBid.Controllers;

[ApiController]
[Route("api/watchlist")]
public class WatchlistController : ControllerBase
{
    private readonly IWatchlistService _watchlistService;

    public WatchlistController(IWatchlistService watchlistService)
    {
        _watchlistService = watchlistService;
    }

    [HttpGet]
    [Authorize(Roles = "Buyer")]
    public async Task<IActionResult> ViewWatchlist()
    {
        var userId = GetUserId();
        if (userId == null)
        {
            return Unauthorized(new { message = "User not authenticated" });
        }

        var items = await _watchlistService.GetUserWatchlistAsync(userId.Value);
        return Ok(items);
    }

    [HttpPost]
    [Authorize(Roles = "Buyer")]
    public async Task<IActionResult> AddToWatchlist([FromBody] CreateWatchlistDto dto)
    {
        var userId = GetUserId();
        if (userId == null)
        {
            return Unauthorized(new { message = "User not authenticated" });
        }

        var added = await _watchlistService.AddToWatchlistAsync(dto, userId.Value);
        if (!added)
        {
            return BadRequest(new { message = "Unable to add to watchlist" });
        }

        return Ok(new { message = "Added to watchlist" });
    }

    [HttpDelete("{artworkId}")]
    [Authorize(Roles = "Buyer")]
    public async Task<IActionResult> RemoveFromWatchlist(int artworkId)
    {
        var userId = GetUserId();
        if (userId == null)
        {
            return Unauthorized(new { message = "User not authenticated" });
        }

        var removed = await _watchlistService.RemoveFromWatchlistAsync(userId.Value, artworkId);
        if (!removed)
        {
            return NotFound(new { message = "Watchlist item not found" });
        }

        return Ok(new { message = "Removed from watchlist" });
    }

    private int? GetUserId()
    {
        var claim = User.FindFirst(ClaimTypes.NameIdentifier);
        if (claim == null)
        {
            return null;
        }

        return int.TryParse(claim.Value, out var userId) ? userId : null;
    }
}
