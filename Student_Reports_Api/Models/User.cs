using System;

namespace StudentRecords.Api.Models;

public class User
{
    public int Id { get; set; }
    public string UserName { get; set; } = "";
    public string PasswordHash { get; set; } = "";
    public DateTime CreatedDate { get; set; }
}
