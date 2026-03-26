using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using static ProjektZespołówka.Models.Helpers;
namespace ProjektZespołówka.Models
{
    public class Measurments
    {
        public Guid Id { get; set; }
        public Guid OutletId { get; set; }
        public Guid ServiceWorkerId { get; set; }
        public string AttachmentId { get; set; } //Guid
        public MeasurementType Type { get; set; }
        public string? TechnicalDetails { get; set; }
        public DateTime MeasuredAt { get; set; }
        public CertificationStatus Certification { get; set; }

        public Outlet Outlet { get; set; } = null!;
        public User ServiceWorker { get; set; } = null!;
    }
}