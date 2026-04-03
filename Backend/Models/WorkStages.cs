using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using System.Text.Json.Serialization;
namespace ProjektZespołówka.Models
{
    public class WorkStages
    {
        public Guid Id { get; set; }
        public Guid ProjectId { get; set; }
        public string? StageName { get; set; }
        public string? Description { get; set; }
        public Guid AssignedUserId { get; set; }
        public DateTime Deadline { get; set; }
        public Helpers.WorkStatus Status { get; set; }
        public DateTime? CompletedAt { get; set; }
        public DateTime? StartedAt { get; set; }

        [JsonIgnore]
        public Project Project { get; set; } = null!;
        [JsonIgnore]
        public User AssignedUser { get; set; } = null!;
        [JsonIgnore]
        public ICollection<RoomStages> RoomStages { get; set; } = new List<RoomStages>();
        [JsonIgnore]
        public ICollection<OutletStages> OutletStages { get; set; } = new List<OutletStages>();
    }
}