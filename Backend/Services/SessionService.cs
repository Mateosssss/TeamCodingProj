using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AutoMapper;
using Backend.Services.Interfaces;
using ProjektZespołówka.Data;
using ProjektZespołówka.DTOs;
using ProjektZespołówka.DTOs.Create;
using ProjektZespołówka.Models;
using ProjektZespołówka.Services;

namespace Backend.Services
{
    public class SessionService : GenericService<Session, SessionDto, CreateSessionDto>, ISessionService
    {
        public SessionService(AppDbContext context, IMapper mapper) : base(context, mapper)
        {
        }
    }
}