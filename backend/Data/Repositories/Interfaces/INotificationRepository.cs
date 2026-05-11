namespace CanvasBid.Data.Repositories;
using CanvasBid.Models;

public interface INotificationRepository : IRepository<Notification>
{
    Task<IEnumerable<Notification>> GetUnreadByUserIdAsync(int userId);
    Task<IEnumerable<Notification>> GetAllByUserIdAsync(int userId);
    Task MarkAsReadAsync(int notificationId);
    Task MarkAllAsReadAsync(int userId);
}
