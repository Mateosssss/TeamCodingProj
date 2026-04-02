using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ProjektZespołówka.Models
{
    public class Room
    {
        public Guid Id { get; set; }
        public Guid LevelId { get; set; }
        public string Number { get; set; }
        public string? TechnicalName { get; set; }
        public string? TechnicalCode { get; set; }
        public int OutletCount { get; set; }
        public string? CoordinatesOnPlan { get; set; }
        public string? Documentation { get; set; }
        public string? InstallationWorkDescription { get; set; } 
        public string? RoomPhotoId { get; set; }

        public Levels Level { get; set; } = null!;
        public ICollection<Outlet> Outlets { get; set; } = new List<Outlet>();
        public ICollection<RoomStages> WorkStages { get; set; } = new List<RoomStages>();
    }
}