using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ProjektZespołówka.Models
{
    public class Helpers
    {
        public enum UserRole
        {
            ServiceWorker,
            Manager,
            Technician, //Wykonawca
            Investor,
            Admin
        }
        public enum ProjectStatus
        {
            Planned,
            InProgress,
            Completed,
            OnHold,
            Cancelled,
            Accepted
        }
        public enum OutletType
        {
            Electrical,
            Data,
            Telephone,
            Other
        }
        public enum CertificationStatus
        {
            Pending,
            Approved,
            Rejected
        }
        public enum OutletStatus
        {
            Active,
            Inactive,
            UnderMaintenance
        }
        public enum MeasurementType
        {
            Correct,
            Incorrect,
            With_Error_Margin
        }
        public enum WorkStatus
        {
            NotStarted,
            InProgress,
            ReadyForVerification,
            ReadyForAcceptance,
            Completed,
            RequiresCorrections,
            Delayed
        }
        public enum EntityType
        {
            Outlet,
            Room,
            Floor,
            Stage,
            Project
        }
        public enum CommentStatus
        {
            Open,
            InProgress,
            Closed
        }
    }
}