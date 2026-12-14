namespace callManager.WebServer.Models;

/// <summary>
/// 로그인 상태 변경 이벤트 인수
/// </summary>
public class LoginStatusChangedEventArgs : EventArgs
{
    /// <summary>
    /// 로그인 여부
    /// </summary>
    public bool IsLoggedIn { get; set; }
    
    /// <summary>
    /// 상태 변경 메시지
    /// </summary>
    public string Message { get; set; } = string.Empty;
    
    /// <summary>
    /// 사용자 ID
    /// </summary>
    public string UserId { get; set; } = string.Empty;
    
    /// <summary>
    /// 생성자
    /// </summary>
    /// <param name="isLoggedIn">로그인 여부</param>
    /// <param name="message">상태 변경 메시지</param>
    /// <param name="userId">사용자 ID</param>
    public LoginStatusChangedEventArgs(bool isLoggedIn, string message, string userId = "")
    {
        IsLoggedIn = isLoggedIn;
        Message = message;
        UserId = userId;
    }
}