using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using ProjektZespołówka.Data;
using ProjektZespołówka.DTOs.Create;
using ProjektZespołówka.Models;
using ProjektZespołówka.Services.Interfaces;

namespace ProjektZespołówka.Services;

public class SessionService : ISessionService
{
    private readonly AppDbContext _context;

    public SessionService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Session> CreateAsync(CreateSessionDto dto)
    {
        var session = new Session
        {
            SessionId = Guid.NewGuid(),
            UserId = dto.UserId,
            DeviceType = dto.DeviceType,
            RefreshToken = dto.RefreshToken,
            CreatedAt = DateTime.UtcNow,
            ExpiresAt = dto.ExpiresAt
        };

        _context.Sessions.Add(session);
        await _context.SaveChangesAsync();

        return session;
    }

    public async Task<Session?> GetBySessionIdAsync(Guid sessionId)
    {
        return await _context.Sessions
            .FirstOrDefaultAsync(s => s.SessionId == sessionId && s.RevokedAt == null);
    }

    public async Task<List<Session>> GetUserSessionsAsync(Guid userId)
    {
        return await _context.Sessions
            .Where(s => s.UserId == userId && s.RevokedAt == null)
            .ToListAsync();
    }

    public async Task UpdateAsync(Session session)
    {
        _context.Sessions.Update(session);
        await _context.SaveChangesAsync();
    }

    public async Task UpdateRangeAsync(IEnumerable<Session> sessions)
    {
        _context.Sessions.UpdateRange(sessions);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(Guid sessionId)
    {
        var session = await _context.Sessions.FirstOrDefaultAsync(s => s.SessionId == sessionId);
        if (session != null)
        {
            _context.Sessions.Remove(session);
            await _context.SaveChangesAsync();
        }
    }

    public async Task<IEnumerable<Session>> GetAllAsync()
    {
        return await _context.Sessions.ToListAsync();
    }
}