using CanvasBid.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CanvasBid.Controllers;

[ApiController]
[Route("api/artists")]
public class ArtistController : ControllerBase
{
    private readonly IUserService _userService;

    public ArtistController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetArtistProfile(int id) => Ok();

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateArtistProfile(int id) => Ok();

    [HttpGet]
    public async Task<IActionResult> ListApprovedArtists() => Ok();

    [HttpGet("pending")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> ListPendingArtists() => Ok();
}
