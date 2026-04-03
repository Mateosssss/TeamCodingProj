using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Identity;

using System.Text.Json.Serialization;
namespace ProjektZespołówka.Models
{
    public class User : IdentityUser<Guid>
    {
        // Pól Id, email, passwordHash JUŻ TU NIE WPISUJEMY - są w IdentityUser
        public string Name_Surname { get; set; } = string.Empty;
        public Helpers.UserRole role { get; set; }
        public DateTime createdAt { get; set; } = DateTime.UtcNow;

        public string? RefreshToken { get; set; }
        public DateTime? RefreshTokenExpiryTime { get; set; }

<<<<<<< HEAD
        [JsonIgnore]
        public ICollection<Session> Sessions { get; set; }
=======
        public ICollection<Session> Sessions { get; set; } = new List<Session>();
>>>>>>> 3d30d5fe4c9359468ffc0402b8947729f363d6a6

        [JsonIgnore]
        public ICollection<Project> ManagedProjects { get; set; } = new List<Project>();
        [JsonIgnore]
        public ICollection<Project> InvestedProjects { get; set; } = new List<Project>();
        [JsonIgnore]
        public ICollection<ServiceWorkerInProject> AssignedProjects { get; set; } = new List<ServiceWorkerInProject>();
        [JsonIgnore]
        public ICollection<Outlet> ServedOutlets { get; set; } = new List<Outlet>();
        [JsonIgnore]
        public ICollection<Measurments> Measurements { get; set; } = new List<Measurments>();
        [JsonIgnore]
        public ICollection<WorkStages> AssignedStages { get; set; } = new List<WorkStages>();
        [JsonIgnore]
        public ICollection<Comments> Comments { get; set; } = new List<Comments>();
        [JsonIgnore]
        public ICollection<Addons> UploadedAddons { get; set; } = new List<Addons>();
    }
}