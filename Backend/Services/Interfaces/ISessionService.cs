using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using ProjektZespołówka.DTOs.Create;
using ProjektZespołówka.Models;

namespace ProjektZespołówka.Services.Interfaces;

public interface ISessionService
{
    Task<Session> CreateAsync(CreateSessionDto dto);
    Task<IEnumerable<Session>> GetAllAsync();

    Task<Session?> GetBySessionIdAsync(Guid sessionId);

    Task<List<Session>> GetUserSessionsAsync(Guid userId);

    Task UpdateAsync(Session session);

    Task UpdateRangeAsync(IEnumerable<Session> sessions);

    Task DeleteAsync(Guid sessionId);
}