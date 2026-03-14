using System;

namespace ProjektZespołówka.DTOs.Create
{
    public class CreateSessionDto
    {
        public Guid UserId { get; set; }
        public string DeviceType { get; set; } = string.Empty;
        public string? Token { get; set; }
        public DateTime ExpiresAt { get; set; }
    }
}
