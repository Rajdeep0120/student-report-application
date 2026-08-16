using StudentRecords.Api.DTOs;
using System.Threading.Tasks;

namespace StudentRecords.Api.Services;
public interface IStudentService
{
    Task<PagedResult<StudentDto>> SearchAsync(string? search, int page, int pageSize);
    Task<int> SaveAsync(StudentDto dto);
    Task<StudentDto?> GetByIdAsync(int id);
}
