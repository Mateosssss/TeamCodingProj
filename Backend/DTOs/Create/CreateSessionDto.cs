using System;
using ProjektZespołówka.Models;

namespace ProjektZespołówka.DTOs.Create
{
    public class CreateSessionDto
    {
        public Guid UserId { get; set; }
        public User User { get; set; }
        public DeviceType DeviceType { get; set; }
        public string? RefreshToken { get; set; }
        public DateTime ExpiresAt { get; set; }
    }
}
