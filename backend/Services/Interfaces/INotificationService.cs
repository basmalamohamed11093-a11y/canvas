using CanvasBid.DTOS.NotificationDtos;

namespace CanvasBid.Services;

public interface INotificationService
{
    Task<bool> SendNotificationAsync(int userId, string message);
    Task<IEnumerable<NotificationDto>> GetUserNotificationsAsync(int userId);
    Task<bool> MarkAsReadAsync(int notificationId, int userId);
    Task<bool> DeleteNotificationAsync(int notificationId, int userId);
}
