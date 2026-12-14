using Microsoft.AspNetCore.SignalR;
using callManager.WebServer.Models;
using callManager.WebServer.Services.Interfaces;
using Microsoft.Extensions.Logging;
using callManager.WebServer.Services;
using Microsoft.Extensions.Hosting;

namespace callManager.WebServer.Hubs;

/// <summary>
/// SignalR Hub for real-time call event notifications
/// </summary>
public class CallEventHub : Hub
{
    private readonly ILogger<CallEventHub> _logger;
    private readonly IKTComBridge _ktComBridge;
    private readonly IEventManager _eventManager;
    
    public CallEventHub(ILogger<CallEventHub> logger, IKTComBridge ktComBridge, IEventManager eventManager)
    {
        _logger = logger;
        _ktComBridge = ktComBridge;
        _eventManager = eventManager;
    }
    
    /// <summary>
    /// 클라이언트 연결 시
    /// </summary>
    public override async Task OnConnectedAsync()
    {
        _logger.LogInformation($"Client connected: {Context.ConnectionId}");
        
        // 연결된 클라이언트에게 현재 상태 전송
        var connectionStatus = new
        {
            connected = _ktComBridge.IsConnected,
            timestamp = DateTime.UtcNow
        };
        
        await Clients.Caller.SendAsync("ConnectionStatus", connectionStatus);
        
        // 최근 이벤트 목록 전송 (있다면)
        var recentEvents = _eventManager.GetRecentEvents(10);
        if (recentEvents.Any())
        {
            await Clients.Caller.SendAsync("RecentEvents", recentEvents);
        }
        
        await base.OnConnectedAsync();
    }
    
    /// <summary>
    /// 클라이언트 연결 해제 시
    /// </summary>
    public override async Task OnDisconnectedAsync(Exception? exception)
    {
        _logger.LogInformation($"Client disconnected: {Context.ConnectionId}");
        if (exception != null)
        {
            _logger.LogError(exception, "Client disconnected with error");
        }
        
        await base.OnDisconnectedAsync(exception);
    }
    
    /// <summary>
    /// 클라이언트에서 이벤트 구독 요청
    /// </summary>
    public async Task Subscribe(string eventType)
    {
        var groupName = GetGroupName(eventType);
        await Groups.AddToGroupAsync(Context.ConnectionId, groupName);
        _logger.LogInformation($"Client {Context.ConnectionId} subscribed to {eventType} events");
        
        await Clients.Caller.SendAsync("SubscriptionConfirmed", new { eventType, subscribed = true });
    }
    
    /// <summary>
    /// 클라이언트에서 이벤트 구독 해제 요청
    /// </summary>
    public async Task Unsubscribe(string eventType)
    {
        var groupName = GetGroupName(eventType);
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, groupName);
        _logger.LogInformation($"Client {Context.ConnectionId} unsubscribed from {eventType} events");
        
        await Clients.Caller.SendAsync("SubscriptionConfirmed", new { eventType, subscribed = false });
    }
    
    /// <summary>
    /// 최근 이벤트 요청
    /// </summary>
    public async Task GetRecentEvents(int count = 10)
    {
        var events = _eventManager.GetRecentEvents(Math.Min(count, 100));
        await Clients.Caller.SendAsync("RecentEvents", events);
    }
    
    /// <summary>
    /// 연결 상태 확인
    /// </summary>
    public async Task GetConnectionStatus()
    {
        var status = new
        {
            connected = _ktComBridge.IsConnected,
            timestamp = DateTime.UtcNow
        };
        
        await Clients.Caller.SendAsync("ConnectionStatus", status);
    }
    
    /// <summary>
    /// 이벤트 타입별 그룹 이름 생성
    /// </summary>
    private string GetGroupName(string eventType)
    {
        return $"event_{eventType.ToLower()}";
    }
}

/// <summary>
/// SignalR Hub에서 이벤트를 브로드캐스트하는 서비스
/// </summary>
public class CallEventNotificationService : IHostedService
{
    private readonly IHubContext<CallEventHub> _hubContext;
    private readonly IKTComBridge _ktComBridge;
    private readonly ILogger<CallEventNotificationService> _logger;
    
    public CallEventNotificationService(
        IHubContext<CallEventHub> hubContext,
        IKTComBridge ktComBridge,
        ILogger<CallEventNotificationService> logger)
    {
        _hubContext = hubContext;
        _ktComBridge = ktComBridge;
        _logger = logger;
    }
    
    public Task StartAsync(CancellationToken cancellationToken)
    {
        _logger.LogInformation("Starting CallEventNotificationService...");
        
        // KTComBridge 이벤트 구독
        _ktComBridge.CallEventReceived += OnCallEventReceived;
        _ktComBridge.LoginStatusChanged += OnLoginStatusChanged;
        
        return Task.CompletedTask;
    }
    
