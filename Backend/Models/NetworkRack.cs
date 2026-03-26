using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ProjektZespołówka.Models
{
    public class NetworkRack
    {
        public Guid Id { get; set; }
        public Guid ProjectId { get; set; }
        public string? Model { get; set; }
        public string? Size { get; set; }
        public string? Location { get; set; }
        public string? FrontViewImageId { get; set; } //Guid
        public string? SideViewImageId { get; set; } //Guid
        public string? RearViewImageId { get; set; } //Guid
        public DateTime InstallationDate { get; set; }

        public Project Project { get; set; } = null!;
        public ICollection<RackPanel> Panels { get; set; } = new List<RackPanel>(); 
    }
}