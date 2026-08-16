using System;

namespace StudentRecords.Api.Models;

public class StudentAttendance
{
    public int Id { get; set; }
    public int StudentId { get; set; }
    public DateTime AttendanceDate { get; set; }
    public bool Status { get; set; }
    public DateTime CreatedDate { get; set; }
}