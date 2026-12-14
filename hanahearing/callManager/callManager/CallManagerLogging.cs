using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Serilog;
using Serilog.Extensions.Logging;

namespace callManager;

/// <summary>
/// WinForms(LoginForm)와 WebServer가 동일 Serilog 파일 sink로 INFO 이상을 기록한다.
/// </summary>
public static class CallManagerLogging
{
    private static ILoggerFactory? _loggerFactory;
    private static readonly object Lock = new();

    /// <summary>appsettings Serilog 설정 기반 로거 팩토리 (최소 Information).</summary>
    public static ILoggerFactory GetLoggerFactory(IConfiguration configuration)
    {
        lock (Lock)
        {
            if (_loggerFactory != null)
            {
                return _loggerFactory;
            }

            Log.Logger = new LoggerConfiguration()
                .ReadFrom.Configuration(configuration)
                .MinimumLevel.Information()
                .CreateLogger();

            _loggerFactory = new SerilogLoggerFactory(Log.Logger, dispose: false);
            return _loggerFactory;
        }
    }

    public static void CloseAndFlush()
    {
        Log.CloseAndFlush();
    }
}
