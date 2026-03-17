using System;
using ProjektZespołówka.Models;

namespace ProjektZespołówka.DTOs
{
    public class SessionDto
    {
        public Guid SessionId { get; set; }
        public Guid UserId { get; set; }
        public DeviceType DeviceType { get; set; }
        public string? RefreshToken { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime ExpiresAt { get; set; }
    }
}
