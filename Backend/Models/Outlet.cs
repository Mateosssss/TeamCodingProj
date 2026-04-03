using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Azure.Storage.Blobs.Models;
using static ProjektZespołówka.Models.Helpers;

using System.Text.Json.Serialization;
namespace ProjektZespołówka.Models
{
    public class Outlet
    {
        public Guid Id { get; set; }
        public Guid RoomId { get; set; }
        public Guid ServedById { get; set; }
        public string? TechnicalName { get; set; }
        public int OutletCount { get; set; }
        public OutletType Type { get; set; }
        public string? EndDeviceDescription { get; set; }
        public string? NearPhotoId { get; set; }
        public string? FarPhotoId { get; set; }
        public string? Documentation { get; set; }
        public OutletStatus Status { get; set; }
        public DateTime InstallationDate { get; set; }

        [JsonIgnore]
        public Room Room { get; set; } = null!;
        [JsonIgnore]
        public User ServedBy { get; set; } = null!;
        public string? NearPhotoUrl { get; set; }
        public string? FarPhotoUrl { get; set; }
        [JsonIgnore]
        public ICollection<Measurments> Measurements { get; set; } = new List<Measurments>();
        [JsonIgnore]
        public ICollection<OutletStages> WorkStages { get; set; } = new List<OutletStages>();
    }
}