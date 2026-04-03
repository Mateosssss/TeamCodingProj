using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ProjektZespołówka.DTOs
{
    public class NetworkRackDto
    {
        public Guid Id { get; set; }
        public Guid ProjectId { get; set; }
        public string? Model { get; set; }
        public string? Size { get; set; }
        public string? Location { get; set; }
        public string? FrontViewImageId { get; set; }
        public string? SideViewImageId { get; set; }
        public string? RearViewImageId { get; set; }
        public DateTime InstallationDate { get; set; }
    }
}