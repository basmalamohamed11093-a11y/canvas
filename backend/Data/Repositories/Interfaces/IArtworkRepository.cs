using CanvasBid.Models;
namespace CanvasBid.Data.Repositories;
public interface IArtworkRepository : IRepository<Artwork>
{
    Task<IEnumerable<Artwork>> artworksByArtistIdAsync(int artistId);
     Task<IEnumerable<Artwork>> GetArtworksByCategoryAsync(string category);
   Task <IEnumerable<Artwork>> GetActiveAuctionsAsync();
    Task<IEnumerable<Artwork>> GetArtworksByPriceRangeAsync(decimal minPrice, decimal maxPrice);
     Task<IEnumerable<Artwork>> SearchByTitleAsync(String title);
    Task<Artwork?> GetByIdWithDetailsAsync(int id);
    Task<IEnumerable<Artwork>> GetEndedAuctionsAsync();
    Task<IEnumerable<Artwork>> GetPendingApprovalAsync();
    Task<IEnumerable<Artwork>> GetWithBidsAsync(int artworkId);
    Task<IEnumerable<Artwork>> SearchByCategoryAsync(string category);
    Task<IEnumerable<Artwork>> SearchAsync(string? artistName, string? category, string? tags);
}
