using System.Collections.Concurrent;

namespace callManager.WebServer.Models;

/// <summary>
/// 통화 이벤트 모델 - 기본 이벤트, 상태, 스마트 이벤트 기능 통합
/// </summary>
public class CallEvent
{
    /// <summary>
    /// 순차적 이벤트 ID (evt_000001 형식)
    /// </summary>
    public string EventId { get; set; } = string.Empty;
    
    /// <summary>
    /// 이벤트 타입 (CallIncoming, CallConnected, CallEnded 등)
    /// </summary>
    public string EventType { get; set; } = string.Empty;
    
    /// <summary>
    /// 통화 고유 식별자
    /// </summary>
    public string CallId { get; set; } = string.Empty;
    
    /// <summary>
    /// 발신번호
    /// </summary>
    public string Caller { get; set; } = string.Empty;
    
    /// <summary>
    /// 수신번호
    /// </summary>
    public string Callee { get; set; } = string.Empty;
    
    /// <summary>
    /// 통화 상태 (방향과 상태를 통합)
    /// incoming-ringing, incoming-connected, incoming-missed,
    /// outgoing-dialing, outgoing-connected, ended, failed, busy
    /// </summary>
    public string Status { get; set; } = string.Empty;
    
    /// <summary>
    /// 이벤트 발생 시간
    /// </summary>
    public DateTime Timestamp { get; set; } = DateTime.UtcNow;
    
    /// <summary>
    /// JSON 추가 데이터
    /// </summary>
    public Dictionary<string, object>? AdditionalData { get; set; }

    #region Smart Cleanup Properties

    /// <summary>
    /// 확인 횟수 (3번 이상이면 정리 대상)
    /// </summary>
    public int AcknowledgmentCount { get; set; } = 0;
    
    /// <summary>
    /// 생성 시간 (자동 정리 기준)
    /// </summary>
    public DateTime CreatedTime { get; set; } = DateTime.UtcNow;
    
    /// <summary>
    /// 확인한 클라이언트 세션들 (중복 확인 방지)
    /// </summary>
    public ConcurrentHashSet<string> AcknowledgedSessions { get; set; } = new();

    #endregion

    #region State Properties

    /// <summary>
    /// 통화 시작 시간
    /// </summary>
    public DateTime? StartTime { get; set; }
    
    /// <summary>
    /// 통화 종료 시간
    /// </summary>
    public DateTime? EndTime { get; set; }
    
    /// <summary>
    /// 통화 시간(초)
    /// </summary>
    public int Duration { get; set; }
    
    /// <summary>
    /// ARS 정보
    /// </summary>
    public string? ArsInfo { get; set; }
    
    /// <summary>
    /// 녹음 여부
    /// </summary>
    public bool HasRecording { get; set; }
    
    /// <summary>
    /// 새롭거나 업데이트된 상태인지
    /// </summary>
    public bool IsNewOrUpdated { get; set; }
    
    /// <summary>
    /// 마지막 변경 이벤트 ID
    /// </summary>
    public string LastChangedEventId { get; set; } = string.Empty;

    #endregion

    #region Cleanup Logic

    /// <summary>
    /// 정리 준비 완료 여부
    /// 조건: (3번 확인 AND 30초 경과) OR 5분 무조건 경과
    /// </summary>
    public bool IsReadyForCleanup()
    {
        var age = DateTime.UtcNow - CreatedTime;
        
        return (AcknowledgmentCount >= 3 && age > TimeSpan.FromSeconds(30)) ||
               age > TimeSpan.FromMinutes(5);
    }
    
    /// <summary>
    /// 세션별 확인 처리 (중복 방지)
    /// </summary>
    /// <param name="sessionId">클라이언트 세션 ID</param>
    /// <returns>실제로 카운트가 증가했는지</returns>
    public bool AcknowledgeBySession(string sessionId)
    {
        if (AcknowledgedSessions.Add(sessionId))
        {
            AcknowledgmentCount = AcknowledgedSessions.Count;
            return true;
        }
        return false;
    }

    #endregion
}

/// <summary>
/// 통화 상태 열거형
/// </summary>
public enum CallStatus
{
    /// <summary>
    /// 수신 중
    /// </summary>
    Incoming = 1,
    
    /// <summary>
    /// 연결됨
    /// </summary>
    Connected = 2,
    
    /// <summary>
    /// 부재중
    /// </summary>
    Missed = 3,
    
    /// <summary>
    /// 종료
    /// </summary>
    Ended = 4,
    
    /// <summary>
    /// 실패
    /// </summary>
    Failed = 5,
    
    /// <summary>
    /// 발신 중
    /// </summary>
    Outgoing = 6
}

/// <summary>
/// Thread-safe HashSet 구현
/// </summary>
public class ConcurrentHashSet<T> : IDisposable
{
    private readonly HashSet<T> _hashSet = new();
    private readonly ReaderWriterLockSlim _lock = new();

    public bool Add(T item)
    {
        _lock.EnterWriteLock();
        try
        {
            return _hashSet.Add(item);
        }
        finally
        {
            _lock.ExitWriteLock();
        }
    }

    public bool Contains(T item)
    {
        _lock.EnterReadLock();
        try
        {
            return _hashSet.Contains(item);
        }
        finally
        {
            _lock.ExitReadLock();
        }
    }

    public int Count
    {
        get
        {
            _lock.EnterReadLock();
            try
            {
                return _hashSet.Count;
            }
            finally
            {
                _lock.ExitReadLock();
            }
        }
    }

    public void Dispose()
    {
        _lock?.Dispose();
    }
}