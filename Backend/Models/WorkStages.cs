using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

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

        public Project Project { get; set; } = null!;
        public User AssignedUser { get; set; } = null!;
        public ICollection<RoomStages> RoomStages { get; set; } = new List<RoomStages>();    
        public ICollection<OutletStages> OutletStages { get; set; } = new List<OutletStages>();
    }
}