using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ProjektZespołówka.Models
{
    public class ExecutiveDocuments
    {
        public Guid Id { get; set; }
        public Guid ProjectId { get; set; }
        public string DocumentId { get; set; }
        public DateTime UploadedAt { get; set; }
        public string RecipientId { get; set; }

        public Project Project { get; set; } = null!;
    }
}