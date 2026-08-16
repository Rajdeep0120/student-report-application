using Microsoft.AspNetCore.Mvc;
using StudentRecords.Api.DTOs;
using StudentRecords.Api.Helpers;
using StudentRecords.Api.Services;
using System.Threading.Tasks;

namespace StudentRecords.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _auth;
    private readonly IConfiguration _config;

    public AuthController(IAuthService auth, IConfiguration config)
    {
        _auth = auth;
        _config = config;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest req)
    {
        var user = await _auth.ValidateUserAsync(req.UserName, req.Password);
        if (user == null) 
            return Unauthorized(new { message = "Invalid credentials" });

        var perms = await _auth.GetPermissionsAsync(user.Id);
        var token = JwtHelper.GenerateToken(user, perms, _config);

        return Ok(new LoginResponse { Token = token, UserId = user.Id, UserName = user.UserName });
    }
}
