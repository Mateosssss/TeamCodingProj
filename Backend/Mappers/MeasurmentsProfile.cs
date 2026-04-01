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
    public class MeasurmentsProfile : Profile
    {
        public MeasurmentsProfile()
        {
            CreateMap<Measurments, MeasurmentsDto>();
            CreateMap<CreateMeasurmentsDto, Measurments>();
        }
    }
}