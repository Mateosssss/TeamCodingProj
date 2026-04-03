using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using System.Text.Json.Serialization;
namespace ProjektZespołówka.Models
{
    public class Project
    {
        public Guid Id { get; set; }
        public string Title { get; set; } = null!;
        public string Description { get; set; } = null!;
        public string ContactPhone { get; set; } = null!;
        public string ContactEmail { get; set; } = null!;
        public string Address { get; set; } = null!;
        public string City { get; set; } = null!;
        public string Client { get; set; } = null!;
        public Helpers.ProjectStatus Status { get; set; } = Helpers.ProjectStatus.Planned;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public Guid ManagerId { get; set; }
        public Guid InvestorId { get; set; }
        public Guid LocationId { get; set; }

        // Właściwości nawigacyjne
        [JsonIgnore]
        public User Manager { get; set; } = null!;
        [JsonIgnore]
        public User Investor { get; set; } = null!;
        [JsonIgnore]
        public Localization Location { get; set; } = null!;

        [JsonIgnore]
        public ICollection<ServiceWorkerInProject> ServiceWorkers { get; set; } = new List<ServiceWorkerInProject>();
        [JsonIgnore]
        public ICollection<Levels> Levels { get; set; } = new List<Levels>();
        [JsonIgnore]
        public ICollection<NetworkRack> NetworkRacks { get; set; } = new List<NetworkRack>();
        [JsonIgnore]
        public ICollection<WorkStages> WorkStages { get; set; } = new List<WorkStages>();
        [JsonIgnore]
        public ICollection<ExecutiveDocuments> ExecutiveDocuments { get; set; } = new List<ExecutiveDocuments>();
    }
}