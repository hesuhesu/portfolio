using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.Extensions.Configuration;

namespace callManager;

/// <summary>%AppData%\CallManager\user-settings.json — COM/Auto + 녹음 캐치업 커서(비밀 제외).</summary>
public sealed class CallManagerUserSettingsDocument
{
    public SignatureUserSettings Signature { get; set; } = new();
    public CallManagerUiSettings CallManager { get; set; } = new();
    public RecordingCatchUpState RecordingCatchUp { get; set; } = new();
}

public sealed class SignatureUserSettings
{
    public int? ComPort { get; set; }
    public int? BaudRate { get; set; }
}

public sealed class CallManagerUiSettings
{
    public bool? AutoLogin { get; set; }
    public bool? AutoStartWebServer { get; set; }
    /// <summary>AI 녹음 업로드 on/off (트레이·설정에서 토글).</summary>
    public bool? EnableAiRecordingUpload { get; set; }
}

/// <summary>마지막 성공 시각 커서 + 최근 처리 결과.</summary>
public sealed class RecordingCatchUpState
{
    public DateTime? LastSuccessAtUtc { get; set; }
    public DateTime? LastAttemptAtUtc { get; set; }
    public string? LastAttemptDbid { get; set; }
    public string? LastAttemptStatus { get; set; }
    public List<RecordingCatchUpRecentItem> Recent { get; set; } = new();
}

public sealed class RecordingCatchUpRecentItem
{
    public string Dbid { get; set; } = string.Empty;
    public DateTime? CallAtUtc { get; set; }
    public string Status { get; set; } = string.Empty;
    public string? Error { get; set; }
    public DateTime AtUtc { get; set; }
}

/// <summary>AppData 사용자 설정 저장소. credentials.dat와 폴더는 같고 파일은 분리.</summary>
public static class CallManagerUserStore
{
    public const int CatchUpRecentMax = 200;
    public const int CatchUpInitialLookbackDays = 7;
    public const int CatchUpMaxQueueDefault = 2000;
    public const int DefaultComPort = 11;
    public const int DefaultBaudRate = 115200;

