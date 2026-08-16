using StudentRecords.Api.DTOs;
using System.Threading.Tasks;

namespace StudentRecords.Api.Repositories;
public interface IStudentRepository
{
    Task<PagedResult<StudentDto>> SearchAsync(string? search, int pageNumber, int pageSize);
    Task<int> SaveAsync(StudentDto dto);
    Task<StudentDto?> GetByIdAsync(int id);
}
