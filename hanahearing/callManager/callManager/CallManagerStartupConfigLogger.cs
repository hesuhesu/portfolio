using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace callManager;

/// <summary>
/// appsettings에서 읽은 실행 환경·API 대상 등 시작 설정을 파일 로그(Information)에 남긴다.
/// </summary>
public static class CallManagerStartupConfigLogger
{
    /// <summary>병합된 appsettings 값을 Information 레벨로 기록한다.</summary>
    public static void Log(IConfiguration configuration, ILogger logger, string environment, string configBasePath)
    {
        logger.LogInformation(
            "=== CallManager 시작 설정 === 환경: {Environment}, 설정 경로: {ConfigBasePath}, appsettings.{Environment}.json 병합",
            environment,
            configBasePath,
            environment);

        LogCallManagerSection(configuration, logger);
        LogKtApiSection(configuration, logger);
        LogSecuritySection(configuration, logger);
        LogSignatureSection(configuration, logger);
        LogHanaHearingBackendSection(configuration, logger);
        LogSerilogSection(configuration, logger);
    }

    private static void LogCallManagerSection(IConfiguration configuration, ILogger logger)
    {
        var section = configuration.GetSection("CallManager");
        string allowedOrigins = string.Join(", ", section.GetSection("AllowedOrigins").Get<string[]>() ?? Array.Empty<string>());

        logger.LogInformation(
            "[CallManager] Port={Port}, AllowedOrigins=[{AllowedOrigins}], EventHistoryLimit={EventHistoryLimit}, StateCleanupInterval={StateCleanupInterval}, CacheExpirationSeconds={CacheExpirationSeconds}, EnableCors={EnableCors}, AutoStartWebServer={AutoStartWebServer}, AutoLogin={AutoLogin}, EnableAiRecordingUpload={EnableAiRecordingUpload}",
            section.GetValue<int>("Port", 25000),
            allowedOrigins,
            section.GetValue<int>("EventHistoryLimit", 100),
            section.GetValue<string>("StateCleanupInterval") ?? "(미설정)",
            section.GetValue<int>("CacheExpirationSeconds", 1),
            section.GetValue<bool>("EnableCors", true),
            section.GetValue<bool>("AutoStartWebServer", true),
            section.GetValue<bool>("AutoLogin", true),
            section.GetValue<bool>("EnableAiRecordingUpload", true));
    }

    private static void LogKtApiSection(IConfiguration configuration, ILogger logger)
    {
        var section = configuration.GetSection("KTApi");

        logger.LogInformation(
            "[KTApi] ServerType={ServerType} (0=개발서버, 1=상용서버), UserId={UserId}, AuthKey={AuthKey}, Password={Password}, EnableAutoLogin={EnableAutoLogin}",
            section.GetValue<int>("ServerType", 1),
            MaskOrEmpty(section["UserId"]),
            MaskSecret(section["AuthKey"]),
            MaskSecret(section["Password"]),
            section.GetValue<bool>("EnableAutoLogin", false));
    }

    private static void LogSecuritySection(IConfiguration configuration, ILogger logger)
    {
        var section = configuration.GetSection("Security");

        logger.LogInformation(
            "[Security] UseWindowsCredentialManager={UseWindowsCredentialManager}, EncryptLocalCredentials={EncryptLocalCredentials}",
            section.GetValue<bool>("UseWindowsCredentialManager", true),
            section.GetValue<bool>("EncryptLocalCredentials", true));
    }

    private static void LogSignatureSection(IConfiguration configuration, ILogger logger)
    {
        var section = configuration.GetSection("Signature");
        var imageFormats = section.GetSection("ImageFormats");

        logger.LogInformation(
            "[Signature] ComPort={ComPort}, BaudRate={BaudRate}, SaveDirectory={SaveDirectory}, EnableFileSave={EnableFileSave}, RequestTimeout={RequestTimeout}, CleanupInterval={CleanupInterval}, MaxActiveRequests={MaxActiveRequests}, CleanupHistoryLimit={CleanupHistoryLimit}, EnablePng={EnablePng}, EnableSvg={EnableSvg}, KeepOriginalBmp={KeepOriginalBmp}",
            section.GetValue<int>("ComPort", 11),
            section.GetValue<int>("BaudRate", 115200),
            section["SaveDirectory"] ?? "(미설정)",
            section.GetValue<bool>("EnableFileSave", true),
            section.GetValue<string>("RequestTimeout") ?? "(미설정)",
            section.GetValue<string>("CleanupInterval") ?? "(미설정)",
            section.GetValue<int>("MaxActiveRequests", 50),
            section.GetValue<int>("CleanupHistoryLimit", 50),
            imageFormats.GetValue<bool>("EnablePng", true),
            imageFormats.GetValue<bool>("EnableSvg", true),
            imageFormats.GetValue<bool>("KeepOriginalBmp", true));
    }

    private static void LogHanaHearingBackendSection(IConfiguration configuration, ILogger logger)
    {
        var section = configuration.GetSection("HanaHearingBackend");

        logger.LogInformation(
            "[HanaHearingBackend] BaseUrl={BaseUrl}, LocalSaveDirectory={LocalSaveDirectory}, RecordingRetentionDays={RecordingRetentionDays}, TranscriptPollingDelaySeconds={TranscriptPollingDelaySeconds}, RequestTimeoutSeconds={RequestTimeoutSeconds}",
            section["BaseUrl"] ?? "(미설정)",
            section["LocalSaveDirectory"] ?? "(미설정)",
            section.GetValue<int>("RecordingRetentionDays", 7),
            section.GetValue<int>("TranscriptPollingDelaySeconds", 3),
            section.GetValue<int>("RequestTimeoutSeconds", 30));
    }

    private static void LogSerilogSection(IConfiguration configuration, ILogger logger)
    {
        string? logFilePath = configuration["Serilog:WriteTo:1:Args:path"];
        string defaultLevel = configuration["Serilog:MinimumLevel:Default"] ?? "(미설정)";

        logger.LogInformation(
            "[Serilog] MinimumLevel.Default={DefaultLevel}, LogFilePath={LogFilePath}",
            defaultLevel,
            logFilePath ?? "(미설정)");
    }

    private static string MaskOrEmpty(string? value) =>
        string.IsNullOrWhiteSpace(value) ? "(비어있음)" : value;

    private static string MaskSecret(string? value) =>
        string.IsNullOrWhiteSpace(value) ? "(비어있음)" : "(설정됨)";
}
