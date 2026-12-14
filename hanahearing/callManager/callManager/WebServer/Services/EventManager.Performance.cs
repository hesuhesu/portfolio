using System.Collections.Concurrent;
using Microsoft.Extensions.Logging;

namespace callManager.WebServer.Services;

/// <summary>
/// EventManager의 성능 모니터링 관련 기능
/// </summary>
public partial class EventManager
{
    // 성능 모니터링 필드 (로그 스로틀링용)
    private readonly ConcurrentDictionary<string, DateTime> _lastPerformanceLog = new();

    /// <summary>
    /// 성능 카운터 초기화
    /// </summary>
    private void InitializePerformanceCounters()
    {
        _performanceCounters["events_added"] = 0;
        _performanceCounters["events_retrieved"] = 0;
        _performanceCounters["events_cleaned"] = 0;
        _performanceCounters["cache_hits"] = 0;
        _performanceCounters["cache_misses"] = 0;
        _performanceCounters["acknowledgments_processed"] = 0;
        _performanceCounters["error_count"] = 0;
        
        _logger.LogDebug("성능 카운터 초기화 완료");
    }

    /// <summary>
    /// 성능 메트릭 업데이트 (오버라이드 - 5분 간격 로그 출력 추가)
    /// </summary>
    protected override void UpdatePerformanceCounter(string counterName, long increment = 1)
    {
        try
        {
            _performanceCounters.AddOrUpdate(counterName, increment, (key, value) => value + increment);

            // 5분마다 성능 로그 출력
            var lastLogKey = $"last_log_{counterName}";
            var now = DateTime.UtcNow;
            if (!_lastPerformanceLog.ContainsKey(lastLogKey) ||
                now - _lastPerformanceLog.GetValueOrDefault(lastLogKey, DateTime.MinValue) > TimeSpan.FromMinutes(5))
            {
                _lastPerformanceLog[lastLogKey] = now;
                var currentValue = _performanceCounters.GetValueOrDefault(counterName, 0);
                _logger.LogInformation("📊 성능 메트릭 - {Counter}: {Value}", counterName, currentValue);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "성능 카운터 업데이트 실패 - Counter: {Counter}", counterName);
        }
    }

    /// <summary>
    /// 성능 메트릭 조회
    /// </summary>
    public Dictionary<string, object> GetPerformanceMetrics()
    {
        try
        {
            var metrics = new Dictionary<string, object>
            {
                ["server_start_time"] = _serverStartTime,
                ["uptime_minutes"] = (DateTime.UtcNow - _serverStartTime).TotalMinutes,
                ["current_event_id"] = _currentEventId,
                ["total_events"] = _recentEvents.Count,
                ["active_calls"] = _activeCalls.Count,
                ["cleanup_events"] = _cleanupEvents.Count
            };

            foreach (var counter in _performanceCounters)
            {
                metrics[counter.Key] = counter.Value;
            }

            return metrics;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "성능 메트릭 조회 중 오류 발생");
            UpdatePerformanceCounter("error_count");
            return new Dictionary<string, object> { ["error"] = "Failed to retrieve metrics" };
        }
    }
}