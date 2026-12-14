using callManager.WebServer.Models;
using callManager.WebServer.Models.DTOs;

namespace callManager.WebServer.Services.Interfaces;

/// <summary>
/// 이벤트 추적 관리 인터페이스
/// </summary>
public interface IEventManager
{
    /// <summary>
    /// 다음 이벤트 ID 생성
    /// </summary>
    /// <returns>순차적 이벤트 ID</returns>
    string GenerateNextEventId();
    
    /// <summary>
    /// 이벤트 추가
    /// </summary>
    /// <param name="callEvent">추가할 이벤트</param>
    void AddEvent(CallEvent callEvent);

    /// <summary>
    /// 저장된 이벤트를 활성 통화 상태에 반영한다.
    /// </summary>
    /// <param name="callEvent">처리할 통화 이벤트</param>
    Task ProcessCallEventAsync(CallEvent callEvent);
    
    /// <summary>
    /// 특정 이벤트 ID 이후의 이벤트들 조회
    /// </summary>
    /// <param name="lastEventId">마지막 이벤트 ID</param>
    /// <returns>이벤트 목록</returns>
    List<CallEvent> GetEventsAfter(string? lastEventId);
    
    /// <summary>
    /// 현재 최신 이벤트 ID 조회
    /// </summary>
    /// <returns>현재 이벤트 ID</returns>
    string GetCurrentEventId();
    
    /// <summary>
    /// 특정 이벤트 ID 이후에 새 이벤트가 있는지 확인
    /// </summary>
    /// <param name="lastEventId">마지막 이벤트 ID</param>
    /// <returns>새 이벤트 존재 여부</returns>
    bool HasEventsAfter(string? lastEventId);
    
    /// <summary>
    /// 모든 이벤트 조회
    /// </summary>
    /// <returns>전체 이벤트 목록</returns>
    List<CallEvent> GetAllEvents();
    
    /// <summary>
    /// 이벤트 정리 (오래된 이벤트 제거)
    /// </summary>
    /// <param name="keepCount">유지할 이벤트 수</param>
    void CleanupOldEvents(int keepCount = 100);
    
    /// <summary>
    /// 최근 이벤트들 조회
    /// </summary>
    /// <param name="count">조회할 이벤트 수</param>
    /// <returns>최근 이벤트 목록</returns>
    List<CallEvent> GetRecentEvents(int count);
    
    /// <summary>
    /// 서버 시작 시간 조회
    /// </summary>
    /// <returns>서버 시작 시간</returns>
    DateTime GetServerStartTime();
    
    /// <summary>
    /// 이벤트 범위 조회 (가장 오래된 것과 최신 것)
    /// </summary>
    /// <returns>가장 오래된 이벤트 ID와 최신 이벤트 ID 튜플</returns>
    (string oldestEventId, string latestEventId) GetEventRange();
    Task<CallStatusResponse> GetCurrentStatusSmartAsync(string? lastEventId, string sessionId);
    Task<int> GetActiveCallCountAsync();
    
    /// <summary>
    /// 통화 종료 시 DBID로 통화 정보(Caller/Callee) 조회
    /// </summary>
    /// <param name="dbid">KT API의 DBID</param>
    /// <returns>발신자와 수신자 정보</returns>
    (string caller, string callee) GetCallInfoForTermination(string dbid);
}