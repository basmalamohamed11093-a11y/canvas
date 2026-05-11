using CanvasBid.DTOS.ArtworkDtos;
using CanvasBid.Models;

namespace CanvasBid.Services;

public interface IArtworkService
{
    Task<ArtworkDto?> GetArtworkByIdAsync(int id);
    Task<IEnumerable<ArtworkDto>> GetAllArtworksAsync();
    Task<IEnumerable<ArtworkDto>> SearchArtworksAsync(string? artistName, string? category, string? tags);
    Task<ArtworkDto> CreateArtworkAsync(CreateArtworkDto createDto, int artistId);
    Task<bool> UpdateArtworkAsync(int artworkId, int artistId, UpdateArtworkDto updateDto);
    Task<bool> DeleteArtworkAsync(int artworkId, int artistId);
    Task<bool> ExtendAuctionEndTimeAsync(int artworkId, int artistId, DateTime newEndTime);
    Task<IEnumerable<ArtworkDto>> GetPendingArtworksAsync();
    Task<bool> UpdateArtworkStatusAsync(int artworkId, ArtworkStatus status);
}