    public Task StopAsync(CancellationToken cancellationToken)
    {
        _logger.LogInformation("Stopping CallEventNotificationService...");
        
        // 이벤트 구독 해제
        _ktComBridge.CallEventReceived -= OnCallEventReceived;
        _ktComBridge.LoginStatusChanged -= OnLoginStatusChanged;
        
        return Task.CompletedTask;
    }
    
    /// <summary>
    /// 통화 이벤트 수신 시 클라이언트에 브로드캐스트
    /// </summary>
    private async void OnCallEventReceived(object? sender, CallEvent callEvent)
    {
        try
        {
            _logger.LogInformation($"Broadcasting call event: {callEvent.EventType} - {callEvent.EventId}");
            
            // 모든 연결된 클라이언트에게 전송
            await _hubContext.Clients.All.SendAsync("CallEvent", callEvent);
            
            // 이벤트 타입별 그룹에도 전송
            var groupName = $"event_{callEvent.EventType.ToLower()}";
            await _hubContext.Clients.Group(groupName).SendAsync($"{callEvent.EventType}Event", callEvent);
            
            // 특별 이벤트 처리
            switch (callEvent.EventType)
            {
                case "CallIncoming":
                    await HandleIncomingCall(callEvent);
                    break;
                    
                case "CallConnected":
                    await HandleCallConnected(callEvent);
                    break;
                    
                case "CallEnded":
                    await HandleCallEnded(callEvent);
                    break;
                    
                case "SMSReceived":
                    await HandleSMSReceived(callEvent);
                    break;
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error broadcasting call event");
        }
    }
    
    /// <summary>
    /// 로그인 상태 변경 시 클라이언트에 알림
    /// </summary>
    private async void OnLoginStatusChanged(object? sender, callManager.WebServer.Models.LoginStatusChangedEventArgs e)
    {
        try
        {
            _logger.LogInformation($"Broadcasting login status change: {e.Message}");
            
            var status = new
            {
                isLoggedIn = e.IsLoggedIn,
                message = e.Message,
                userId = e.UserId,
                timestamp = DateTime.UtcNow
            };
            
            await _hubContext.Clients.All.SendAsync("LoginStatusChanged", status);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error broadcasting login status change");
        }
    }
    
    /// <summary>
    /// 수신 전화 처리
    /// </summary>
    private async Task HandleIncomingCall(CallEvent callEvent)
    {
        var notification = new
        {
            type = "incoming_call",
            caller = callEvent.Caller,
            callee = callEvent.Callee,
            callId = callEvent.CallId,
            timestamp = callEvent.Timestamp,
            priority = "high"
        };
        
        await _hubContext.Clients.All.SendAsync("Notification", notification);
        _logger.LogInformation($"📞 Incoming call notification sent: {callEvent.Caller} → {callEvent.Callee}");
    }
    
    /// <summary>
    /// 통화 연결 처리
    /// </summary>
    private async Task HandleCallConnected(CallEvent callEvent)
    {
        var notification = new
        {
            type = "call_connected",
            callId = callEvent.CallId,
            timestamp = callEvent.Timestamp,
            priority = "normal"
        };
        
        await _hubContext.Clients.All.SendAsync("Notification", notification);
        _logger.LogInformation($"✅ Call connected notification sent: {callEvent.CallId}");
    }
    
    /// <summary>
    /// 통화 종료 처리
    /// </summary>
    private async Task HandleCallEnded(CallEvent callEvent)
    {
        var duration = callEvent.AdditionalData?.ContainsKey("duration") == true 
            ? callEvent.AdditionalData["duration"] 
            : 0;
            
        var notification = new
        {
            type = "call_ended",
            callId = callEvent.CallId,
            duration = duration,
            timestamp = callEvent.Timestamp,
            priority = "low"
        };
        
        await _hubContext.Clients.All.SendAsync("Notification", notification);
        _logger.LogInformation($"📴 Call ended notification sent: {callEvent.CallId}, Duration: {duration}s");
    }
    
    /// <summary>
    /// SMS 수신 처리
    /// </summary>
    private async Task HandleSMSReceived(CallEvent callEvent)
    {
        var message = callEvent.AdditionalData?.ContainsKey("message") == true 
            ? callEvent.AdditionalData["message"]?.ToString() 
            : "";
            
        var notification = new
        {
            type = "sms_received",
            sender = callEvent.Caller,
            receiver = callEvent.Callee,
            message = message,
            timestamp = callEvent.Timestamp,
            priority = "normal"
        };
        
        await _hubContext.Clients.All.SendAsync("Notification", notification);
        _logger.LogInformation($"💬 SMS received notification sent from: {callEvent.Caller}");
    }
}