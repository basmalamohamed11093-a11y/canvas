using System.Collections.Generic;

namespace CanvasBid.DTOS.NotificationDtos
{
    public class NotificationListDto
    {
        public List<NotificationDto> Notifications { get; set; } = new();
    }
}
