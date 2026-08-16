using System;

namespace StudentRecords.Api.Models;

public class PermissionMaster
{
    public int Id { get; set; }
    public string PermissionName { get; set; } = "";
    public DateTime CreatedDate { get; set; }
}
