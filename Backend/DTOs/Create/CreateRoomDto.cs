using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ProjektZespołówka.DTOs.Create
{
    public class CreateRoomDto
    {
        public Guid LevelId { get; set; }
        public string Number { get; set; }
        public string? TechnicalName { get; set; } 
        public string? TechnicalCode { get; set; } 
        public int OutletCount { get; set; }
        public string? CoordinatesOnPlan { get;set; } 
        public string? Documentation { get; set; } 
        public string? InstallationWorkDescription { get; set; }
        public IFormFile? RoomPhoto { get; set; }
    }
}