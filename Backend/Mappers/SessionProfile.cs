using AutoMapper;
using ProjektZespołówka.Models;
using ProjektZespołówka.DTOs;
using ProjektZespołówka.DTOs.Create;

namespace ProjektZespołówka.Mappers
{
    public class SessionProfile : Profile
    {
        public SessionProfile()
        {
            CreateMap<Session, SessionDto>();
            CreateMap<CreateSessionDto, Session>();
        }
    }
}
