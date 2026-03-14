using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ProjektZespołówka.DTOs;
using ProjektZespołówka.DTOs.Create;
using ProjektZespołówka.Services.Interfaces;
using ProjektZespołówka.Models;

namespace Backend.Services.Interfaces
{
    public interface ISessionService : IGenericService<Session, SessionDto, CreateSessionDto>
    {

    }
}