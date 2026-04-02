using System;
using System.Threading.Tasks;
using Backend.DTOs.LoginDtos;
using ProjektZespołówka.DTOs;
using ProjektZespołówka.DTOs.Create;
using ProjektZespołówka.Models;

namespace ProjektZespołówka.Services.Interfaces;

public interface IAuthService
{
    Task<User?> RegisterAsync(UserDtoRegister request);

    Task<TokenResponseDto?> LoginAsync(UserDtoLogin request);

    Task<TokenResponseDto?> RefreshTokenAsync(RefreshTokenRequestDto request);
    Task ChangePasswordAsync(Guid userId, ChangePasswordDto request);

    Task LogoutAsync(Guid sessionId);

    Task LogoutAllAsync(Guid userId);

    Task<User?> GetUserByIdAsync(Guid id);
}