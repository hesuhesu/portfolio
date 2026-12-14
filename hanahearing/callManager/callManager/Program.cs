using callManager.WebServer.BackgroundServices;
using callManager.WebServer.Hubs;
using callManager.WebServer.Services;
using callManager.WebServer.Services.Interfaces;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Serilog;
using System.Runtime.InteropServices;

namespace callManager;

public class Program
{
    private static WebApplication? _webApp;
    private static CancellationTokenSource? _cancellationTokenSource;
    private static LoginForm? _loginForm;  // LoginForm 참조 유지

    [STAThread]
    public static void Main(string[] args)
    {

        // Windows Forms 초기화
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);

        // 취소 토큰 소스 생성
        _cancellationTokenSource = new CancellationTokenSource();

        // 웹서버 자동 시작 여부 확인 (Configuration 로드)
        var basePath = Path.GetDirectoryName(Application.ExecutablePath) ?? Directory.GetCurrentDirectory();

        // 환경 설정 (기본값: Product, 개발할 때만 ASPNETCORE_ENVIRONMENT=Development으로 override)
        var environment = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") ?? "Product";

        // AppData 없을 때 EXE appsettings만으로 1회 마이그레이션한 뒤, user-settings를 포함해 재빌드
        CallManagerUserStore.MigrateFromAppSettingsIfNeeded(
            new ConfigurationBuilder()
                .SetBasePath(basePath)
                .AddJsonFile("appsettings.json", optional: false, reloadOnChange: false)
                .AddJsonFile($"appsettings.{environment}.json", optional: true, reloadOnChange: false)
                .Build());

        var configuration = new ConfigurationBuilder()
            .AddCallManagerJsonFiles(basePath, environment)
            .Build();

        var startupLogger = CallManagerLogging.GetLoggerFactory(configuration).CreateLogger<Program>();
        CallManagerStartupConfigLogger.Log(configuration, startupLogger, environment, basePath);

        // Windows Forms 애플리케이션 시작
        _loginForm = new LoginForm();

        // 🔧 웹서버 자동 시작 (로그인과 독립적으로 백그라운드에서 시작)
        if (configuration.GetValue<bool>("CallManager:AutoStartWebServer", true))
        {
            // KTComBridge가 등록될 시간을 주기 위해 약간의 지연 후 웹서버 시작
            Task.Run(async () =>
            {
                try
                {
                    await Task.Delay(1000);  // KTComBridge 초기화 대기
                    await StartWebServerAsync();
                    startupLogger.LogInformation("웹서버 시작됨 (로그인 상태와 무관)");
                }
                catch (Exception ex)
                {
                    startupLogger.LogError(ex, "웹서버 시작 실패");
                }
            });
        }

        // 애플리케이션 종료 시 정리 작업
        Application.ApplicationExit += (sender, e) =>
        {
            // 1. LoginForm 정리 (KTComBridge 로그아웃 포함)
            try
            {
                _loginForm?.CleanupOnExit();
            }
            catch (Exception ex)
            {
                // 로그 출력 (무시)
                System.Diagnostics.Debug.WriteLine($"LoginForm 정리 중 오류: {ex.Message}");
            }

            // 2. 웹서버 종료
            StopWebServer();

            // 3. Serilog 파일 flush
            CallManagerLogging.CloseAndFlush();
        };

