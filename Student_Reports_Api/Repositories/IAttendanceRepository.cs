using System;
using System.Threading.Tasks;

namespace StudentRecords.Api.Repositories;
public interface IAttendanceRepository
{
    Task MarkAttendanceAsync(int studentId, DateTime date, bool status);
}
