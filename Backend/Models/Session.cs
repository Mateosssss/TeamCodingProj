using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;

namespace ProjektZespołówka.Models
{
    public class Session
    {
        public Guid SessionId { get; set; }

        [ForeignKey("User")]

        public Guid UserId { get; set; }
        public User User { get; set; }
        public DeviceType DeviceType { get; set; }
        public string RefreshToken { get; set; }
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