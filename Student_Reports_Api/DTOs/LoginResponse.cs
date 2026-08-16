namespace StudentRecords.Api.DTOs;
public class LoginResponse
{
    public string Token { get; set; } = "";
    public int UserId { get; set; }
    public string UserName { get; set; } = "";
}
