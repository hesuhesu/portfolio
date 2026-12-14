using callManager.WebServer.Services;
using callManager.WebServer.Services.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

namespace callManager.WebServer.BackgroundServices;

/// <summary>
/// 상태 정리 백그라운드 서비스
/// </summary>
public class StateCleanupService : BackgroundService
{
    private readonly IEventManager _eventManager; // 통합된 EventManager 사용
    private readonly ILogger<StateCleanupService> _logger;
    private readonly IConfiguration _configuration;
    private readonly TimeSpan _cleanupInterval;
    private readonly int _eventHistoryLimit;
    private readonly RecordingManifestService _recordingManifestService;

    public StateCleanupService(
        IEventManager eventManager,
        ILogger<StateCleanupService> logger,
        IConfiguration configuration,
        RecordingManifestService recordingManifestService)
    {
        _eventManager = eventManager;
        _logger = logger;
        _configuration = configuration;
        _recordingManifestService = recordingManifestService;

        // 설정에서 정리 간격 읽기
        var intervalString = configuration["CallManager:StateCleanupInterval"] ?? "00:05:00";
        _cleanupInterval = TimeSpan.Parse(intervalString);

        _eventHistoryLimit = configuration.GetValue<int>("CallManager:EventHistoryLimit", 100);
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        _logger.LogInformation($"StateCleanupService starting. Cleanup interval: {_cleanupInterval}");

        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                await Task.Delay(_cleanupInterval, stoppingToken);
                
                if (stoppingToken.IsCancellationRequested)
                {
                    break;
                }

                _logger.LogDebug("Running cleanup tasks...");

                // 만료된 통화 정리
                await CleanupExpiredCallsAsync();

                // 오래된 이벤트 정리
                CleanupOldEvents();

                // 오래된 녹음 파일 정리
                await CleanupOldRecordingsAsync();

                _logger.LogDebug("Cleanup tasks completed");
            }
            catch (TaskCanceledException)
            {
                // 취소는 정상적인 종료
                break;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error during cleanup");
                
                // 오류 발생 시 잠시 대기 후 계속
                await Task.Delay(TimeSpan.FromSeconds(30), stoppingToken);
            }
        }

        _logger.LogInformation("StateCleanupService stopped");
    }

    /// <summary>
    /// 만료된 통화 정리
    /// </summary>
    private async Task CleanupExpiredCallsAsync()
    {
        try
        {
            var eventManager = _eventManager as callManager.WebServer.Services.EventManager;
            await eventManager!.CleanupExpiredCallsAsync();
            _logger.LogDebug("Expired calls cleaned up");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error cleaning up expired calls");
        }
    }

    /// <summary>
    /// 오래된 이벤트 정리
    /// </summary>
    private void CleanupOldEvents()
    {
        try
        {
            _eventManager.CleanupOldEvents(_eventHistoryLimit);
            _logger.LogDebug($"Old events cleaned up (keeping last {_eventHistoryLimit} events)");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error cleaning up old events");
        }
    }

    /// <summary>
    /// 오래된 녹음 파일 정리
    /// </summary>
    private async Task CleanupOldRecordingsAsync()
    {
        try
        {
            var retentionDays = _configuration.GetValue("HanaHearingBackend:RecordingRetentionDays", 7);
            _recordingManifestService.CleanupOldRecordings(TimeSpan.FromDays(retentionDays));
            _logger.LogDebug($"Old recordings cleaned up (retention period: {retentionDays} days)");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error cleaning up old recordings");
        }
    }
}