using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace StudentRecords.Api.Repositories;
public interface IReportRepository
{
    Task<IEnumerable<dynamic>> GetAttendanceReportAsync(DateTime from, DateTime to, string? studentName, string? rollNo, bool? status);
}
