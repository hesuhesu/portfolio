namespace callManager.WebServer.Models.DTOs;

/// <summary>
/// 통화 상태 응답 DTO
/// </summary>
/// <summary>
/// 통화 상태 응답 DTO
/// </summary>
public class CallStatusResponse
{
    /// <summary>
    /// 현재 최신 이벤트 ID
    /// </summary>
    public string CurrentEventId { get; set; } = string.Empty;
    
    /// <summary>
    /// 클라이언트가 요청한 마지막 이벤트 ID
    /// (다음 폴링에 사용하도록 그대로 반환)
    /// </summary>
    public string? LastRequestedEventId { get; set; }
    
    /// <summary>
    /// 새로운 변경사항 있는지
    /// </summary>
    public bool HasNewChanges { get; set; }
    
    /// <summary>
    /// 활성 통화 존재 여부
    /// </summary>
    public bool HasActiveCalls { get; set; }
    
    /// <summary>
    /// 활성 통화 수
    /// </summary>
    public int ActiveCallCount { get; set; }
    
    /// <summary>
    /// 활성 통화 목록
    /// </summary>
    public List<CallEvent> ActiveCalls { get; set; } = new();
    
    /// <summary>
    /// 최근 이벤트 목록
    /// </summary>
    public List<CallEvent> RecentEvents { get; set; } = new();
    
    /// <summary>
    /// 마지막 업데이트 시간
    /// </summary>
    public DateTime LastUpdated { get; set; } = DateTime.UtcNow;
    
    /// <summary>
    /// 클라이언트가 이벤트 ID를 초기화해야 하는지
    /// (서버 재시작, 이벤트 범위 초과 등)
    /// </summary>
    public bool ResetRequired { get; set; }
    
    /// <summary>
    /// 서버 시작 시간 (클라이언트 검증용)
    /// </summary>
    public DateTime ServerStartTime { get; set; }
    
    /// <summary>
    /// 유효한 이벤트 범위 (클라이언트 참고용)
    /// </summary>
    public EventRange ValidEventRange { get; set; } = new();
}

/// <summary>
/// API 응답 래퍼
/// </summary>
/// <typeparam name="T">응답 데이터 타입</typeparam>
public class ApiResponse<T>
{
    /// <summary>
    /// 성공 여부
    /// </summary>
    public bool Success { get; set; }
    
    /// <summary>
    /// 응답 데이터
    /// </summary>
    public T? Data { get; set; }
    
    /// <summary>
    /// 메시지
    /// </summary>
    public string? Message { get; set; }
    
    /// <summary>
    /// 타임스탬프
    /// </summary>
    public DateTime Timestamp { get; set; } = DateTime.UtcNow;
}

/// <summary>
/// 이벤트 범위 정보
/// </summary>
public class EventRange
{
    /// <summary>
    /// 가장 오래된 이벤트 ID
    /// </summary>
    public string OldestEventId { get; set; } = string.Empty;
    
    /// <summary>
    /// 가장 최신 이벤트 ID  
    /// </summary>
    public string LatestEventId { get; set; } = string.Empty;
}
