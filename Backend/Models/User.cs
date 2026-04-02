using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Identity;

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

        public ICollection<Session> Sessions { get; set; } = new List<Session>();

        public ICollection<Project> ManagedProjects { get; set; } = new List<Project>();
        public ICollection<Project> InvestedProjects { get; set; } = new List<Project>();
        public ICollection<ServiceWorkerInProject> AssignedProjects { get; set; } = new List<ServiceWorkerInProject>();
        public ICollection<Outlet> ServedOutlets { get; set; } = new List<Outlet>();
        public ICollection<Measurments> Measurements { get; set; } = new List<Measurments>();
        public ICollection<WorkStages> AssignedStages { get; set; } = new List<WorkStages>();
        public ICollection<Comments> Comments { get; set; } = new List<Comments>();
        public ICollection<Addons> UploadedAddons { get; set; } = new List<Addons>();
    }
}