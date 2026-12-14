using callManager.WebServer.Services.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

namespace callManager.WebServer.BackgroundServices;

/// <summary>
/// COM 브리지 백그라운드 서비스
/// </summary>
public class ComBridgeService : BackgroundService
{
    private readonly IKTComBridge _comBridge;
    private readonly IEventManager _eventManager; // 통합된 EventManager 사용
    private readonly ILogger<ComBridgeService> _logger;
    private readonly IConfiguration _configuration;

    public ComBridgeService(
        IKTComBridge comBridge,
        IEventManager eventManager,
        ILogger<ComBridgeService> logger,
        IConfiguration configuration)
    {
        _comBridge = comBridge;
        _eventManager = eventManager;
        _logger = logger;
        _configuration = configuration;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        _logger.LogInformation("ComBridgeService starting...");

        try
        {
            // COM 브리지 초기화
            var initialized = await _comBridge.InitializeAsync();
            
            if (!initialized)
            {
                _logger.LogError("Failed to initialize COM bridge");
                return;
            }

            // 이벤트 핸들러 등록
            _comBridge.CallEventReceived += OnCallEventReceived;

            // 자동 로그인 시도
            if (_configuration.GetValue<bool>("KTApi:EnableAutoLogin", false))
            {
                _logger.LogInformation("Attempting auto-login...");
                
                var loginSuccess = await _comBridge.LoginAsync();
                
                if (loginSuccess)
                {
                    _logger.LogInformation("Auto-login successful");
                }
                else
                {
                    _logger.LogWarning("Auto-login failed. Manual login required.");
                }
            }

            // 서비스 실행 유지
            while (!stoppingToken.IsCancellationRequested)
            {
                // 연결 상태 확인
                if (!_comBridge.IsConnected)
                {
                    _logger.LogWarning("COM bridge disconnected. Attempting reconnection...");
                    
                    // 재연결 시도
                    if (await AttemptReconnection())
                    {
                        _logger.LogInformation("Reconnection successful");
                    }
                    else
                    {
                        _logger.LogError("Reconnection failed. Waiting before retry...");
                        await Task.Delay(TimeSpan.FromSeconds(30), stoppingToken);
                    }
                }

                await Task.Delay(TimeSpan.FromSeconds(10), stoppingToken);
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in ComBridgeService");
        }
        finally
        {
            // 이벤트 핸들러 해제
            _comBridge.CallEventReceived -= OnCallEventReceived;
            
            // 로그아웃
            await _comBridge.LogoutAsync();
            
            // 리소스 해제
            _comBridge.Dispose();
            
            _logger.LogInformation("ComBridgeService stopped");
        }
    }

    /// <summary>
    /// 통화 이벤트 수신 처리
    /// </summary>
    private async void OnCallEventReceived(object? sender, callManager.WebServer.Models.CallEvent e)
    {
        try
        {
            _logger.LogInformation($"Call event received: {e.EventType} for {e.CallId}");
            await Task.CompletedTask;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Error processing call event: {e.EventId}");
        }
    }

    /// <summary>
    /// 재연결 시도
    /// </summary>
    private async Task<bool> AttemptReconnection()
    {
        try
        {
            // 기존 연결이 있다면 해제
            if (_comBridge.IsConnected)
            {
                await _comBridge.LogoutAsync();
            }

            // 재초기화
            var initialized = await _comBridge.InitializeAsync();
            
            if (!initialized)
            {
                return false;
            }

            // 재로그인
            return await _comBridge.LoginAsync();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Reconnection attempt failed");
            return false;
        }
    }
}