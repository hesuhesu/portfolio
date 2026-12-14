using System.Collections.Concurrent;
using Microsoft.Extensions.Logging;

namespace callManager.WebServer.Services.Base;

/// <summary>
/// 성능 모니터링 기능을 제공하는 기본 서비스 클래스
/// KTComBridge, EventManager 등에서 공통으로 사용하는 성능 카운터 기능 통합
/// </summary>
public abstract class PerformanceMonitoredService
{
    protected readonly ILogger _logger;
    protected readonly ConcurrentDictionary<string, long> _performanceCounters = new();

    protected PerformanceMonitoredService(ILogger logger)
    {
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
    }

    /// <summary>
    /// 성능 카운터 업데이트
    /// </summary>
    /// <param name="counterName">카운터 이름</param>
    /// <param name="increment">증가값 (기본 1)</param>
    protected virtual void UpdatePerformanceCounter(string counterName, long increment = 1)
    {
        try
        {
            _performanceCounters.AddOrUpdate(counterName, increment, (key, value) => value + increment);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "성능 카운터 업데이트 중 오류 발생 - CounterName: {CounterName}", counterName);
        }
    }

    /// <summary>
    /// 성능 카운터 딕셔너리 조회
    /// </summary>
    protected Dictionary<string, long> GetPerformanceCounters()
    {
        return new Dictionary<string, long>(_performanceCounters);
    }
}
