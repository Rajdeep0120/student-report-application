using Dapper;
using StudentRecords.Api.DTOs;
using System.Data;
using System.Threading.Tasks;

namespace StudentRecords.Api.Repositories;

public class StudentRepository : IStudentRepository
{
    private readonly IDbConnection _db;
    public StudentRepository(IDbConnection db) => _db = db;

    public async Task<int> SaveAsync(StudentDto dto)
    {
        var p = new DynamicParameters();
        p.Add("@Id", dto.Id);
        p.Add("@FirstName", dto.FirstName);
        p.Add("@LastName", dto.LastName);
        p.Add("@RollNo", dto.RollNo);
        p.Add("@ClassId", dto.ClassId);
        return await _db.QuerySingleAsync<int>("sp_SaveStudent", p, commandType: CommandType.StoredProcedure);
    }

    public async Task<PagedResult<StudentDto>> SearchAsync(string? search, int pageNumber, int pageSize)
    {
        var p = new DynamicParameters();
        p.Add("@Search", search);
        p.Add("@PageNumber", pageNumber);
        p.Add("@PageSize", pageSize);

        using var multi = await _db.QueryMultipleAsync("sp_SearchStudents", p, commandType: CommandType.StoredProcedure);
        var list = (await multi.ReadAsync<StudentDto>()).ToList();
        var total = (await multi.ReadAsync<int>()).FirstOrDefault();

        return new PagedResult<StudentDto> { Items = list, TotalCount = total, PageNumber = pageNumber, PageSize = pageSize };
    }

    public async Task<StudentDto?> GetByIdAsync(int id)
    {
        var sql = @"SELECT s.Id, s.FirstName, s.LastName, s.RollNo, c.Id AS ClassId, c.ClassName
                    FROM Student s
                    LEFT JOIN StudentClassMapping scm ON s.Id = scm.StudentId
                    LEFT JOIN ClassMaster c ON scm.ClassId = c.Id
                    WHERE s.Id = @id";
        return await _db.QueryFirstOrDefaultAsync<StudentDto>(sql, new { id });
    }
}
