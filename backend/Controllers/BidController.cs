using CanvasBid.DTOS.BidDtos;
using CanvasBid.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace CanvasBid.Controllers;

[ApiController]
[Route("api/bids")]
public class BidController : ControllerBase
{
    private readonly IBidService _bidService;

    public BidController(IBidService bidService)
    {
        _bidService = bidService;
    }

    [HttpPost]
    [Authorize(Roles = "Buyer")]
    public async Task<IActionResult> PlaceBid([FromBody] CreateBidDto dto)
    {
        var userId = GetUserId();
        if (userId == null)
        {
            return Unauthorized(new { message = "User not authenticated" });
        }

        var placed = await _bidService.PlaceBidAsync(dto, userId.Value);
        if (!placed)
        {
            return BadRequest(new { message = "Bid rejected" });
        }

        return Ok(new { message = "Bid placed" });
    }

    [HttpGet("artwork/{artworkId}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetBidHistory(int artworkId)
    {
        var history = await _bidService.GetBidHistoryAsync(artworkId);
        if (history == null)
        {
            return NotFound(new { message = "Artwork not found" });
        }

        return Ok(history);
    }

    [HttpGet("highest/{artworkId}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetHighestBid(int artworkId)
    {
        var highest = await _bidService.GetHighestBidAsync(artworkId);
        return Ok(new { artworkId, highestBid = highest });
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
