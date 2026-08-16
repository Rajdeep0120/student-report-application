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
public class AttendanceController : ControllerBase
{
    private readonly IAttendanceRepository _repo;
    public AttendanceController(IAttendanceRepository repo) => _repo = repo;

    public record MarkAttendanceRequest(int StudentId, DateTime AttendanceDate, bool Status);

    [HttpPost]
    [Permission("MarkAttendance")]
    public async Task<IActionResult> Mark([FromBody] MarkAttendanceRequest req)
    {
        await _repo.MarkAttendanceAsync(req.StudentId, req.AttendanceDate, req.Status);
        return Ok();
    }
}
