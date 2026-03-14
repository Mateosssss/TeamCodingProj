using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Backend.Services.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using ProjektZespołówka.DTOs;
using ProjektZespołówka.Models;
using Microsoft.EntityFrameworkCore;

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
        if (user is null) return null;

        var result = await signInManager.CheckPasswordSignInAsync(user, request.Password, false);
        if (!result.Succeeded) return null;

        return await GenerateTokenResponse(user, request.DeviceType);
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
        var user = await userManager.Users
            .FirstOrDefaultAsync(u =>
                u.RefreshToken == request.RefreshToken &&
                u.RefreshTokenExpiryTime > DateTime.UtcNow);

        if (user is null) return null;

        return await GenerateTokenResponse(user, "RefreshToken");
    }


    private async Task<TokenResponseDto> GenerateTokenResponse(User user, string deviceType)
    {
        var accessToken = CreateAccessToken(user);
        var refreshToken = await GenerateAndSaveRefreshTokenAsync(user);
        var sessionId = await CreateSessionAsync(user, accessToken, deviceType);

        return new TokenResponseDto
        {
            AccessToken = accessToken,
            RefreshToken = refreshToken,
            SessionId = sessionId
        };
    }


    private async Task<Guid> CreateSessionAsync(User user, string token, string deviceType)
    {
        var session = await sessionService.CreateAsync(new DTOs.Create.CreateSessionDto
        {
            UserId = user.Id,
            DeviceType = deviceType,
            Token = token,
            ExpiresAt = DateTime.UtcNow.AddMinutes(15)
        });

        return session.SessionId;
    }


    private async Task<string> GenerateAndSaveRefreshTokenAsync(User user)
    {
        var randomBytes = new byte[32];

        using var rng = RandomNumberGenerator.Create();
        rng.GetBytes(randomBytes);

        var refreshToken = Convert.ToBase64String(randomBytes);

        user.RefreshToken = refreshToken;
        user.RefreshTokenExpiryTime = DateTime.UtcNow.AddDays(7);

        await userManager.UpdateAsync(user);

        return refreshToken;
    }


    private string CreateAccessToken(User user)
    {
        var claims = new List<Claim>
        {
            new Claim(ClaimTypes.Name, user.Email!),
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Role, user.role.ToString())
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


    public async Task<User?> GetMeAsync(string jwtToken)
    {
        var tokenHandler = new JwtSecurityTokenHandler();
        var key = Encoding.UTF8.GetBytes(configuration["AppSettings:Token"]!);

        try
        {
            tokenHandler.ValidateToken(jwtToken, new TokenValidationParameters
            {
                ValidateIssuerSigningKey = true,
                IssuerSigningKey = new SymmetricSecurityKey(key),
                ValidateIssuer = false,
                ValidateAudience = false,
                ClockSkew = TimeSpan.Zero
            }, out SecurityToken validatedToken);

            var jwt = (JwtSecurityToken)validatedToken;

            var userIdClaim = jwt.Claims
                .FirstOrDefault(x => x.Type == ClaimTypes.NameIdentifier);

            if (userIdClaim is null) return null;

            return await userManager.FindByIdAsync(userIdClaim.Value);
        }
        catch
        {
            return null;
        }
    }
}