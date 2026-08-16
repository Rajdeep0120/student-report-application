namespace StudentRecords.Api.DTOs;

public class StudentDto
{
    public int Id { get; set; }
    public string FirstName { get; set; } = "";
    public string LastName { get; set; } = "";
    public string RollNo { get; set; } = "";
    public int ClassId { get; set; }
    public string? ClassName { get; set; }
}
