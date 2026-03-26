using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;

namespace ProjektZespołówka.Models
{
    public class RoomStages
    {
        public Guid WorkStageId { get; set; }
        public Guid RoomId { get; set; }

        public WorkStages WorkStage { get; set; } = null!;
        public Room Room { get; set; } = null!;
    }
}