        // 메시지 루프 시작
        Application.Run();
    }

    public static async Task StartWebServerAsync()
    {
        if (_webApp != null && IsWebServerRunning)
        {
            return; // 이미 실행 중
        }

        _cancellationTokenSource = new CancellationTokenSource();
        await StartWebServerInternalAsync(Array.Empty<string>(), _cancellationTokenSource.Token);
    }

    public static void StopWebServer()
    {
        try
        {
            _cancellationTokenSource?.Cancel();
            _webApp?.StopAsync().Wait(TimeSpan.FromSeconds(5));
            _webApp?.DisposeAsync().AsTask().Wait(TimeSpan.FromSeconds(5));
            _webApp = null;
            _cancellationTokenSource?.Dispose();
            _cancellationTokenSource = null;
        }
        catch (Exception)
        {
            // 무시
        }
    }

    private static async Task StartWebServerInternalAsync(string[] args, CancellationToken cancellationToken)
    {
        try
        {
            // 환경 설정 (기본값: Product, 개발할 때만 ASPNETCORE_ENVIRONMENT=Development으로 override)
            var environment = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") ?? "Product";

            var builder = WebApplication.CreateBuilder(new WebApplicationOptions
            {
                Args = args,
                ContentRootPath = Directory.GetCurrentDirectory(),
                WebRootPath = "wwwroot",
                EnvironmentName = environment
            });

            // AppData user-settings를 마지막에 병합 (COM/Auto 등 EXE 덮어쓰기 후에도 유지)
            builder.Configuration.AddJsonFile(
                CallManagerUserStore.UserSettingsPath,
                optional: true,
                reloadOnChange: true);

            // 파일 로그를 포함한 Serilog 구성 (appsettings에서 sink/경로 제어)
            builder.Host.UseSerilog((context, services, loggerConfiguration) =>
            {
                loggerConfiguration
                    .ReadFrom.Configuration(context.Configuration)
                    .ReadFrom.Services(services)
                    .Enrich.FromLogContext();
            });

            // 서비스 등록
            builder.Services.AddControllers();
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
                {
                    Title = "CallManager API",
                    Version = "v1",
                    Description = "KT 통화매니저 브리지 API"
                });
            });

            // 메모리 캐시 추가
            builder.Services.AddMemoryCache();

            // CORS 설정 - 모든 origin 허용
            builder.Services.AddCors(options =>
            {
                options.AddDefaultPolicy(policy =>
                {
                    policy.AllowAnyOrigin()
                          .AllowAnyMethod()
                          .AllowAnyHeader();
                });
            });

            // 커스텀 서비스 등록 (싱글톤) - 통합 이벤트 시스템
            // 🔧 FIX: LoginForm과 공유 인스턴스 사용 - 이제 EventManager가 모든 기능 통합
            builder.Services.AddSingleton<IEventManager>(provider => LoginFormServices.GetSharedEventManager());
            // 🔧 공유 KTComBridge 인스턴스 사용 (LoginForm과 동일한 인스턴스)
            builder.Services.AddSingleton<IKTComBridge>(provider => LoginFormServices.GetSharedKTComBridge());
            // EventManager가 CallStateManager 역할도 함께 수행
            
            // 서명패드 서비스 등록
            builder.Services.AddSingleton<ISignaturePadBridge>(provider => LoginFormServices.GetSharedSignaturePadBridge());

            // 녹음 manifest 서비스 등록
            builder.Services.AddSingleton<RecordingManifestService>(provider => LoginFormServices.GetSharedManifestService());

            // SignalR 서비스 추가 (실시간 이벤트 전달용)
            builder.Services.AddSignalR();

            // 백그라운드 서비스 등록
            // ComBridgeService 비활성화 - LoginForm에서 직접 KT API 관리
            // builder.Services.AddHostedService<ComBridgeService>();
            builder.Services.AddHostedService<StateCleanupService>();
            
            // SignalR 이벤트 알림 서비스 등록
            builder.Services.AddHostedService<CallEventNotificationService>();

            // Health Checks
            builder.Services.AddHealthChecks();

            _webApp = builder.Build();

            // 개발 환경에서 Swagger 활성화
            if (_webApp.Environment.IsDevelopment())
            {
                _webApp.UseSwagger();
                _webApp.UseSwaggerUI(c =>
                {
                    c.SwaggerEndpoint("/swagger/v1/swagger.json", "CallManager API v1");
                    c.RoutePrefix = string.Empty;
                });
            }

            // HTTP 요청 파이프라인 구성
            _webApp.UseRouting();

            // CORS 활성화
            if (builder.Configuration.GetValue<bool>("CallManager:EnableCors", true))
            {
                _webApp.UseCors();
            }

            _webApp.UseAuthorization();
            _webApp.MapControllers();
            _webApp.MapHealthChecks("/health");
            
            // SignalR Hub 매핑
            _webApp.MapHub<CallEventHub>("/hubs/callEvents");

            // 서버 시작 - 조용히 실행 (로그 제거)
            var port = builder.Configuration.GetValue<int>("CallManager:Port", 25000);
            var urls = new[] { $"http://localhost:{port}" };

            _webApp.Urls.Clear();
            foreach (var url in urls)
            {
                _webApp.Urls.Add(url);
            }

            var webLogger = _webApp.Services.GetRequiredService<ILogger<Program>>();
            webLogger.LogInformation(
                "웹서버 리스닝 시작 - Environment={Environment}, Port={Port}, Urls=[{Urls}], ContentRoot={ContentRoot}",
                environment,
                port,
                string.Join(", ", urls),
                Directory.GetCurrentDirectory());

            await _webApp.RunAsync(cancellationToken);
        }
        catch (OperationCanceledException)
        {
            // 정상적인 취소, 무시
        }
        catch (Exception ex)
        {
            MessageBox.Show($"웹서버 시작 실패: {ex.Message}", "오류", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }

    public static bool IsWebServerRunning => _webApp != null;
    
}
