using System;

namespace ProjektZespołówka.DTOs
{
    public class SessionDto
    {
        public Guid SessionId { get; set; }
        public Guid UserId { get; set; }
        public string DeviceType { get; set; } = string.Empty;
        public string? Token { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime ExpiresAt { get; set; }
    }
}
