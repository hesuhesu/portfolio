using System.Collections.Concurrent;
using callManager.WebServer.Models;
using callManager.WebServer.Models.DTOs;
using callManager.WebServer.Services.Base;
using callManager.WebServer.Services.Interfaces;
using callManager.WebServer.Utilities;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using System.Diagnostics;

namespace callManager.WebServer.Services;

/// <summary>
/// 통합 이벤트 관리 서비스 - 이벤트 저장, 통화 상태 관리, 스마트 정리 기능 통합
/// </summary>
public partial class EventManager : PerformanceMonitoredService, IEventManager
{
    #region Private Fields
    
    // 이벤트 관리
    private long _eventCounter = 0;
    private readonly ConcurrentQueue<CallEvent> _recentEvents = new();
    private readonly ConcurrentQueue<CallEvent> _cleanupEvents = new(); // 정리된 이벤트들 (로그용)
    private readonly object _lock = new();
    private string _currentEventId = "evt_000000";
    private readonly int _maxEventCount;
    private readonly int _maxCleanupEvents;
    private readonly DateTime _serverStartTime = DateTime.UtcNow;
    
    // 활성 통화 관리 (CallStateManager 기능) - EventManager.CallState.cs로 이동됨
    private readonly IMemoryCache _cache;
    private readonly TimeSpan _cacheExpiration;

    // 성능 모니터링 - EventManager.Performance.cs로 이동됨
    
    // 서버가 마지막으로 전달한 이벤트 ID (서버 전체 단일 값)
    private string _lastDeliveredEventId = "evt_000000";

    #endregion
    
    #region Constructor
    
    public EventManager(
        ILogger<EventManager> logger,
        IConfiguration configuration,
        IMemoryCache cache)
        : base(logger)
    {
        _cache = cache;
        _maxEventCount = configuration.GetValue<int>("CallManager:EventHistoryLimit", 100);
        _maxCleanupEvents = configuration.GetValue<int>("CallManager:CleanupHistoryLimit", 50);
        _cacheExpiration = TimeSpan.FromSeconds(configuration.GetValue<int>("CallManager:CacheExpirationSeconds", 1));
        
        var instanceId = GetHashCode().ToString("X8");
        _logger?.LogInformation("🔧 통합 EventManager 초기화됨 - Instance: {InstanceId}, MaxEvents: {MaxEvents}, CacheExpiration: {CacheExpiration}",
            instanceId, _maxEventCount, _cacheExpiration);

        // 성능 카운터 초기화
        InitializePerformanceCounters();
    }

    public EventManager()
        : base(NullLogger<EventManager>.Instance)
    {
        _cache = null!;
        _maxEventCount = 100;
        _maxCleanupEvents = 50;
        _cacheExpiration = TimeSpan.FromSeconds(1);
    }

    #endregion

    #region Performance Monitoring

    /// <summary>
    /// 성능 카운터 초기화
    /// </summary>
    // InitializePerformanceCounters() - EventManager.Performance.cs로 이동됨

    // UpdatePerformanceCounter() - EventManager.Performance.cs로 이동됨

    // GetPerformanceMetrics() - EventManager.Performance.cs로 이동됨

    #endregion

