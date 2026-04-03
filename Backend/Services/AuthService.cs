using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using ProjektZespołówka.Services.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using Microsoft.EntityFrameworkCore;
using ProjektZespołówka.DTOs;
using ProjektZespołówka.DTOs.Create;
using ProjektZespołówka.Models;
using Backend.DTOs.LoginDtos;

namespace ProjektZespołówka.Services;

public class AuthService(
    UserManager<User> userManager,
    SignInManager<User> signInManager,
    IConfiguration configuration,
    ISessionService sessionService
) : IAuthService
{

    public async Task<TokenResponseDto?> LoginAsync(UserDtoLogin request)
    {
        var user = await userManager.FindByEmailAsync(request.Email);
        if (user == null) return null;

        var result = await signInManager.CheckPasswordSignInAsync(user, request.Password, false);
        if (!result.Succeeded) return null;

        return await CreateSessionAndTokens(user, request.DeviceType);
    }


    public async Task<User?> RegisterAsync(UserDtoRegister request)
    {
        var existingUser = await userManager.FindByEmailAsync(request.Email);
        if (existingUser != null) return null;

        var user = new User
        {
            Email = request.Email,
            UserName = request.Email,
            Name_Surname = request.Name_Surname,
            createdAt = DateTime.UtcNow,
            role = Helpers.UserRole.ServiceWorker
        };

        var result = await userManager.CreateAsync(user, request.Password);

        if (!result.Succeeded)
        {
            var errors = string.Join(", ", result.Errors.Select(e => $"{e.Code}: {e.Description}"));
            throw new Exception($"Nie udało się utworzyć użytkownika: {errors}");
        }

        return user;
    }


    public async Task<TokenResponseDto?> RefreshTokenAsync(RefreshTokenRequestDto request)
    {
        var session = await sessionService.GetBySessionIdAsync(request.SessionId);
        if (session == null) return null;

        if (session.RefreshToken != request.RefreshToken)
            return null;

        if (session.ExpiresAt < DateTime.UtcNow)
            return null;

        var user = await userManager.FindByIdAsync(session.UserId.ToString());
        if (user == null) return null;

        var newRefreshToken = GenerateRefreshToken();
        session.RefreshToken = newRefreshToken;

        await sessionService.UpdateAsync(session);

        var newAccessToken = CreateAccessToken(user, session.SessionId);

        return new TokenResponseDto
        {
            AccessToken = newAccessToken,
            RefreshToken = newRefreshToken,
            SessionId = session.SessionId
        };
    }


    private async Task<TokenResponseDto> CreateSessionAndTokens(User user, DeviceType deviceType)
    {
        var refreshToken = GenerateRefreshToken();

        var session = await sessionService.CreateAsync(new CreateSessionDto
        {
            UserId = user.Id,
            DeviceType = deviceType,
            RefreshToken = refreshToken,
            ExpiresAt = DateTime.UtcNow.AddDays(7)
        });

        var accessToken = CreateAccessToken(user, session.SessionId);

        return new TokenResponseDto
        {
            AccessToken = accessToken,
            RefreshToken = refreshToken,
            SessionId = session.SessionId
        };
    }


    private string CreateAccessToken(User user, Guid sessionId)
    {
        var claims = new List<Claim>
        {
            new Claim(ClaimTypes.Name, user.Email!),
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Role, user.role.ToString()),
            new Claim("sessionId", sessionId.ToString())
        };

        var key = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(configuration["AppSettings:Token"]!)
        );

        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha512);

        var token = new JwtSecurityToken(
            issuer: configuration["AppSettings:Issuer"],
            audience: configuration["AppSettings:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(15),
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }


    private string GenerateRefreshToken()
    {
        var randomBytes = new byte[32];

        using var rng = RandomNumberGenerator.Create();
        rng.GetBytes(randomBytes);

        return Convert.ToBase64String(randomBytes);
    }


    public async Task LogoutAsync(Guid sessionId)
    {
        var session = await sessionService.GetBySessionIdAsync(sessionId);

        if (session != null)
        {
            session.RevokedAt = DateTime.UtcNow;
            await sessionService.UpdateAsync(session);
        }
    }


    public async Task LogoutAllAsync(Guid userId)
    {
        var sessions = await sessionService.GetUserSessionsAsync(userId);

        foreach (var session in sessions)
        {
            session.RevokedAt = DateTime.UtcNow;
        }

        await sessionService.UpdateRangeAsync(sessions);
    }


    public async Task<User?> GetUserByIdAsync(Guid id)
    {
        return await userManager.FindByIdAsync(id.ToString());
    }

    public async Task ChangePasswordAsync(Guid userId, ChangePasswordDto request)
    {
        var user = await userManager.FindByIdAsync(userId.ToString());
        if (user == null) throw new InvalidOperationException("User not found");

        var isMatch = await userManager.CheckPasswordAsync(user, request.CurrentPassword);
        if (!isMatch) throw new InvalidOperationException("Current password is incorrect");

        var result = await userManager.ChangePasswordAsync(user, request.CurrentPassword, request.NewPassword);
        if (!result.Succeeded)
            throw new InvalidOperationException(string.Join(", ", result.Errors.Select(e => e.Description)));
    }
}