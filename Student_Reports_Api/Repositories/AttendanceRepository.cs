using Dapper;
using System;
using System.Data;
using System.Threading.Tasks;

namespace StudentRecords.Api.Repositories;

public class AttendanceRepository : IAttendanceRepository
{
    private readonly IDbConnection _db;
    public AttendanceRepository(IDbConnection db) => _db = db;

    public async Task MarkAttendanceAsync(int studentId, DateTime date, bool status)
    {
        var p = new DynamicParameters();
        p.Add("@StudentId", studentId);
        p.Add("@AttendanceDate", date);
        p.Add("@Status", status);
        await _db.ExecuteAsync("sp_MarkAttendance", p, commandType: CommandType.StoredProcedure);
    }
}