    private static readonly object FileLock = new();

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = true,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull
    };

    /// <summary>%AppData%\CallManager</summary>
    public static string DirectoryPath => Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),
        "CallManager");

    public static string UserSettingsPath => Path.Combine(DirectoryPath, "user-settings.json");

    /// <summary>자격증명과 동일 폴더(credentials.dat는 CredentialProtector가 담당).</summary>
    public static string CredentialsPath => Path.Combine(DirectoryPath, "credentials.dat");

    public static void EnsureDirectory()
    {
        Directory.CreateDirectory(DirectoryPath);
    }

    public static CallManagerUserSettingsDocument Load()
    {
        lock (FileLock)
        {
            EnsureDirectory();
            if (!File.Exists(UserSettingsPath))
            {
                return new CallManagerUserSettingsDocument();
            }

            try
            {
                string json = File.ReadAllText(UserSettingsPath);
                return JsonSerializer.Deserialize<CallManagerUserSettingsDocument>(json, JsonOptions)
                       ?? new CallManagerUserSettingsDocument();
            }
            catch
            {
                return new CallManagerUserSettingsDocument();
            }
        }
    }

    public static void Save(CallManagerUserSettingsDocument document)
    {
        lock (FileLock)
        {
            EnsureDirectory();
            TrimRecent(document.RecordingCatchUp);
            string json = JsonSerializer.Serialize(document, JsonOptions);
            File.WriteAllText(UserSettingsPath, json);
        }
    }

    /// <summary>AppData 우선, 없으면 configuration/기본 true.</summary>
    public static bool GetEnableAiRecordingUpload(IConfiguration? configuration = null)
    {
        bool? stored = Load().CallManager?.EnableAiRecordingUpload;
        if (stored.HasValue)
        {
            return stored.Value;
        }

        return configuration?.GetValue("CallManager:EnableAiRecordingUpload", true) ?? true;
    }

    /// <summary>트레이 토글용 — AppData에만 즉시 저장.</summary>
    public static void SetEnableAiRecordingUpload(bool enabled)
    {
        var document = Load();
        document.CallManager ??= new CallManagerUiSettings();
        document.CallManager.EnableAiRecordingUpload = enabled;
        Save(document);
    }

    /// <summary>EXE appsettings의 ComPort/Auto*를 AppData로 1회 복사(파일 없을 때만).</summary>
    public static void MigrateFromAppSettingsIfNeeded(IConfiguration? configuration)
    {
        if (configuration == null || File.Exists(UserSettingsPath))
        {
            return;
        }

        int comPort = configuration.GetValue("Signature:ComPort", DefaultComPort);
        int baudRate = configuration.GetValue("Signature:BaudRate", DefaultBaudRate);
        bool autoLogin = configuration.GetValue("CallManager:AutoLogin", false);
        bool autoStart = configuration.GetValue("CallManager:AutoStartWebServer", true);
        bool enableAiUpload = configuration.GetValue("CallManager:EnableAiRecordingUpload", true);

        bool differsFromDefaults = comPort != DefaultComPort
            || baudRate != DefaultBaudRate
            || autoLogin
            || !autoStart
            || !enableAiUpload;

        if (!differsFromDefaults)
        {
            return;
        }

        var doc = new CallManagerUserSettingsDocument
        {
            Signature = new SignatureUserSettings { ComPort = comPort, BaudRate = baudRate },
            CallManager = new CallManagerUiSettings
            {
                AutoLogin = autoLogin,
                AutoStartWebServer = autoStart,
                EnableAiRecordingUpload = enableAiUpload
            }
        };
        Save(doc);
    }

    /// <summary>캐치업 커서 시드: null이면 UtcNow - lookbackDays.</summary>
    public static DateTime EnsureCatchUpCursor(CallManagerUserSettingsDocument document, int lookbackDays = CatchUpInitialLookbackDays)
    {
        if (document.RecordingCatchUp.LastSuccessAtUtc.HasValue)
        {
            return document.RecordingCatchUp.LastSuccessAtUtc.Value;
        }

        DateTime seeded = DateTime.UtcNow.AddDays(-Math.Max(1, lookbackDays));
        document.RecordingCatchUp.LastSuccessAtUtc = seeded;
        Save(document);
        return seeded;
    }

    public static void RecordCatchUpAttempt(
        string dbid,
        string status,
        DateTime? callAtUtc,
        string? error,
        bool advanceSuccessCursor)
    {
        lock (FileLock)
        {
            var document = LoadUnlocked();
            DateTime now = DateTime.UtcNow;
            document.RecordingCatchUp.LastAttemptAtUtc = now;
            document.RecordingCatchUp.LastAttemptDbid = dbid;
            document.RecordingCatchUp.LastAttemptStatus = status;

            document.RecordingCatchUp.Recent.Insert(0, new RecordingCatchUpRecentItem
            {
                Dbid = dbid,
                CallAtUtc = callAtUtc,
                Status = status,
                Error = error,
                AtUtc = now
            });
            TrimRecent(document.RecordingCatchUp);

            if (advanceSuccessCursor)
            {
                DateTime cursorCandidate = callAtUtc ?? now;
                DateTime current = document.RecordingCatchUp.LastSuccessAtUtc ?? DateTime.MinValue;
                if (cursorCandidate > current)
                {
                    document.RecordingCatchUp.LastSuccessAtUtc = cursorCandidate;
                }
            }

            SaveUnlocked(document);
        }
    }

    public static bool WasRecentlyAttempted(string dbid, TimeSpan within)
    {
        var document = Load();
        RecordingCatchUpRecentItem? hit = document.RecordingCatchUp.Recent
            .FirstOrDefault(r => string.Equals(r.Dbid, dbid, StringComparison.Ordinal));
        if (hit == null)
        {
            return false;
        }

        return DateTime.UtcNow - hit.AtUtc < within;
    }

    /// <summary>appsettings + env + user-settings(마지막) ConfigurationBuilder.</summary>
    public static IConfigurationBuilder AddCallManagerJsonFiles(
        this IConfigurationBuilder builder,
        string exeBasePath,
        string environment)
    {
        EnsureDirectory();
        return builder
            .SetBasePath(exeBasePath)
            .AddJsonFile("appsettings.json", optional: false, reloadOnChange: true)
            .AddJsonFile($"appsettings.{environment}.json", optional: true, reloadOnChange: true)
            .AddEnvironmentVariables()
            .AddJsonFile(UserSettingsPath, optional: true, reloadOnChange: true);
    }

    private static CallManagerUserSettingsDocument LoadUnlocked()
    {
        EnsureDirectory();
        if (!File.Exists(UserSettingsPath))
        {
            return new CallManagerUserSettingsDocument();
        }

        try
        {
            string json = File.ReadAllText(UserSettingsPath);
            return JsonSerializer.Deserialize<CallManagerUserSettingsDocument>(json, JsonOptions)
                   ?? new CallManagerUserSettingsDocument();
        }
        catch
        {
            return new CallManagerUserSettingsDocument();
        }
    }

    private static void SaveUnlocked(CallManagerUserSettingsDocument document)
    {
        EnsureDirectory();
        TrimRecent(document.RecordingCatchUp);
        string json = JsonSerializer.Serialize(document, JsonOptions);
        File.WriteAllText(UserSettingsPath, json);
    }

    private static void TrimRecent(RecordingCatchUpState state)
    {
        if (state.Recent.Count > CatchUpRecentMax)
        {
            state.Recent = state.Recent.Take(CatchUpRecentMax).ToList();
        }
    }
}
