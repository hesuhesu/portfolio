using System.Collections.Concurrent;
using System.Diagnostics;
using callManager.WebServer.Models;
using callManager.WebServer.Models.DTOs;
using callManager.WebServer.Utilities;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;

namespace callManager.WebServer.Services;

/// <summary>
/// EventManager의 통화 상태 관리 관련 기능
/// </summary>
public partial class EventManager
{
    // 활성 통화 관리 필드
    private readonly ConcurrentDictionary<string, CallEvent> _activeCalls = new();
    private readonly ConcurrentDictionary<string, string> _callLastEventId = new(); // callId -> eventId

    /// <summary>
    /// 통화 추가 또는 업데이트
    /// </summary>
    public Task AddOrUpdateCallAsync(CallEvent callEvent, string eventId)
    {
        var sw = Stopwatch.StartNew();
        var correlationId = CorrelationIdGenerator.Generate("call_update");
        
        try
        {
            if (callEvent == null)
            {
                _logger.LogError("AddOrUpdateCallAsync 호출 시 null CallEvent 전달됨 - EventId: {EventId}, CorrelationId: {CorrelationId}", 
                    eventId, correlationId);
                throw new ArgumentNullException(nameof(callEvent));
            }

            _logger.LogInformation("통화 추가/업데이트 시작 - CallId: {CallId}, EventId: {EventId}, Status: {Status}, CorrelationId: {CorrelationId}",
                callEvent.CallId, eventId, callEvent.Status, correlationId);

            _activeCalls.AddOrUpdate(callEvent.CallId, callEvent, (key, existing) =>
            {
                try
                {
                    _logger.LogDebug("기존 통화 업데이트 - CallId: {CallId}, OldStatus: {OldStatus}, NewStatus: {NewStatus}, CorrelationId: {CorrelationId}",
                        key, existing.Status, callEvent.Status, correlationId);

                    // 기존 통화 업데이트
                    existing.Status = callEvent.Status;
                    existing.Duration = callEvent.Duration;
                    existing.EndTime = callEvent.EndTime;
                    existing.IsNewOrUpdated = true;
                    existing.LastChangedEventId = eventId;
                    
                    if (callEvent.HasRecording)
                    {
                        existing.HasRecording = true;
                    }
                    
                    return existing;
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "통화 업데이트 중 오류 발생 - CallId: {CallId}, CorrelationId: {CorrelationId}", 
                        key, correlationId);
                    UpdatePerformanceCounter("error_count");
                    return existing; // 원본 상태 유지
                }
            });

            _callLastEventId[callEvent.CallId] = eventId;
            
            sw.Stop();
            _logger.LogInformation("✅ 통화 추가/업데이트 완료 - CallId: {CallId}, Status: {Status}, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                callEvent.CallId, callEvent.Status, sw.ElapsedMilliseconds, correlationId);
            
            return Task.CompletedTask;
        }
        catch (ArgumentNullException ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 통화 추가/업데이트 실패 - Null argument, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                sw.ElapsedMilliseconds, correlationId);
            UpdatePerformanceCounter("error_count");
            throw;
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 통화 추가/업데이트 중 예상치 못한 오류 - CallId: {CallId}, EventId: {EventId}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                callEvent?.CallId ?? "unknown", eventId, sw.ElapsedMilliseconds, correlationId);
            UpdatePerformanceCounter("error_count");
            return Task.CompletedTask; // 예외를 삼켜서 시스템 안정성 유지
        }
    }

    /// <summary>
    /// 특정 통화 조회
    /// </summary>
    public Task<CallEvent?> GetCallAsync(string callId)
    {
        var correlationId = CorrelationIdGenerator.Generate("call_get");
        
        try
        {
            if (string.IsNullOrEmpty(callId))
            {
                _logger.LogWarning("GetCallAsync 호출 시 빈 CallId 전달됨 - CorrelationId: {CorrelationId}", correlationId);
                return Task.FromResult<CallEvent?>(null);
            }

            _activeCalls.TryGetValue(callId, out var callEvent);
            
            _logger.LogDebug("통화 조회 완료 - CallId: {CallId}, Found: {Found}, CorrelationId: {CorrelationId}", 
                callId, callEvent != null, correlationId);
                
            return Task.FromResult(callEvent);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "❌ 통화 조회 중 오류 발생 - CallId: {CallId}, CorrelationId: {CorrelationId}", 
                callId, correlationId);
            UpdatePerformanceCounter("error_count");
            return Task.FromResult<CallEvent?>(null);
        }
    }

    /// <summary>
    /// 통화 종료 시 DBID로 통화 정보(Caller/Callee) 조회
    /// </summary>
    /// <param name="dbid">KT API의 DBID</param>
    /// <returns>발신자와 수신자 정보</returns>
    public (string caller, string callee) GetCallInfoForTermination(string dbid)
    {
        if (string.IsNullOrEmpty(dbid))
        {
            _logger.LogWarning("GetCallInfoForTermination 호출 시 빈 DBID 전달됨");
            return ("", "");
        }
        
        var callId = $"call_{dbid}";
        var correlationId = CorrelationIdGenerator.Generate("call_info");
        
        try
        {
            // 1. 활성 통화에서 찾기
            if (_activeCalls.TryGetValue(callId, out var activeCall))
            {
                _logger.LogDebug("통화 정보 조회 성공 (활성 통화) - CallId: {CallId}, Caller: {Caller}, Callee: {Callee}, CorrelationId: {CorrelationId}",
                    callId, activeCall.Caller, activeCall.Callee, correlationId);
                return (activeCall.Caller ?? "", activeCall.Callee ?? "");
            }
            
            // 2. 최근 이벤트에서 찾기 (방금 종료되거나 정리된 통화)
            var recentCall = _recentEvents
                .Where(e => e.CallId == callId && !string.IsNullOrEmpty(e.Caller))
                .OrderByDescending(e => e.Timestamp)
                .FirstOrDefault();
                
            if (recentCall != null)
            {
                _logger.LogDebug("통화 정보 조회 성공 (최근 이벤트) - CallId: {CallId}, Caller: {Caller}, Callee: {Callee}, CorrelationId: {CorrelationId}",
                    callId, recentCall.Caller, recentCall.Callee, correlationId);
                return (recentCall.Caller, recentCall.Callee);
            }
            
            // 3. 정리된 이벤트에서 찾기 (이미 정리된 통화)
            var cleanupCall = _cleanupEvents
                .Where(e => e.CallId == callId && !string.IsNullOrEmpty(e.Caller))
                .OrderByDescending(e => e.Timestamp)
                .FirstOrDefault();
                
            if (cleanupCall != null)
            {
                _logger.LogDebug("통화 정보 조회 성공 (정리된 이벤트) - CallId: {CallId}, Caller: {Caller}, Callee: {Callee}, CorrelationId: {CorrelationId}",
                    callId, cleanupCall.Caller, cleanupCall.Callee, correlationId);
                return (cleanupCall.Caller, cleanupCall.Callee);
            }
            
            _logger.LogWarning("통화 정보를 찾을 수 없음 - CallId: {CallId}, DBID: {DBID}, CorrelationId: {CorrelationId}",
                callId, dbid, correlationId);
            return ("", "");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "통화 정보 조회 중 오류 발생 - CallId: {CallId}, DBID: {DBID}, CorrelationId: {CorrelationId}",
                callId, dbid, correlationId);
            return ("", "");
        }
    }

    /// <summary>
    /// 활성 통화 목록 조회
    /// </summary>
    public Task<IEnumerable<CallEvent>> GetActiveCallsAsync()
    {
        var sw = Stopwatch.StartNew();
        var correlationId = CorrelationIdGenerator.Generate("active_calls");
        
        try
        {
            var activeCalls = _activeCalls.Values
                .Where(c => !IsTerminalStatus(c.Status))
                .ToList();
            
            sw.Stop();
            _logger.LogDebug("활성 통화 목록 조회 완료 - Count: {Count}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                activeCalls.Count, sw.ElapsedMilliseconds, correlationId);
            
            return Task.FromResult<IEnumerable<CallEvent>>(activeCalls);
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 활성 통화 목록 조회 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                sw.ElapsedMilliseconds, correlationId);
            UpdatePerformanceCounter("error_count");
            return Task.FromResult<IEnumerable<CallEvent>>(new List<CallEvent>());
        }
    }

    /// <summary>
    /// 활성 통화 수 조회
    /// </summary>
    public Task<int> GetActiveCallCountAsync()
    {
        var correlationId = CorrelationIdGenerator.Generate("call_count");
        
        try
        {
            var count = _activeCalls.Values
                .Count(c => !IsTerminalStatus(c.Status));
            
            _logger.LogDebug("활성 통화 수 조회 완료 - Count: {Count}, CorrelationId: {CorrelationId}", count, correlationId);
            return Task.FromResult(count);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "❌ 활성 통화 수 조회 중 오류 발생 - CorrelationId: {CorrelationId}", correlationId);
            UpdatePerformanceCounter("error_count");
            return Task.FromResult(0);
        }
    }

    /// <summary>
    /// 통화 제거
    /// </summary>
    public Task RemoveCallAsync(string callId)
    {
        var correlationId = CorrelationIdGenerator.Generate("call_remove");
        
        try
        {
            if (string.IsNullOrEmpty(callId))
            {
                _logger.LogWarning("RemoveCallAsync 호출 시 빈 CallId 전달됨 - CorrelationId: {CorrelationId}", correlationId);
                return Task.CompletedTask;
            }

            if (_activeCalls.TryRemove(callId, out var removedCall))
            {
                _callLastEventId.TryRemove(callId, out _);
                _logger.LogInformation("통화 제거 완료 - CallId: {CallId}, Status: {Status}, CorrelationId: {CorrelationId}", 
                    callId, removedCall.Status, correlationId);
            }
            else
            {
                _logger.LogDebug("통화 제거 시도 - 존재하지 않는 CallId: {CallId}, CorrelationId: {CorrelationId}", callId, correlationId);
            }
            
            return Task.CompletedTask;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "❌ 통화 제거 중 오류 발생 - CallId: {CallId}, CorrelationId: {CorrelationId}", 
                callId, correlationId);
            UpdatePerformanceCounter("error_count");
            return Task.CompletedTask; // 예외를 삼켜서 시스템 안정성 유지
        }
    }

    #region Private Helper Methods for Call State

    /// <summary>
    /// 통화가 특정 이벤트 이후에 업데이트되었는지 확인
    /// </summary>
    private bool IsCallUpdatedAfter(string callId, string lastEventId)
    {
        try
        {
            if (!_callLastEventId.TryGetValue(callId, out var callEventId))
            {
                return false;
            }

            return CompareEventIds(callEventId, lastEventId) > 0;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "통화 업데이트 확인 중 오류 - CallId: {CallId}, LastEventId: {LastEventId}", callId, lastEventId);
            return false;
        }
    }

    /// <summary>
    /// 이벤트 ID 비교
    /// </summary>
    private int CompareEventIds(string eventId1, string eventId2)
    {
        try
        {
            if (!TryParseEventId(eventId1, out var num1))
            {
                return -1;
            }
            
            if (!TryParseEventId(eventId2, out var num2))
            {
                return 1;
            }
            
            return num1.CompareTo(num2);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "이벤트 ID 비교 중 오류 - EventId1: {EventId1}, EventId2: {EventId2}", eventId1, eventId2);
            return 0;
        }
    }

    /// <summary>
    /// 통화 시간 업데이트
    /// </summary>
    private void UpdateCallDurations(List<CallEvent> calls)
    {
        try
        {
            var updatedCount = 0;
            foreach (var call in calls.Where(c => IsConnectedStatus(c.Status) && c.StartTime.HasValue))
            {
                var oldDuration = call.Duration;
                call.Duration = (int)DateTime.UtcNow.Subtract(call.StartTime!.Value).TotalSeconds;
                
                if (call.Duration != oldDuration)
                {
                    updatedCount++;
                }
            }
            
            if (updatedCount > 0)
            {
                _logger.LogDebug("통화 시간 업데이트 완료 - UpdatedCount: {UpdatedCount}", updatedCount);
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "통화 시간 업데이트 중 오류 발생");
            UpdatePerformanceCounter("error_count");
        }
    }

    #endregion
}