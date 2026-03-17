using Microsoft.AspNetCore.Mvc;
using ProjektZespołówka.DTOs;
using ProjektZespołówka.DTOs.Create;
using ProjektZespołówka.Services.Interfaces;
using ProjektZespołówka.Models;
using Microsoft.AspNetCore.Authorization;

namespace ProjektZespołówka.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SessionsController : ControllerBase
    {
        private readonly ISessionService _sessionService;

        public SessionsController(ISessionService sessionService)
        {
            _sessionService = sessionService;
        }

        [Authorize]
        [HttpGet]
        public async Task<ActionResult<IEnumerable<SessionDto>>> GetAll()
        {
            var sessions = await _sessionService.GetAllAsync();
            return Ok(sessions);
        }

        [Authorize]
        [HttpGet("{id}")]
        public async Task<ActionResult<SessionDto>> GetById(Guid id)
        {
            var session = await _sessionService.GetBySessionIdAsync(id);
            if (session == null) return NotFound();
            return Ok(session);
        }

        [Authorize]
        [HttpPost]
        public async Task<ActionResult<SessionDto>> Create(CreateSessionDto dto)
        {
            var created = await _sessionService.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = created.SessionId }, created);
        }

        [Authorize]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            await _sessionService.DeleteAsync(id);
            return NoContent();
        }
    }
}
