using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using static ProjektZespołówka.Models.Helpers;

namespace ProjektZespołówka.DTOs
{
    public class OutletDto
    {
        public Guid Id { get; set; }
        public Guid RoomId { get; set; }
        public Guid ServedById { get; set; }
        public string? TechnicalName { get; set; }
        public int OutletCount { get; set; }
        public OutletType Type { get; set; }
        public string? NearPhotoUrl { get; set; }
        public string? FarPhotoUrl { get; set; }
        public string? Documentation { get; set; }
        public OutletStatus Status { get; set; }
        public DateTime InstallationDate { get; set; }
    }
}