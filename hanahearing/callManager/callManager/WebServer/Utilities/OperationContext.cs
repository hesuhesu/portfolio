using System.Diagnostics;
using Microsoft.Extensions.Logging;

namespace callManager.WebServer.Utilities;

/// <summary>
/// 작업 실행 컨텍스트 - Stopwatch + try-catch + 로깅을 통합
/// using 문으로 사용하여 자동으로 duration 측정 및 로깅
/// </summary>
public class OperationContext : IDisposable
{
    private readonly ILogger _logger;
    private readonly string _operationName;
    private readonly string _correlationId;
    private readonly Stopwatch _stopwatch;
    private readonly LogLevel _logLevel;
    private bool _disposed = false;
    private bool _completed = false;
    private string? _completionMessage;

    public long ElapsedMilliseconds => _stopwatch.ElapsedMilliseconds;

    public OperationContext(
        ILogger logger,
        string operationName,
        string correlationId,
        LogLevel logLevel = LogLevel.Information)
    {
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        _operationName = operationName ?? throw new ArgumentNullException(nameof(operationName));
        _correlationId = correlationId ?? throw new ArgumentNullException(nameof(correlationId));
        _logLevel = logLevel;
        _stopwatch = Stopwatch.StartNew();

        _logger.Log(_logLevel, "{OperationName} 시작 - CorrelationId: {CorrelationId}",
            _operationName, _correlationId);
    }

    /// <summary>
    /// 작업 성공 표시 (선택적)
    /// </summary>
    public void Complete(string? message = null)
    {
        _completed = true;
        _completionMessage = message;
    }

    /// <summary>
    /// 작업 실패 표시
    /// </summary>
    public void Fail(string message)
    {
        _completed = false;
        _completionMessage = message;
    }

    public void Dispose()
    {
        if (_disposed) return;

        _stopwatch.Stop();

        if (_completed || _completionMessage == null)
        {
            // 성공 또는 명시적 완료
            var message = _completionMessage ?? $"{_operationName} 완료";
            _logger.Log(_logLevel, "✅ {Message} - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                message, _stopwatch.ElapsedMilliseconds, _correlationId);
        }
        else
        {
            // 실패
            _logger.LogError("❌ {Message} - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                _completionMessage, _stopwatch.ElapsedMilliseconds, _correlationId);
        }

        _disposed = true;
    }
}
