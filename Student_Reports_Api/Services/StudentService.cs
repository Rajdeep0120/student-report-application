using StudentRecords.Api.DTOs;
using StudentRecords.Api.Repositories;
using System.Threading.Tasks;

namespace StudentRecords.Api.Services;

public class StudentService : IStudentService
{
    private readonly IStudentRepository _repo;
    public StudentService(IStudentRepository repo) => _repo = repo;

    public Task<int> SaveAsync(StudentDto dto) => _repo.SaveAsync(dto);
    public Task<PagedResult<StudentDto>> SearchAsync(string? search, int page, int pageSize) => _repo.SearchAsync(search, page, pageSize);
    public Task<StudentDto?> GetByIdAsync(int id) => _repo.GetByIdAsync(id);
}
