using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StudentRecords.Api.DTOs;
using StudentRecords.Api.Helpers;
using StudentRecords.Api.Services;
using System.Threading.Tasks;

namespace StudentRecords.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class StudentsController : ControllerBase
{
    private readonly IStudentService _service;
    public StudentsController(IStudentService service) => _service = service;

    [HttpGet]
    [Permission("ViewStudents")]
    public async Task<IActionResult> Search(string? search, int page = 1, int pageSize = 10)
    {
       return Ok(await _service.SearchAsync(search, page, pageSize));
    }

    [HttpGet("{id}")]
    [Permission("ViewStudents")]
    public async Task<IActionResult> Get(int id)
    {
        var s = await _service.GetByIdAsync(id);
        return s == null ? NotFound() : Ok(s);
    }

    [HttpPost]
    [Permission("EditStudent")]
    public async Task<IActionResult> Save([FromBody] StudentDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.FirstName) || string.IsNullOrWhiteSpace(dto.LastName) || string.IsNullOrWhiteSpace(dto.RollNo))
            return BadRequest("Required fields missing.");

        return Ok(new { id = await _service.SaveAsync(dto) });
    }
}
