using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StudentRecords.Api.Helpers;
using StudentRecords.Api.Repositories;
using System;
using System.Threading.Tasks;

namespace StudentRecords.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ReportsController : ControllerBase
{
    private readonly IReportRepository _repo; 
    public ReportsController(IReportRepository repo) => _repo = repo; 
    
    [HttpGet("attendance")]
    [Permission("ViewReport")]
    public async Task<IActionResult> Attendance(DateTime fromDate, DateTime toDate, string? studentName, string? rollNo, bool? present = null, int page = 1, int pageSize = 10)
    {
        if (fromDate == default || toDate == default)
            return BadRequest("fromDate and toDate are required.");

        var result = await _repo.GetAttendanceReportAsync(fromDate, toDate, studentName, rollNo, present);
        var items = result.Skip((page - 1) * pageSize).Take(pageSize); var total = result.Count();
        return Ok(new { items, totalCount = total, pageNumber = page, pageSize });
    }
}
