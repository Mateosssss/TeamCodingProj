using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ProjektZespołówka.Models;

namespace ProjektZespołówka.DTOs
{
    public class UserDtoLogin
    {
        public string Email { get; set; } = null!;
        public string Password { get; set; } = null!;
        public required DeviceType DeviceType { get; set; }
    }
}