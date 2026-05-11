using CanvasBid.DTOS.ArtworkDtos;
using CanvasBid.Models;
using CanvasBid.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace CanvasBid.Controllers;

[ApiController]
[Route("api/artworks")]
public class ArtworkController : ControllerBase
{
    private readonly IArtworkService _artworkService;

    public ArtworkController(IArtworkService artworkService)
    {
        _artworkService = artworkService;
    }

    [HttpGet]
    [AllowAnonymous]
    
    public async Task<IActionResult> BrowseArtworks()
    {
        var artworks = await _artworkService.GetAllArtworksAsync();
        return Ok(artworks);
    }

    [HttpGet("{id}")]
    [AllowAnonymous]
    public async Task<IActionResult> ViewArtworkDetails(int id)
    {
        var artwork = await _artworkService.GetArtworkByIdAsync(id);
        if (artwork == null)
        {
            return NotFound(new { message = "Artwork not found" });
        }

        return Ok(artwork);
    }

    [HttpPost]
    [Authorize(Roles = "Artist")]
    public async Task<IActionResult> CreateArtwork([FromBody] CreateArtworkDto dto)
    {
        var userId = GetUserId();
        if (userId == null)
        {
            return Unauthorized(new { message = "User not authenticated" });
        }

        try
        {
            var artwork = await _artworkService.CreateArtworkAsync(dto, userId.Value);
            return CreatedAtAction(nameof(ViewArtworkDetails), new { id = artwork.Id }, artwork);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Artist")]
    public async Task<IActionResult> UpdateArtwork(int id, [FromBody] UpdateArtworkDto dto)
    {
        var userId = GetUserId();
        if (userId == null)
        {
            return Unauthorized(new { message = "User not authenticated" });
        }

        var updated = await _artworkService.UpdateArtworkAsync(id, userId.Value, dto);
        if (!updated)
        {
            return NotFound(new { message = "Artwork not found" });
        }

        return Ok(new { message = "Artwork updated" });
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Artist")]
    public async Task<IActionResult> DeleteArtwork(int id)
    {
        var userId = GetUserId();
        if (userId == null)
        {
            return Unauthorized(new { message = "User not authenticated" });
        }

        var deleted = await _artworkService.DeleteArtworkAsync(id, userId.Value);
        if (!deleted)
        {
            return NotFound(new { message = "Artwork not found" });
        }

        return Ok(new { message = "Artwork deleted" });
    }

    [HttpGet("search")]
    [AllowAnonymous]
    public async Task<IActionResult> Search([FromQuery] string? artistName, [FromQuery] string? category, [FromQuery] string? tags)
    {
        var results = await _artworkService.SearchArtworksAsync(artistName, category, tags);
        return Ok(results);
    }

    [HttpGet("pending")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> ListPendingArtworks()
    {
        var artworks = await _artworkService.GetPendingArtworksAsync();
        return Ok(artworks);
    }

    [HttpPost("{id}/approve")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> ApproveArtwork(int id)
    {
        var updated = await _artworkService.UpdateArtworkStatusAsync(id, ArtworkStatus.Approved);
        if (!updated)
        {
            return NotFound(new { message = "Artwork not found" });
        }

        return Ok(new { message = "Artwork approved" });
    }

    [HttpPost("{id}/reject")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> RejectArtwork(int id)
    {
        var updated = await _artworkService.UpdateArtworkStatusAsync(id, ArtworkStatus.Rejected);
        if (!updated)
        {
            return NotFound(new { message = "Artwork not found" });
        }

        return Ok(new { message = "Artwork rejected" });
    }

    [HttpPost("{id}/extend")]
    [Authorize(Roles = "Artist")]
    public async Task<IActionResult> ExtendAuctionEndTime(int id, [FromBody] DateTime newEndTime)
    {
        var userId = GetUserId();
        if (userId == null)
        {
            return Unauthorized(new { message = "User not authenticated" });
        }

        var extended = await _artworkService.ExtendAuctionEndTimeAsync(id, userId.Value, newEndTime);
        if (!extended)
        {
            return BadRequest(new { message = "Unable to extend auction" });
        }

        return Ok(new { message = "Auction end time updated" });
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
