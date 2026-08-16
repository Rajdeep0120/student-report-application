using StudentRecords.Api.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace StudentRecords.Api.Services;
public interface IAuthService
{
    Task<User?> ValidateUserAsync(string username, string password);
    Task<IEnumerable<string>> GetPermissionsAsync(int userId);
}
