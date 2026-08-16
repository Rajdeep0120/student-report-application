using Dapper;
using StudentRecords.Api.Models;
using System.Collections.Generic;
using System.Data;
using System.Threading.Tasks;

namespace StudentRecords.Api.Services;

public class AuthService : IAuthService
{
    private readonly IDbConnection _db;
    public AuthService(IDbConnection db) => _db = db;

    public async Task<User?> ValidateUserAsync(string username, string password)
    {
        var user = await _db.QueryFirstOrDefaultAsync<User>("SELECT * FROM [User] WHERE UserName=@username", new { username });
        if (user == null) return null;
        return BCrypt.Net.BCrypt.Verify(password, user.PasswordHash) ? user : null;
    }

    public async Task<IEnumerable<string>> GetPermissionsAsync(int userId)
    {
        var sql = @"SELECT pm.PermissionName
                    FROM UserPermission up
                    JOIN PermissionMaster pm ON up.PermissionId = pm.Id
                    WHERE up.UserId = @userId";
        return await _db.QueryAsync<string>(sql, new { userId });
    }
}
