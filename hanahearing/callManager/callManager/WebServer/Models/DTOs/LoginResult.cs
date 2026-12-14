namespace callManager.WebServer.Models.DTOs;

/// <summary>
/// 로그인 결과 DTO
/// </summary>
public class LoginResult
{
    /// <summary>
    /// 로그인 성공 여부
    /// </summary>
    public bool Success { get; set; }
    
    /// <summary>
    /// 메시지
    /// </summary>
    public string Message { get; set; } = string.Empty;
    
    /// <summary>
    /// 중복 로그인 해제 허용 여부
    /// </summary>
    public bool AllowKickOut { get; set; } = false;
    
    /// <summary>
    /// 로그인한 사용자 ID
    /// </summary>
    public string? UserId { get; set; }
}