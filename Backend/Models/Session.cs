using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations.Schema;

namespace ProjektZespołówka.Models
{
    public class Session
    {
        public Guid SessionId { get; set; }

        [ForeignKey("User")]

        public Guid UserId { get; set; }
        public User User { get; set; } = null!;
        public DeviceType DeviceType { get; set; }
        public string? RefreshToken { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime ExpiresAt { get; set; }
        public DateTime? RevokedAt { get; set; }
    }
    public enum DeviceType
    {
        Web,
        Mobile,
        Desktop
    }
}