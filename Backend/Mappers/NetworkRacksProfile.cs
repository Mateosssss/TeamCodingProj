using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AutoMapper;
using ProjektZespołówka.DTOs;
using ProjektZespołówka.DTOs.Create;
using ProjektZespołówka.Models;

namespace ProjektZespołówka.Mappers
{
    public class NetworkRacksProfile : Profile
    {
        public NetworkRacksProfile()
        {
            CreateMap<NetworkRack, NetworkRackDto>();
            CreateMap<CreateNetworkRackDto, NetworkRack>();
        }
    }
}