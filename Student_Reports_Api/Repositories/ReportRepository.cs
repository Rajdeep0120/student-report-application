using Dapper;
using System;
using System.Collections.Generic;
using System.Data;
using System.Threading.Tasks;

namespace StudentRecords.Api.Repositories;

public class ReportRepository : IReportRepository
{
    private readonly IDbConnection _db;
    public ReportRepository(IDbConnection db) => _db = db;

    public async Task<IEnumerable<dynamic>> GetAttendanceReportAsync(DateTime from, DateTime to, string? studentName, string? rollNo, bool? status)
    {
        var p = new DynamicParameters();
        p.Add("@FromDate", from);
        p.Add("@ToDate", to);
        p.Add("@StudentName", studentName);
        p.Add("@RollNo", rollNo);
        p.Add("@Status", status);

        return await _db.QueryAsync("sp_GetAttendanceReport", p, commandType: CommandType.StoredProcedure);
    }
}
