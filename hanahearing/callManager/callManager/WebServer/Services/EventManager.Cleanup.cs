using System.Collections.Concurrent;
using System.Diagnostics;
using callManager.WebServer.Models;
using callManager.WebServer.Utilities;
using Microsoft.Extensions.Logging;

namespace callManager.WebServer.Services;

/// <summary>
/// EventManager의 정리(Cleanup) 관련 기능
/// </summary>
public partial class EventManager
{
    /// <summary>
    /// 오래된 이벤트 정리
    /// </summary>
    public void CleanupOldEvents(int keepCount = 100)
    {
        var correlationId = CorrelationIdGenerator.Generate("cleanup");
        using var op = new OperationContext(_logger, "오래된 이벤트 정리", correlationId);

        try
        {
            var eventsToKeep = keepCount > 0 ? keepCount : _maxEventCount;
            var removedCount = 0;

            _logger.LogInformation("KeepCount: {KeepCount}, CurrentCount: {CurrentCount}",
                eventsToKeep, _recentEvents.Count);

            while (_recentEvents.Count > eventsToKeep)
            {
                if (_recentEvents.TryDequeue(out var removedEvent))
                {
                    removedCount++;
                    var age = DateTime.UtcNow - removedEvent.CreatedTime;
                    _logger.LogDebug("오래된 이벤트 제거 - EventId: {EventId}, Age: {Age}분",
                        removedEvent.EventId, age.TotalMinutes);
                }
            }

            if (removedCount > 0)
            {
                UpdatePerformanceCounter("events_cleaned", removedCount);
            }

            op.Complete($"RemovedCount: {removedCount}, RemainingCount: {_recentEvents.Count}");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "오래된 이벤트 정리 중 오류 발생 - KeepCount: {KeepCount}", keepCount);
            UpdatePerformanceCounter("error_count");
            op.Fail("이벤트 정리 실패");
        }
    }

    /// <summary>
    /// 만료된 통화 정리
    /// </summary>
    public Task CleanupExpiredCallsAsync()
    {
        var sw = Stopwatch.StartNew();
        var correlationId = CorrelationIdGenerator.Generate("expired_cleanup");
        
        try
        {
            _logger.LogDebug("만료된 통화 정리 시작 - CorrelationId: {CorrelationId}", correlationId);

            var expiredCalls = _activeCalls.Values
                .Where(c => c.EndTime.HasValue && 
                           DateTime.UtcNow.Subtract(c.EndTime.Value).TotalMinutes > 5)
                .ToList();
            
            var cleanedCount = 0;
            foreach (var call in expiredCalls)
            {
                try
                {
                    if (_activeCalls.TryRemove(call.CallId, out _))
                    {
                        _callLastEventId.TryRemove(call.CallId, out _);
                        cleanedCount++;
                        
                        var expiredMinutes = DateTime.UtcNow.Subtract(call.EndTime!.Value).TotalMinutes;
                        _logger.LogDebug("만료된 통화 제거 - CallId: {CallId}, ExpiredMinutes: {ExpiredMinutes:F1}, CorrelationId: {CorrelationId}", 
                            call.CallId, expiredMinutes, correlationId);
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "개별 통화 정리 중 오류 - CallId: {CallId}, CorrelationId: {CorrelationId}", 
                        call.CallId, correlationId);
                }
            }
            
            if (cleanedCount > 0)
            {
                UpdatePerformanceCounter("events_cleaned", cleanedCount);
            }
            
            sw.Stop();
            _logger.LogInformation("✅ 만료된 통화 정리 완료 - CleanedCount: {CleanedCount}, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                cleanedCount, sw.ElapsedMilliseconds, correlationId);
            
            return Task.CompletedTask;
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 만료된 통화 정리 중 전체 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                sw.ElapsedMilliseconds, correlationId);
            UpdatePerformanceCounter("error_count");
            return Task.CompletedTask;
        }
    }

    /// <summary>
    /// 정리 대상 이벤트들 처리
    /// </summary>
    private void ProcessCleanupCandidates()
    {
        var sw = Stopwatch.StartNew();
        var correlationId = CorrelationIdGenerator.Generate("cleanup_process");
        
        try
        {
            var eventsToCleanup = new List<CallEvent>();
            var remainingEvents = new List<CallEvent>();

            _logger.LogDebug("정리 후보 이벤트 처리 시작 - CorrelationId: {CorrelationId}", correlationId);

            // 현재 활성 이벤트들 분류
            while (_recentEvents.TryDequeue(out var callEvent))
            {
                try
                {
                    if (callEvent.IsReadyForCleanup())
                    {
                        eventsToCleanup.Add(callEvent);
                    }
                    else
                    {
                        remainingEvents.Add(callEvent);
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "개별 이벤트 정리 확인 중 오류 - EventId: {EventId}, CorrelationId: {CorrelationId}", 
                        callEvent.EventId, correlationId);
                    // 오류 발생한 이벤트는 남겨둠
                    remainingEvents.Add(callEvent);
                }
            }

            // 정리되지 않은 이벤트들 다시 큐에 추가
            foreach (var remainingEvent in remainingEvents)
            {
                _recentEvents.Enqueue(remainingEvent);
            }

            // 정리 대상 이벤트들을 cleanup 큐로 이동
            var cleanedCount = 0;
            foreach (var cleanupEvent in eventsToCleanup)
            {
                try
                {
                    MoveToCleanup(cleanupEvent, "acknowledged");
                    cleanedCount++;
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "개별 이벤트 cleanup 이동 중 오류 - EventId: {EventId}, CorrelationId: {CorrelationId}", 
                        cleanupEvent.EventId, correlationId);
                }
            }

            if (cleanedCount > 0)
            {
                UpdatePerformanceCounter("events_cleaned", cleanedCount);
            }

            sw.Stop();
            _logger.LogInformation("✅ 정리 후보 이벤트 처리 완료 - 정리됨: {CleanedCount}개, 남음: {RemainingCount}개, Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                cleanedCount, remainingEvents.Count, sw.ElapsedMilliseconds, correlationId);
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 정리 후보 이벤트 처리 중 전체 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}", 
                sw.ElapsedMilliseconds, correlationId);
            UpdatePerformanceCounter("error_count");
        }
    }

    /// <summary>
    /// 이벤트를 정리 큐로 이동
    /// </summary>
    private void MoveToCleanup(CallEvent callEvent, string reason)
    {
        try
        {
            _cleanupEvents.Enqueue(callEvent);
            
            // 정리 큐도 크기 제한
            while (_cleanupEvents.Count > _maxCleanupEvents)
            {
                _cleanupEvents.TryDequeue(out _);
            }
            
            var age = DateTime.UtcNow - callEvent.CreatedTime;
            _logger.LogDebug("이벤트 cleanup 큐로 이동 - EventId: {EventId}, Reason: {Reason}, Age: {Age:F1}분, AckCount: {AckCount}", 
                callEvent.EventId, reason, age.TotalMinutes, callEvent.AcknowledgmentCount);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "이벤트 cleanup 이동 중 오류 - EventId: {EventId}, Reason: {Reason}", 
                callEvent?.EventId ?? "unknown", reason);
            UpdatePerformanceCounter("error_count");
        }
    }
}