using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ProjektZespołówka.Models
{
    public class OutletStages
    {
        public Guid WorkStageId { get; set; }
        public Guid OutletId { get; set; }

        public WorkStages WorkStage { get; set; } = null!;
        public Outlet Outlet { get; set; } = null!;
    }
}