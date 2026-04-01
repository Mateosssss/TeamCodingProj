using System;
using System.Threading.Tasks;
using AutoMapper;
using Backend.Services;
using Backend.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using ProjektZespołówka.Data;
using ProjektZespołówka.DTOs;
using ProjektZespołówka.DTOs.Create;
using ProjektZespołówka.Models;
using ProjektZespołówka.Services.Interfaces;

namespace ProjektZespołówka.Services
{
    public class OutletService : GenericService<Outlet, OutletDto, CreateOutletDto>, IOutletService
    {
        private readonly IBlobService _blobService;

        public OutletService(AppDbContext context, IMapper mapper, IBlobService blobService)
            : base(context, mapper)
        {
            _blobService = blobService;
        }
        public override async Task<OutletDto> CreateAsync(CreateOutletDto dto)
        {
            var outlet = _mapper.Map<Outlet>(dto);

            // najpierw zapis do DB żeby mieć ID
            _context.Outlets.Add(outlet);
            await _context.SaveChangesAsync();

            // 🔹 upload zdjęć
            if (dto.NearPhoto != null)
            {
                var nearPath = $"outlets/{outlet.Id}/near_{Guid.NewGuid()}{Path.GetExtension(dto.NearPhoto.FileName)}";

                await _blobService.UploadAsync(
                    dto.NearPhoto.OpenReadStream(),
                    nearPath,
                    dto.NearPhoto.ContentType
                );

                outlet.NearPhotoUrl = nearPath;
            }

            if (dto.FarPhoto != null)
            {
                var farPath = $"outlets/{outlet.Id}/far_{Guid.NewGuid()}{Path.GetExtension(dto.FarPhoto.FileName)}";

                await _blobService.UploadAsync(
                    dto.FarPhoto.OpenReadStream(),
                    farPath,
                    dto.FarPhoto.ContentType
                );

                outlet.FarPhotoUrl = farPath;
            }

            await _context.SaveChangesAsync();

            // 🔹 mapowanie do DTO + URL
            var result = _mapper.Map<OutletDto>(outlet);

            result.NearPhotoUrl = outlet.NearPhotoUrl != null
                ? _blobService.GetPhotoUrl(outlet.NearPhotoUrl)
                : null;

            result.FarPhotoUrl = outlet.FarPhotoUrl != null
                ? _blobService.GetPhotoUrl(outlet.FarPhotoUrl)
                : null;

            return result;
        }

        public async Task<IEnumerable<OutletDto>> GetByRoomIdAsync(Guid roomId)
        {
            return await FindAsync(o => o.RoomId == roomId);
        }
        public override async Task<IEnumerable<OutletDto>> GetAllAsync()
        {
            var outlets = await _context.Outlets.ToListAsync();

            var tasks = outlets.Select(async outlet =>
            {
                var dto = _mapper.Map<OutletDto>(outlet);

                dto.NearPhotoUrl = _blobService.GetPhotoUrl(outlet.NearPhotoUrl);
                dto.FarPhotoUrl = _blobService.GetPhotoUrl(outlet.FarPhotoUrl);

                return dto;
            });

            return await Task.WhenAll(tasks);
        }
        public override async Task<OutletDto?> GetByIdAsync(Guid id)
        {
            var outlet = await _context.Outlets.FindAsync(id);
            if (outlet == null) return null;

            var dto = _mapper.Map<OutletDto>(outlet);

            dto.NearPhotoUrl = _blobService.GetPhotoUrl(outlet.NearPhotoUrl);
            dto.FarPhotoUrl = _blobService.GetPhotoUrl(outlet.FarPhotoUrl);

            return dto;
        }
    }
}
