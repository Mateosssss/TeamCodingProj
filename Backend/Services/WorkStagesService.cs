using System;
using System.Threading.Tasks;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using ProjektZespołówka.Data;
using ProjektZespołówka.DTOs;
using ProjektZespołówka.DTOs.Create;
using ProjektZespołówka.Models;
using ProjektZespołówka.Services.Interfaces;

namespace ProjektZespołówka.Services
{
    public class WorkStagesService : GenericService<WorkStages, WorkStagesDto, CreateWorkStagesDto>, IWorkStagesService
    {
        AppDbContext _context;
        IMapper _mapper;
        public WorkStagesService(AppDbContext context, IMapper mapper) : base(context, mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task Delete(Guid id)
        {
            var roomStages = _context.RoomsStages.Where(rs => rs.WorkStageId == id);
            _context.RoomsStages.RemoveRange(roomStages);

            var outletStages = _context.OutletsStages.Where(os => os.WorkStageId == id);
            _context.OutletsStages.RemoveRange(outletStages);
            var stage = await _context.WorkStages.FirstAsync(x => x.Id == id);
            _context.WorkStages.Remove(stage);
            await _context.SaveChangesAsync();
        }
    }
}
