using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ProjektZespołówka.DTOs
{
    public class UserDtoLogin
    {
        public string Email { get; set; } = null!;
        public string Password { get; set; } = null!;
        public string DeviceType { get; set; } = null!;
    }
}