    /// <summary>
    /// 다음 이벤트 ID 생성
    /// </summary>
    public string GenerateNextEventId()
    {
        try
        {
            var id = Interlocked.Increment(ref _eventCounter);
            var eventId = $"evt_{id:D6}";
            
            lock (_lock)
            {
                _currentEventId = eventId;
            }
            
            _logger.LogDebug("이벤트 ID 생성: {EventId}", eventId);
            return eventId;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "이벤트 ID 생성 중 오류 발생 - Counter: {Counter}", _eventCounter);
            UpdatePerformanceCounter("error_count");
            
            // 폴백: 시간 기반 ID 생성
            var fallbackId = $"evt_{DateTime.UtcNow:HHmmssffff}";
            _logger.LogWarning("폴백 이벤트 ID 사용: {FallbackId}", fallbackId);
            return fallbackId;
        }
    }

    /// <summary>
    /// 이벤트 추가
    /// </summary>
    public void AddEvent(CallEvent callEvent)
    {
        var sw = Stopwatch.StartNew();
        string? correlationId = null;
        
        try
        {
            if (callEvent == null)
            {
                _logger.LogError("AddEvent 호출 시 null CallEvent 전달됨");
                throw new ArgumentNullException(nameof(callEvent));
            }

            // 상관관계 ID 생성 (추적용)
            correlationId = $"{CorrelationIdGenerator.Generate("evt")}_{callEvent.EventType}";
            callEvent.AdditionalData ??= new Dictionary<string, object>();
            callEvent.AdditionalData["correlation_id"] = correlationId;

            _logger.LogInformation("📥 이벤트 추가 시작 - EventId: {EventId}, Type: {EventType}, CallId: {CallId}, CorrelationId: {CorrelationId}",
                callEvent.EventId, callEvent.EventType, callEvent.CallId, correlationId);

            _recentEvents.Enqueue(callEvent);
            UpdatePerformanceCounter("events_added");
            
            // 최대 이벤트 수 초과 시 오래된 이벤트 제거
            var removedCount = 0;
            while (_recentEvents.Count > _maxEventCount)
            {
                if (_recentEvents.TryDequeue(out var removedEvent))
                {
                    removedCount++;
                    _logger.LogDebug("최대 용량 초과로 이벤트 제거 - EventId: {EventId}, Age: {Age}분", 
                        removedEvent.EventId, (DateTime.UtcNow - removedEvent.CreatedTime).TotalMinutes);
                }
            }
            
            if (removedCount > 0)
            {
                _logger.LogWarning("최대 이벤트 용량({MaxEvents}) 초과로 {RemovedCount}개 이벤트 제거됨", 
                    _maxEventCount, removedCount);
                UpdatePerformanceCounter("events_cleaned", removedCount);
            }
            
            sw.Stop();
            _logger.LogInformation("✅ 이벤트 추가 완료 - EventId: {EventId}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                callEvent.EventId, sw.ElapsedMilliseconds, correlationId);
        }
        catch (ArgumentNullException ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 이벤트 추가 실패 - Null argument, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                sw.ElapsedMilliseconds, correlationId);
            UpdatePerformanceCounter("error_count");
            throw;
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 이벤트 추가 중 예상치 못한 오류 - EventId: {EventId}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                callEvent?.EventId ?? "unknown", sw.ElapsedMilliseconds, correlationId);
            UpdatePerformanceCounter("error_count");
            
            // 오류 발생 시에도 시스템 안정성을 위해 예외를 다시 던지지 않음
            // 대신 오류 이벤트를 별도로 기록
            try
            {
                var errorEvent = new CallEvent
                {
                    EventId = GenerateNextEventId(),
                    EventType = "SystemError",
                    CallId = $"error_{DateTime.UtcNow:yyMMddHHmmss}",
                    Status = "Error",
                    Timestamp = DateTime.UtcNow,
                    AdditionalData = new Dictionary<string, object>
                    {
                        ["original_event"] = callEvent?.EventId ?? "unknown",
                        ["error_message"] = ex.Message,
                        ["correlation_id"] = correlationId ?? "unknown"
                    }
                };
                
                _recentEvents.Enqueue(errorEvent);
                _logger.LogWarning("오류 이벤트 생성됨 - ErrorEventId: {ErrorEventId}", errorEvent.EventId);
            }
            catch (Exception innerEx)
            {
                _logger.LogCritical(innerEx, "오류 이벤트 생성 중 추가 오류 발생 - 시스템 안정성 위험");
            }
        }
    }

    /// <summary>
    /// 특정 이벤트 ID 이후의 이벤트들 조회
    /// </summary>
    public List<CallEvent> GetEventsAfter(string? lastEventId)
    {
        var sw = Stopwatch.StartNew();
        var correlationId = CorrelationIdGenerator.Generate("query");
        
        try
        {
            _logger.LogDebug("이벤트 조회 시작 - LastEventId: {LastEventId}, CorrelationId: {CorrelationId}", 
                lastEventId ?? "null", correlationId);

            if (string.IsNullOrEmpty(lastEventId))
            {
                // lastEventId가 없으면 모든 최근 이벤트 반환
                var allEvents = _recentEvents.ToList();
                UpdatePerformanceCounter("events_retrieved", allEvents.Count);
                
                sw.Stop();
                _logger.LogInformation("전체 이벤트 조회 완료 - Count: {Count}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                    allEvents.Count, sw.ElapsedMilliseconds, correlationId);
                    
                return allEvents;
            }

            var events = _recentEvents.ToList();
            
            // 이벤트 ID 비교를 위한 숫자 추출
            if (!TryParseEventId(lastEventId, out var lastEventNumber))
            {
                sw.Stop();
                _logger.LogWarning("무효한 이벤트 ID 형식 - LastEventId: {LastEventId}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                    lastEventId, sw.ElapsedMilliseconds, correlationId);
                UpdatePerformanceCounter("error_count");
                return new List<CallEvent>();
            }

            var filteredEvents = events.Where(e =>
            {
                if (TryParseEventId(e.EventId, out var eventNumber))
                {
                    return eventNumber > lastEventNumber;
                }
                _logger.LogWarning("이벤트 ID 파싱 실패 - EventId: {EventId}, CorrelationId: {CorrelationId}", 
                    e.EventId, correlationId);
                return false;
            }).ToList();

            UpdatePerformanceCounter("events_retrieved", filteredEvents.Count);
            
            sw.Stop();
            _logger.LogInformation("필터링된 이벤트 조회 완료 - LastEventId: {LastEventId}, FilteredCount: {FilteredCount}/{TotalCount}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                lastEventId, filteredEvents.Count, events.Count, sw.ElapsedMilliseconds, correlationId);
                
            return filteredEvents;
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 이벤트 조회 중 오류 발생 - LastEventId: {LastEventId}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                lastEventId, sw.ElapsedMilliseconds, correlationId);
            UpdatePerformanceCounter("error_count");
            
            // 오류 발생 시 빈 리스트 반환 (시스템 안정성)
            return new List<CallEvent>();
        }
    }

    /// <summary>
    /// 현재 최신 이벤트 ID 조회
    /// </summary>
    public string GetCurrentEventId()
    {
        try
        {
            lock (_lock)
            {
                return _currentEventId;
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "현재 이벤트 ID 조회 중 오류 발생");
            UpdatePerformanceCounter("error_count");
            return "evt_000000"; // 안전한 기본값
        }
    }

    /// <summary>
    /// 특정 이벤트 ID 이후에 새 이벤트가 있는지 확인
    /// </summary>
    public bool HasEventsAfter(string? lastEventId)
    {
        var correlationId = CorrelationIdGenerator.Generate("check");
        
        try
        {
            if (string.IsNullOrEmpty(lastEventId))
            {
                var hasAny = _recentEvents.Any();
                _logger.LogDebug("이벤트 존재 확인 - LastEventId: null, HasEvents: {HasEvents}, CorrelationId: {CorrelationId}", 
                    hasAny, correlationId);
                return hasAny;
            }

            if (!TryParseEventId(lastEventId, out var lastEventNumber))
            {
                _logger.LogWarning("이벤트 존재 확인 실패 - 무효한 EventId: {LastEventId}, CorrelationId: {CorrelationId}", 
                    lastEventId, correlationId);
                UpdatePerformanceCounter("error_count");
                return false;
            }

            if (TryParseEventId(_currentEventId, out var currentEventNumber))
            {
                var hasEvents = currentEventNumber > lastEventNumber;
                _logger.LogDebug("이벤트 존재 확인 완료 - LastEventId: {LastEventId}, CurrentEventId: {CurrentEventId}, HasEvents: {HasEvents}, CorrelationId: {CorrelationId}", 
                    lastEventId, _currentEventId, hasEvents, correlationId);
                return hasEvents;
            }

            _logger.LogWarning("현재 이벤트 ID 파싱 실패 - CurrentEventId: {CurrentEventId}, CorrelationId: {CorrelationId}", 
                _currentEventId, correlationId);
            return false;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "❌ 이벤트 존재 확인 중 오류 발생 - LastEventId: {LastEventId}, CorrelationId: {CorrelationId}", 
                lastEventId, correlationId);
            UpdatePerformanceCounter("error_count");
            return false;
        }
    }

    /// <summary>
    /// 모든 이벤트 조회
    /// </summary>
    public List<CallEvent> GetAllEvents()
    {
        var sw = Stopwatch.StartNew();
        
        try
        {
            var events = _recentEvents.ToList();
            UpdatePerformanceCounter("events_retrieved", events.Count);
            
            sw.Stop();
            _logger.LogDebug("전체 이벤트 조회 완료 - Count: {Count}, Duration: {Duration}ms", 
                events.Count, sw.ElapsedMilliseconds);
                
            return events;
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 전체 이벤트 조회 중 오류 발생 - Duration: {Duration}ms", sw.ElapsedMilliseconds);
            UpdatePerformanceCounter("error_count");
            return new List<CallEvent>();
        }
    }




    /// <summary>
    /// 최근 이벤트들 조회
    /// </summary>
    /// <param name="count">조회할 이벤트 수</param>
    /// <returns>최근 이벤트 목록</returns>
    public List<CallEvent> GetRecentEvents(int count)
    {
        var sw = Stopwatch.StartNew();
        var correlationId = CorrelationIdGenerator.Generate("recent");
        
        try
        {
            if (count <= 0)
            {
                _logger.LogWarning("무효한 이벤트 개수 요청 - Count: {Count}, CorrelationId: {CorrelationId}", count, correlationId);
                return new List<CallEvent>();
            }

            var allEvents = _recentEvents.ToList();
            var recentEvents = allEvents
                .OrderByDescending(e => e.Timestamp)
                .Take(count)
                .OrderBy(e => e.Timestamp)
                .ToList();

            UpdatePerformanceCounter("events_retrieved", recentEvents.Count);
            
            sw.Stop();
            _logger.LogDebug("최근 이벤트 조회 완료 - Requested: {RequestedCount}, Retrieved: {RetrievedCount}/{TotalCount}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                count, recentEvents.Count, allEvents.Count, sw.ElapsedMilliseconds, correlationId);
                
            return recentEvents;
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 최근 이벤트 조회 중 오류 발생 - Count: {Count}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                count, sw.ElapsedMilliseconds, correlationId);
            UpdatePerformanceCounter("error_count");
            return new List<CallEvent>();
        }
    }

    /// <summary>
    /// 이벤트 ID가 유효한 범위 내에 있는지 확인
    /// </summary>
    public bool IsEventIdInRange(string? eventId)
    {
        var correlationId = CorrelationIdGenerator.Generate("range");
        
        try
        {
            if (string.IsNullOrEmpty(eventId))
            {
                _logger.LogDebug("이벤트 ID 범위 확인 - EventId: null, InRange: false, CorrelationId: {CorrelationId}", correlationId);
                return false;
            }

            if (!TryParseEventId(eventId, out var eventNumber))
            {
                _logger.LogWarning("이벤트 ID 범위 확인 실패 - 파싱 불가 EventId: {EventId}, CorrelationId: {CorrelationId}", 
                    eventId, correlationId);
                UpdatePerformanceCounter("error_count");
                return false;
            }

            // 현재 카운터보다 큰 경우 (미래의 이벤트 - 서버 재시작 의심)
            if (eventNumber > _eventCounter)
            {
                _logger.LogWarning("이벤트 ID 범위 초과 - 미래 이벤트 감지 EventId: {EventId}, EventNumber: {EventNumber}, CurrentCounter: {CurrentCounter}, CorrelationId: {CorrelationId}", 
                    eventId, eventNumber, _eventCounter, correlationId);
                return false;
            }

            // 너무 오래된 경우 (이벤트 히스토리 범위 밖)
            var oldestEvent = Math.Max(1, _eventCounter - _maxEventCount);
            if (eventNumber < oldestEvent && _eventCounter > _maxEventCount)
            {
                _logger.LogWarning("이벤트 ID 범위 초과 - 너무 오래된 이벤트 EventId: {EventId}, EventNumber: {EventNumber}, OldestEvent: {OldestEvent}, CorrelationId: {CorrelationId}", 
                    eventId, eventNumber, oldestEvent, correlationId);
                return false;
            }

            _logger.LogDebug("이벤트 ID 범위 확인 완료 - EventId: {EventId}, InRange: true, CorrelationId: {CorrelationId}", 
                eventId, correlationId);
            return true;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "❌ 이벤트 ID 범위 확인 중 오류 발생 - EventId: {EventId}, CorrelationId: {CorrelationId}", 
                eventId, correlationId);
            UpdatePerformanceCounter("error_count");
            return false;
        }
    }

    /// <summary>
    /// 유효한 이벤트 범위 조회
    /// </summary>
    public (string oldestEventId, string latestEventId) GetEventRange()
    {
        try
        {
            var latest = GetCurrentEventId();
            
            if (_eventCounter <= _maxEventCount)
            {
                _logger.LogDebug("이벤트 범위 조회 - 전체 범위 Oldest: evt_000001, Latest: {Latest}", latest);
                return ("evt_000001", latest);
            }
            
            var oldestNumber = _eventCounter - _maxEventCount + 1;
            var oldest = $"evt_{oldestNumber:D6}";
            
            _logger.LogDebug("이벤트 범위 조회 완료 - Oldest: {Oldest}, Latest: {Latest}", oldest, latest);
            return (oldest, latest);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "❌ 이벤트 범위 조회 중 오류 발생");
            UpdatePerformanceCounter("error_count");
            return ("evt_000001", "evt_000000");
        }
    }

    /// <summary>
    /// 서버 시작 시간 조회
    /// </summary>
    public DateTime GetServerStartTime()
    {
        return _serverStartTime;
    }

    /// <summary>
    /// 스마트 이벤트 조회 (범위 검증 포함)
    /// </summary>
    public (List<CallEvent> events, bool resetRequired) GetEventsAfterSmart(string? lastEventId)
    {
        var sw = Stopwatch.StartNew();
        var correlationId = CorrelationIdGenerator.Generate("smart");
        
        try
        {
            _logger.LogInformation("스마트 이벤트 조회 시작 - LastEventId: {LastEventId}, CorrelationId: {CorrelationId}", 
                lastEventId ?? "null", correlationId);

            // lastEventId가 없으면 초기 상태
            if (string.IsNullOrEmpty(lastEventId))
            {
                // 새로고침의 경우: 최근 이벤트만 제한적으로 반환
                var recentEvents = _recentEvents.TakeLast(5).ToList(); // 최근 5개만
                
                sw.Stop();
                _logger.LogInformation("✅ 스마트 이벤트 조회 완료 - 초기 상태, RecentCount: {RecentCount}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                    recentEvents.Count, sw.ElapsedMilliseconds, correlationId);
                    
                return (recentEvents, false);
            }

            // 이벤트 ID가 유효 범위를 벗어난 경우
            if (!IsEventIdInRange(lastEventId))
            {
                sw.Stop();
                _logger.LogWarning("⚠️ 스마트 이벤트 조회 - 범위 초과로 리셋 요청 LastEventId: {LastEventId}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                    lastEventId, sw.ElapsedMilliseconds, correlationId);
                    
                return (new List<CallEvent>(), true); // 리셋 요청
            }

            // 정상적인 이벤트 조회
            var events = GetEventsAfter(lastEventId);
            
            sw.Stop();
            _logger.LogInformation("✅ 스마트 이벤트 조회 완료 - LastEventId: {LastEventId}, EventCount: {EventCount}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                lastEventId, events.Count, sw.ElapsedMilliseconds, correlationId);
                
            return (events, false);
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 스마트 이벤트 조회 중 오류 발생 - LastEventId: {LastEventId}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                lastEventId, sw.ElapsedMilliseconds, correlationId);
            UpdatePerformanceCounter("error_count");
            
            // 오류 발생 시 안전한 기본값 반환
            return (new List<CallEvent>(), false);
        }
    }

    /// <summary>
    /// 이벤트 ID에서 숫자 추출
    /// </summary>
    private bool TryParseEventId(string eventId, out long eventNumber)
    {
        eventNumber = 0;
        
        try
        {
            if (string.IsNullOrEmpty(eventId) || !eventId.StartsWith("evt_"))
            {
                return false;
            }

            var numberPart = eventId.Substring(4); // "evt_" 제거
            return long.TryParse(numberPart, out eventNumber);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "이벤트 ID 파싱 중 오류 - EventId: {EventId}", eventId);
            return false;
        }
    }

    // CallStateManager 통합 기능 - EventManager.CallState.cs로 이동됨

    /// <summary>
    /// 현재 상태 조회 (폴링용)
    /// </summary>
    public async Task<CallStatusResponse> GetCurrentStatusAsync(string? lastEventId = null)
    {
        var sw = Stopwatch.StartNew();
        var correlationId = CorrelationIdGenerator.Generate("status");
        
        try
        {
            _logger.LogDebug("현재 상태 조회 시작 - LastEventId: {LastEventId}, CorrelationId: {CorrelationId}", 
                lastEventId ?? "null", correlationId);

            // 캐시 키 생성
            var cacheKey = $"status_{lastEventId ?? "initial"}";
            
            // 캐시에서 조회 시도
            if (_cache.TryGetValue<CallStatusResponse>(cacheKey, out var cachedResponse))
            {
                UpdatePerformanceCounter("cache_hits");
                sw.Stop();
                _logger.LogDebug("캐시에서 상태 응답 반환 - CacheKey: {CacheKey}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                    cacheKey, sw.ElapsedMilliseconds, correlationId);
                return cachedResponse;
            }

            UpdatePerformanceCounter("cache_misses");

            // 새 응답 생성
            var currentEventId = GetCurrentEventId();
            var hasNewChanges = string.IsNullOrEmpty(lastEventId) || HasEventsAfter(lastEventId);
            
            var activeCalls = await GetActiveCallsAsync();
            var activeCallsList = activeCalls.ToList();
            
            // 각 통화의 isNewOrUpdated 설정
            if (!string.IsNullOrEmpty(lastEventId))
            {
                foreach (var call in activeCallsList)
                {
                    call.IsNewOrUpdated = IsCallUpdatedAfter(call.CallId, lastEventId);
                }
            }
            else
            {
                // 첫 호출인 경우 모든 통화를 새것으로 표시
                foreach (var call in activeCallsList)
                {
                    call.IsNewOrUpdated = true;
                }
            }
            
            // 통화 시간 업데이트
            UpdateCallDurations(activeCallsList);
            
            var response = new CallStatusResponse
            {
                CurrentEventId = currentEventId,
                HasNewChanges = hasNewChanges,
                HasActiveCalls = activeCallsList.Any(),
                ActiveCallCount = activeCallsList.Count,
                ActiveCalls = activeCallsList,
                RecentEvents = hasNewChanges ? GetEventsAfter(lastEventId) : new List<CallEvent>(),
                LastUpdated = DateTime.UtcNow
            };
            
            // 캐시에 저장
            _cache.Set(cacheKey, response, _cacheExpiration);
            
            sw.Stop();
            _logger.LogInformation("✅ 현재 상태 조회 완료 - EventId: {CurrentEventId}, HasNewChanges: {HasNewChanges}, ActiveCalls: {ActiveCallCount}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                currentEventId, hasNewChanges, activeCallsList.Count, sw.ElapsedMilliseconds, correlationId);
            
            return response;
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 현재 상태 조회 중 오류 발생 - LastEventId: {LastEventId}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                lastEventId, sw.ElapsedMilliseconds, correlationId);
            UpdatePerformanceCounter("error_count");
            
            // 오류 시 기본 응답 반환
            return new CallStatusResponse
            {
                CurrentEventId = GetCurrentEventId(),
                HasNewChanges = false,
                HasActiveCalls = false,
                ActiveCallCount = 0,
                ActiveCalls = new List<CallEvent>(),
                RecentEvents = new List<CallEvent>(),
                LastUpdated = DateTime.UtcNow
            };
        }
    }

    /// <summary>
    /// 스마트 현재 상태 조회 (세션 기반 확인 시스템)
    /// </summary>
    /// <param name="lastEventId">클라이언트가 마지막으로 확인한 이벤트 ID</param>
    /// <param name="sessionId">클라이언트 세션 ID</param>
    public async Task<CallStatusResponse> GetCurrentStatusSmartAsync(string? lastEventId, string sessionId)
    {
        var correlationId = CorrelationIdGenerator.Generate("smart_status");
        using var op = new OperationContext(_logger, "스마트 상태 조회", correlationId);

        // lastEventId가 null일 경우 서버가 기억한 마지막 전달 이벤트 ID 사용
        string? effectiveLastEventId = lastEventId ?? _lastDeliveredEventId;

        try
        {
            _logger.LogInformation("SessionId: {SessionId}, LastEventId: {LastEventId}, EffectiveLastEventId: {EffectiveLastEventId}",
                sessionId, lastEventId ?? "null", effectiveLastEventId);

            // 스마트 이벤트 조회 (자동 확인 처리)
            var smartEvents = GetEventsAfterSmart(effectiveLastEventId, sessionId);
            
            var currentEventId = GetCurrentEventId();
            var hasNewChanges = smartEvents.Any();
            
            var activeCalls = await GetActiveCallsAsync();
            var activeCallsList = activeCalls.ToList();
            
            // 각 통화의 isNewOrUpdated 설정
            if (!string.IsNullOrEmpty(effectiveLastEventId))
            {
                foreach (var call in activeCallsList)
                {
                    call.IsNewOrUpdated = IsCallUpdatedAfter(call.CallId, effectiveLastEventId);
                }
            }
            else
            {
                // 새로고침의 경우 또는 서버가 세션 정보를 모르는 경우: 모든 통화를 기존 상태로 표시 (새로운 알림 없음)
                foreach (var call in activeCallsList)
                {
                    call.IsNewOrUpdated = false;
                }
            }
            
            // 통화 시간 업데이트
            UpdateCallDurations(activeCallsList);
            
            var response = new CallStatusResponse
            {
                CurrentEventId = currentEventId,
                HasNewChanges = hasNewChanges,
                HasActiveCalls = activeCallsList.Any(),
                ActiveCallCount = activeCallsList.Count,
                ActiveCalls = activeCallsList,
                RecentEvents = smartEvents, // 스마트 확인된 이벤트들 (effectiveLastEventId 이후의 이벤트만)
                LastUpdated = DateTime.UtcNow,
                // 서버가 이번 조회에 사용한 effectiveLastEventId를 응답에 포함
                LastRequestedEventId = effectiveLastEventId
            };
            
            // 서버가 마지막으로 전달한 이벤트 ID 업데이트 (클라이언트가 명시적으로 lastEventId를 제공한 경우에만)
            // 이렇게 해야 클라이언트가 lastEventId 없이 호출했을 때 이전 위치를 유지함
            if (lastEventId != null)
            {
                _lastDeliveredEventId = lastEventId;
            }

            op.Complete($"SessionId: {sessionId}, CurrentEventId: {currentEventId}, HasNewChanges: {hasNewChanges}, ActiveCalls: {activeCallsList.Count}");

            return response;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "스마트 상태 조회 중 오류 발생 - SessionId: {SessionId}, LastEventId: {LastEventId}",
                sessionId, lastEventId);
            UpdatePerformanceCounter("error_count");

            // 오류 시 기본 메서드로 폴백 (effectiveLastEventId 사용)
            _logger.LogWarning("기본 상태 조회로 폴백 - SessionId: {SessionId}", sessionId);
            op.Fail("스마트 상태 조회 실패 - 폴백");
            return await GetCurrentStatusAsync(effectiveLastEventId);
        }
    }

    // RemoveCallAsync 메서드 - EventManager.CallState.cs로 이동됨


    /// <summary>
    /// 통화 이벤트 처리
    /// </summary>
    public async Task ProcessCallEventAsync(CallEvent callEvent)
    {
        var correlationId = CorrelationIdGenerator.Generate("process_event");
        using var op = new OperationContext(_logger, "통화 이벤트 처리", correlationId);

        try
        {
            if (callEvent == null)
            {
                _logger.LogWarning("ProcessCallEventAsync 호출 시 null CallEvent 전달됨");
                op.Fail("Null CallEvent");
                return;
            }

            _logger.LogInformation("EventType: {EventType}, CallId: {CallId}, EventId: {EventId}",
                callEvent.EventType, callEvent.CallId, callEvent.EventId);

            switch (callEvent.EventType)
            {
                case "CallIncoming":
                case "CallOutgoing":
                    await HandleNewCallAsync(callEvent);
                    break;

                case "CallConnected":
                    await HandleCallConnectedAsync(callEvent);
                    break;

                case "CallEnded":
                    await HandleCallEndedAsync(callEvent);
                    break;

                case "CallMissed":
                case "CallFailed":
                case "CallBusy":
                    await HandleCallFailedAsync(callEvent);
                    break;

                default:
                    _logger.LogWarning("알려지지 않은 이벤트 타입 - EventType: {EventType}, CallId: {CallId}",
                        callEvent.EventType, callEvent.CallId);
                    break;
            }

            op.Complete($"EventType: {callEvent.EventType}, CallId: {callEvent.CallId}");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "통화 이벤트 처리 중 오류 발생 - EventType: {EventType}, CallId: {CallId}",
                callEvent?.EventType ?? "unknown", callEvent?.CallId ?? "unknown");
            UpdatePerformanceCounter("error_count");
            op.Fail("통화 이벤트 처리 실패");
        }
    }

    /// <summary>
    /// 스마트 이벤트 조회 (세션별 확인)
    /// </summary>
    public List<CallEvent> GetEventsAfterSmart(string? lastEventId, string sessionId)
    {
        var sw = Stopwatch.StartNew();
        var correlationId = CorrelationIdGenerator.Generate("smart_events");
        
        try
        {
            if (string.IsNullOrEmpty(sessionId))
            {
                _logger.LogWarning("GetEventsAfterSmart 호출 시 빈 SessionId 전달됨 - CorrelationId: {CorrelationId}", correlationId);
                return new List<CallEvent>();
            }

            if (string.IsNullOrEmpty(lastEventId))
            {
                // 새로고침/첫 접속: 알림 없음, 현재 상태만
                sw.Stop();
                _logger.LogInformation("🔄 스마트 이벤트 조회 - SessionId: {SessionId}, lastEventId: null (새로고침/첫 방문) - 빈 리스트 반환, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                    sessionId, sw.ElapsedMilliseconds, correlationId);
                return new List<CallEvent>();
            }

            // 서버 재시작 감지: 클라이언트 이벤트 ID가 현재보다 큰 경우
            if (IsServerRestarted(lastEventId))
            {
                sw.Stop();
                _logger.LogWarning("⚠️ 서버 재시작 감지 - SessionId: {SessionId}, Client lastEventId: {LastEventId}, Server current: {CurrentEventId}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                    sessionId, lastEventId, GetCurrentEventId(), sw.ElapsedMilliseconds, correlationId);
                return new List<CallEvent>(); // 빈 리스트 반환, 클라이언트가 resetRequired 감지
            }

            var newEvents = new List<CallEvent>();
            var eventsToProcess = _recentEvents.ToArray();
            
            _logger.LogInformation("🔍 스마트 이벤트 조회 처리 - SessionId: {SessionId}, lastEventId: {LastEventId}, 처리할 이벤트: {EventCount}개, CorrelationId: {CorrelationId}", 
                sessionId, lastEventId, eventsToProcess.Length, correlationId);

            var acknowledgedCount = 0;
            foreach (var callEvent in eventsToProcess)
            {
                try
                {
                    if (IsEventAfter(callEvent.EventId, lastEventId))
                    {
                        // 세션별 확인 처리 (스마트 기능)
                        if (callEvent.AcknowledgeBySession(sessionId))
                        {
                            acknowledgedCount++;
                        }

                        newEvents.Add(callEvent);
                        _logger.LogDebug("📤 이벤트 포함 - EventId: {EventId} ({EventType}), SessionId: {SessionId}, CorrelationId: {CorrelationId}", 
                            callEvent.EventId, callEvent.EventType, sessionId, correlationId);
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "개별 이벤트 처리 중 오류 - EventId: {EventId}, SessionId: {SessionId}, CorrelationId: {CorrelationId}", 
                        callEvent.EventId, sessionId, correlationId);
                    UpdatePerformanceCounter("error_count");
                    // 개별 이벤트 오류는 전체 프로세스를 중단하지 않음
                }
            }

            // 백그라운드에서 정리 가능한 이벤트 처리
            _ = Task.Run(() => ProcessCleanupCandidates());

            sw.Stop();
            _logger.LogInformation("📦 스마트 이벤트 조회 결과 - SessionId: {SessionId}, 반환 이벤트: {NewEventCount}개, 확인 처리: {AcknowledgedCount}개, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                sessionId, newEvents.Count, acknowledgedCount, sw.ElapsedMilliseconds, correlationId);
            
            return newEvents.OrderBy(e => e.EventId).ToList();
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 스마트 이벤트 조회 중 전체 오류 발생 - SessionId: {SessionId}, LastEventId: {LastEventId}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                sessionId, lastEventId, sw.ElapsedMilliseconds, correlationId);
            UpdatePerformanceCounter("error_count");
            return new List<CallEvent>();
        }
    }

    #region Private Helper Methods

    // IsCallUpdatedAfter, CompareEventIds, UpdateCallDurations 메서드들 - EventManager.CallState.cs로 이동됨

    /// <summary>
    /// 새 통화 처리
    /// </summary>
    private async Task HandleNewCallAsync(CallEvent callEvent)
    {
        var correlationId = CorrelationIdGenerator.Generate("new_call");
        
        try
        {
            _logger.LogDebug("새 통화 처리 시작 - EventType: {EventType}, CallId: {CallId}, CorrelationId: {CorrelationId}", 
                callEvent.EventType, callEvent.CallId, correlationId);

            var newCallEvent = new CallEvent
            {
                CallId = callEvent.CallId,
                Status = callEvent.Status, // 이미 통합된 상태 사용
                Caller = callEvent.Caller,
                Callee = callEvent.Callee,
                StartTime = callEvent.Timestamp,
                Duration = 0,
                IsNewOrUpdated = true,
                LastChangedEventId = callEvent.EventId
            };

            // ARS 정보 처리
            if (callEvent.AdditionalData?.ContainsKey("ars") == true)
            {
                newCallEvent.ArsInfo = callEvent.AdditionalData["ars"].ToString();
                _logger.LogDebug("ARS 정보 설정 - CallId: {CallId}, ArsInfo: {ArsInfo}, CorrelationId: {CorrelationId}", 
                    callEvent.CallId, newCallEvent.ArsInfo, correlationId);
            }

            // 녹음 정보 처리
            if (callEvent.AdditionalData?.ContainsKey("recording") == true)
            {
                newCallEvent.HasRecording = true;
                _logger.LogDebug("녹음 정보 설정 - CallId: {CallId}, HasRecording: true, CorrelationId: {CorrelationId}", 
                    callEvent.CallId, correlationId);
            }

            await AddOrUpdateCallAsync(newCallEvent, callEvent.EventId);
            
            _logger.LogInformation("✅ 새 통화 처리 완료 - EventType: {EventType}, CallId: {CallId}, Status: {Status}, CorrelationId: {CorrelationId}", 
                callEvent.EventType, callEvent.CallId, newCallEvent.Status, correlationId);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "❌ 새 통화 처리 중 오류 발생 - EventType: {EventType}, CallId: {CallId}, CorrelationId: {CorrelationId}", 
                callEvent?.EventType ?? "unknown", callEvent?.CallId ?? "unknown", correlationId);
            UpdatePerformanceCounter("error_count");
        }
    }

    /// <summary>
    /// 통화 연결 처리
    /// </summary>
    private async Task HandleCallConnectedAsync(CallEvent callEvent)
    {
        var correlationId = CorrelationIdGenerator.Generate("connected_call");
        
        try
        {
            _logger.LogDebug("통화 연결 처리 시작 - CallId: {CallId}, CorrelationId: {CorrelationId}", callEvent.CallId, correlationId);

            var existingCall = await GetCallAsync(callEvent.CallId);
            
            if (existingCall != null)
            {
                _logger.LogDebug("기존 통화 연결 상태 업데이트 - CallId: {CallId}, OldStatus: {OldStatus}, CorrelationId: {CorrelationId}", 
                    callEvent.CallId, existingCall.Status, correlationId);

                existingCall.Status = DetermineConnectedStatus(existingCall.Status);
                existingCall.IsNewOrUpdated = true;
                existingCall.LastChangedEventId = callEvent.EventId;
                
                await AddOrUpdateCallAsync(existingCall, callEvent.EventId);
            }
            else
            {
                // 새 통화로 처리 (발신의 경우)
                _logger.LogDebug("새 통화로 연결 처리 - CallId: {CallId}, CorrelationId: {CorrelationId}", callEvent.CallId, correlationId);

                var newCallEvent = new CallEvent
                {
                    CallId = callEvent.CallId,
                    Status = callEvent.Status, // 이미 통합된 상태 사용
                    Caller = callEvent.Caller,
                    Callee = callEvent.Callee,
                    StartTime = callEvent.Timestamp,
                    Duration = 0,
                    IsNewOrUpdated = true,
                    LastChangedEventId = callEvent.EventId
                };
                
                await AddOrUpdateCallAsync(newCallEvent, callEvent.EventId);
            }
            
            _logger.LogInformation("✅ 통화 연결 처리 완료 - CallId: {CallId}, CorrelationId: {CorrelationId}", callEvent.CallId, correlationId);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "❌ 통화 연결 처리 중 오류 발생 - CallId: {CallId}, CorrelationId: {CorrelationId}", 
                callEvent?.CallId ?? "unknown", correlationId);
            UpdatePerformanceCounter("error_count");
        }
    }

    /// <summary>
    /// 통화 종료 처리
    /// </summary>
    private async Task HandleCallEndedAsync(CallEvent callEvent)
    {
        var correlationId = CorrelationIdGenerator.Generate("ended_call");
        
        try
        {
            _logger.LogDebug("통화 종료 처리 시작 - CallId: {CallId}, CorrelationId: {CorrelationId}", callEvent.CallId, correlationId);

            var existingCall = await GetCallAsync(callEvent.CallId);
            
            if (existingCall != null)
            {
                _logger.LogDebug("기존 통화 종료 상태 업데이트 - CallId: {CallId}, OldStatus: {OldStatus}, CorrelationId: {CorrelationId}", 
                    callEvent.CallId, existingCall.Status, correlationId);

                existingCall.Status = "ended";
                existingCall.EndTime = callEvent.Timestamp;
                existingCall.IsNewOrUpdated = true;
                existingCall.LastChangedEventId = callEvent.EventId;
                
                // 통화 시간 설정
                if (callEvent.AdditionalData?.ContainsKey("duration") == true)
                {
                    if (int.TryParse(callEvent.AdditionalData["duration"].ToString(), out var duration))
                    {
                        existingCall.Duration = duration;
                        _logger.LogDebug("통화 시간 설정 - CallId: {CallId}, Duration: {Duration}초, CorrelationId: {CorrelationId}", 
                            callEvent.CallId, duration, correlationId);
                    }
                }
                
                await AddOrUpdateCallAsync(existingCall, callEvent.EventId);
                
                // 종료된 통화 제거 (일정 시간 후)
                _ = Task.Run(async () =>
                {
                    try
                    {
                        await Task.Delay(TimeSpan.FromSeconds(5));
                        await RemoveCallAsync(callEvent.CallId);
                        _logger.LogDebug("종료된 통화 제거 완료 - CallId: {CallId}, CorrelationId: {CorrelationId}", callEvent.CallId, correlationId);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "종료된 통화 제거 중 오류 - CallId: {CallId}, CorrelationId: {CorrelationId}", callEvent.CallId, correlationId);
                    }
                });
            }
            else
            {
                _logger.LogWarning("통화 종료 처리 - 존재하지 않는 CallId: {CallId}, CorrelationId: {CorrelationId}", callEvent.CallId, correlationId);
            }
            
            _logger.LogInformation("✅ 통화 종료 처리 완료 - CallId: {CallId}, CorrelationId: {CorrelationId}", callEvent.CallId, correlationId);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "❌ 통화 종료 처리 중 오류 발생 - CallId: {CallId}, CorrelationId: {CorrelationId}", 
                callEvent?.CallId ?? "unknown", correlationId);
            UpdatePerformanceCounter("error_count");
        }
    }

    /// <summary>
    /// 통화 실패 처리
    /// </summary>
    private async Task HandleCallFailedAsync(CallEvent callEvent)
    {
        var correlationId = CorrelationIdGenerator.Generate("failed_call");
        
        try
        {
            _logger.LogDebug("통화 실패 처리 시작 - CallId: {CallId}, EventType: {EventType}, CorrelationId: {CorrelationId}", 
                callEvent.CallId, callEvent.EventType, correlationId);

            var existingCall = await GetCallAsync(callEvent.CallId);
            
            if (existingCall != null)
            {
                var newStatus = callEvent.EventType switch
                {
                    "CallMissed" => "incoming-missed",
                    "CallFailed" => "failed",
                    "CallBusy" => "busy",
                    _ => "failed"
                };

                _logger.LogDebug("기존 통화 실패 상태 업데이트 - CallId: {CallId}, OldStatus: {OldStatus}, NewStatus: {NewStatus}, CorrelationId: {CorrelationId}", 
                    callEvent.CallId, existingCall.Status, newStatus, correlationId);
                
                existingCall.Status = newStatus;
                existingCall.EndTime = callEvent.Timestamp;
                existingCall.IsNewOrUpdated = true;
                existingCall.LastChangedEventId = callEvent.EventId;
                
                await AddOrUpdateCallAsync(existingCall, callEvent.EventId);
                
                // 실패한 통화 제거 (일정 시간 후)
                _ = Task.Run(async () =>
                {
                    try
                    {
                        await Task.Delay(TimeSpan.FromSeconds(5));
                        await RemoveCallAsync(callEvent.CallId);
                        _logger.LogDebug("실패한 통화 제거 완료 - CallId: {CallId}, CorrelationId: {CorrelationId}", callEvent.CallId, correlationId);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "실패한 통화 제거 중 오류 - CallId: {CallId}, CorrelationId: {CorrelationId}", callEvent.CallId, correlationId);
                    }
                });
            }
            else
            {
                // 404(busy)만 먼저 오는 경우: activeCalls·폴링 보완용으로 등록
                if (callEvent.EventType == "CallBusy")
                {
                    _logger.LogWarning(
                        "CallBusy(404) 선도착 — 동일 CallId에 CallIncoming 없음. CallId: {CallId}, Caller: {Caller}, CorrelationId: {CorrelationId}",
                        callEvent.CallId, callEvent.Caller, correlationId);

                    var busyCall = new CallEvent
                    {
                        CallId = callEvent.CallId,
                        Status = "busy",
                        Caller = callEvent.Caller,
                        Callee = callEvent.Callee,
                        StartTime = callEvent.Timestamp,
                        EndTime = callEvent.Timestamp,
                        Duration = 0,
                        IsNewOrUpdated = true,
                        LastChangedEventId = callEvent.EventId
                    };
                    await AddOrUpdateCallAsync(busyCall, callEvent.EventId);

                    _ = Task.Run(async () =>
                    {
                        try
                        {
                            await Task.Delay(TimeSpan.FromSeconds(5));
                            await RemoveCallAsync(callEvent.CallId);
                        }
                        catch (Exception ex)
                        {
                            _logger.LogWarning(ex,
                                "CallBusy 선도착 통화 제거 중 오류 - CallId: {CallId}, CorrelationId: {CorrelationId}",
                                callEvent.CallId, correlationId);
                        }
                    });
                }
                else
                {
                    _logger.LogWarning("통화 실패 처리 - 존재하지 않는 CallId: {CallId}, EventType: {EventType}, CorrelationId: {CorrelationId}",
                        callEvent.CallId, callEvent.EventType, correlationId);
                }
            }
            
            _logger.LogInformation("✅ 통화 실패 처리 완료 - CallId: {CallId}, EventType: {EventType}, CorrelationId: {CorrelationId}", 
                callEvent.CallId, callEvent.EventType, correlationId);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "❌ 통화 실패 처리 중 오류 발생 - CallId: {CallId}, EventType: {EventType}, CorrelationId: {CorrelationId}", 
                callEvent?.CallId ?? "unknown", callEvent?.EventType ?? "unknown", correlationId);
            UpdatePerformanceCounter("error_count");
        }
    }



    /// <summary>
    /// 이벤트 순서 비교
    /// </summary>
    private bool IsEventAfter(string eventId, string lastEventId)
    {
        try
        {
            if (!TryParseEventId(eventId, out var eventNumber))
            {
                return false;
            }
            
            if (!TryParseEventId(lastEventId, out var lastNumber))
            {
                return true;
            }
            
            return eventNumber > lastNumber;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "이벤트 순서 비교 중 오류 - EventId: {EventId}, LastEventId: {LastEventId}", eventId, lastEventId);
            return false;
        }
    }

    /// <summary>
    /// 서버 재시작 감지
    /// </summary>
    private bool IsServerRestarted(string lastEventId)
    {
        try
        {
            if (!TryParseEventId(lastEventId, out var lastNumber))
            {
                return false;
            }
            
            if (!TryParseEventId(GetCurrentEventId(), out var currentNumber))
            {
                return false;
            }
            
            // 클라이언트의 lastEventId가 현재 서버보다 큰 경우 = 서버 재시작
            var isRestarted = lastNumber > currentNumber;
            
            if (isRestarted)
            {
                _logger.LogWarning("서버 재시작 감지 - Client lastEventId: {LastEventId} ({LastNumber}), Server currentEventId: {CurrentEventId} ({CurrentNumber})", 
                    lastEventId, lastNumber, GetCurrentEventId(), currentNumber);
            }
            
            return isRestarted;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "서버 재시작 감지 중 오류 - LastEventId: {LastEventId}", lastEventId);
            return false;
        }
    }

    #endregion
    
    #region Helper Methods for Consolidated Status
    
    /// <summary>
    /// 종료 상태인지 확인
    /// </summary>
    private bool IsTerminalStatus(string status)
    {
        return status is "ended" or "incoming-missed" or "failed" or "busy";
    }
    
    /// <summary>
    /// 연결된 상태인지 확인
    /// </summary>
    private bool IsConnectedStatus(string status)
    {
        return status is "incoming-connected" or "outgoing-connected";
    }
    
    /// <summary>
    /// 현재 상태에서 연결 상태로 변경
    /// </summary>
    private string DetermineConnectedStatus(string currentStatus)
    {
        return currentStatus switch
        {
            "incoming-ringing" => "incoming-connected",
            "outgoing-dialing" => "outgoing-connected",
            _ => currentStatus.Contains("incoming") ? "incoming-connected" : "outgoing-connected"
        };
    }
    
    #endregion
}