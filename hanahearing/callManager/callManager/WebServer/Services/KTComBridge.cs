using System;
using System.Collections.Concurrent;
using System.Text.Json;
using System.Threading;
using System.Threading.Channels;
using System.Threading.Tasks;
using System.Windows.Forms;
using AxKTPCBizLib;
using callManager.WebServer.Models;
using callManager.WebServer.Services.Base;
using callManager.WebServer.Services.Interfaces;
using callManager.WebServer.Utilities;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using KTPCBizLib;
using System.Diagnostics;

namespace callManager.WebServer.Services;

/// <summary>
/// KT COM API 브리지 구현 - STA 스레드 지원 및 기본 구현 통합
/// </summary>
public partial class KTComBridge : PerformanceMonitoredService, IKTComBridge, IDisposable
{
    // KT COM 기능 플래그 통합값 (요청된 모드 전체 활성화)
    private const int ApiModeAllFlags =
        0x00000004 | // EventSyncCallMemo 이벤트
        // 0x00000010 | // RSA 인증 활성화
        0x00000100 | // 레코딩 청취/다운로드 권한 분리
        0x00001000 | // EventV2CID 활성화
        0x00002000 | // EventV2CTC 활성화
        0x00004000 | // EventV2DTC 활성화
        0x00008000;  // EventV2Record 활성화

    /// <summary>GetRecord 메타 대기 상한(초). 0이면 재시도 없이 단발만.</summary>
    private const int RecordingRecordMetaMaxWaitSeconds = 180;

    /// <summary>GetRecord 재시도 간격(ms).</summary>
    private const int RecordingRecordMetaPollIntervalMs = 1500;

    private AxKTPCBizX? _ktApi;
    private readonly IEventManager _eventManager;
    private readonly IConfiguration _configuration;
    private readonly KTRecordingUploadService _recordingUploadService;
    private readonly RecordingManifestService? _recordingManifestService;
    private readonly Control? _containerControl;  // 하위 호환: LoginForm panel (COM 호스트로는 미사용)
    private bool _isConnected = false;
    private string _currentUserId = string.Empty;
    private bool _disposed = false;
    private readonly DateTime _creationTime = DateTime.UtcNow;

    // 오류 추적
    private readonly ConcurrentDictionary<string, DateTime> _lastErrorLog = new();
    private readonly ConcurrentDictionary<string, byte> _recordingUploadInFlight = new();
    /// <summary>GetRecord/GetRecordFile 등 COM 녹음 수집 직렬화 (병렬 Task.Run → COMException·프로세스 크래시 방지).</summary>
    private readonly SemaphoreSlim _recordingComGate = new(1, 1);

    /// <summary>EventSyncRecord 캐치업 직렬 큐 (바운디드 Channel).</summary>
    private Channel<string>? _recordingCatchUpChannel;
    private readonly ConcurrentDictionary<string, byte> _recordingCatchUpQueued = new(StringComparer.Ordinal);
    private readonly object _recordingCatchUpWorkerLock = new();
    private Task? _recordingCatchUpWorker;
    private CancellationTokenSource? _recordingCatchUpCts;

    /// <summary>동일 DBID 다회선 CID sticky-200 (한 번 200이면 407로 강등하지 않음).</summary>
    private readonly CidAnswerTracker _cidAnswerTracker = new();

    /// <summary>GetPhoneList 기준 메인 외부번호(070 아님) — EventV2CID UI 팬아웃 필터.</summary>
    private volatile string? _mainExternalPhoneDisplay;
    private IReadOnlyList<string> _mainExternalMatchDigits = Array.Empty<string>();
    private readonly object _mainExternalPhoneLock = new();

    public event EventHandler<CallEvent>? CallEventReceived;
    public event EventHandler<LoginStatusChangedEventArgs>? LoginStatusChanged;
    public bool IsConnected => _isConnected;

    public KTComBridge(
        IEventManager eventManager,
        ILogger<KTComBridge> logger,
        IConfiguration configuration,
        Control? containerControl = null,
        RecordingManifestService? manifestService = null)
        : base(logger)
    {
        _eventManager = eventManager;
        _configuration = configuration;
        _recordingManifestService = manifestService;
        _recordingUploadService = new KTRecordingUploadService(logger, configuration, manifestService);
        _containerControl = containerControl;

        // 성능 카운터 초기화
        InitializePerformanceCounters();

        var instanceId = GetHashCode().ToString("X8");
        _logger.LogInformation(
            "🔧 KTComBridge 생성됨 - Instance: {InstanceId}, EventManager: {EventManagerType}, Thread: {ThreadId}({ThreadApartment}), RecordingMetaWait: {RecWaitSec}s / {RecPollMs}ms (고정 상수)",
            instanceId,
            eventManager.GetType().Name,
            Thread.CurrentThread.ManagedThreadId,
            Thread.CurrentThread.GetApartmentState(),
            RecordingRecordMetaMaxWaitSeconds,
            RecordingRecordMetaPollIntervalMs);
    }

    /// <summary>
    /// 성능 카운터 초기화
    /// </summary>
    private void InitializePerformanceCounters()
    {
        _performanceCounters["com_operations_total"] = 0;
        _performanceCounters["com_operations_success"] = 0;
        _performanceCounters["com_operations_failed"] = 0;
        _performanceCounters["events_received_total"] = 0;
        _performanceCounters["events_processed_success"] = 0;
        _performanceCounters["events_processed_failed"] = 0;
        _performanceCounters["login_attempts"] = 0;
        _performanceCounters["login_failures"] = 0;
        _performanceCounters["phone_registrations"] = 0;
        _performanceCounters["phone_registration_failures"] = 0;

        _logger.LogDebug("성능 카운터 초기화 완료");
    }

    /// <summary>
    /// 성능 카운터 업데이트 (오버라이드 - 스로틀링된 에러 로깅 사용)
    /// </summary>
    protected override void UpdatePerformanceCounter(string counterName, long increment = 1)
    {
        try
        {
            _performanceCounters.AddOrUpdate(counterName, increment, (key, value) => value + increment);
        }
        catch (Exception ex)
        {
            LogErrorWithThrottling("performance_counter_update", "성능 카운터 업데이트 중 오류", ex, TimeSpan.FromMinutes(1));
        }
    }

    /// <summary>
    /// 제한된 빈도로 오류 로깅 (스팸 방지)
    /// </summary>
    private void LogErrorWithThrottling(string errorKey, string message, Exception ex, TimeSpan throttleInterval)
    {
        var now = DateTime.UtcNow;
        var lastLogTime = _lastErrorLog.GetValueOrDefault(errorKey, DateTime.MinValue);

        if (now - lastLogTime >= throttleInterval)
        {
            _lastErrorLog[errorKey] = now;
            _logger.LogError(ex, message + " - ErrorKey: {ErrorKey}", errorKey);
        }
    }

    /// <summary>
    /// COM 컴포넌트 초기화 — 항상 전용 STA(비 UI)에서 AxHost를 생성한다.
    /// </summary>
    public async Task<bool> InitializeAsync()
    {
        var correlationId = CorrelationIdGenerator.Generate("init");
        using var op = new OperationContext(_logger, "🚀 KT COM API 초기화", correlationId);

        try
        {
            _logger.LogInformation(
                "Thread: {ThreadId}({ThreadApartment}) — COM은 전용 STA로 초기화",
                Thread.CurrentThread.ManagedThreadId,
                Thread.CurrentThread.GetApartmentState());

            UpdatePerformanceCounter("com_operations_total");

            // UI STA(LoginForm)에 AxHost를 붙이지 않음 — GetRecordFile 등이 UI를 막지 않도록
            bool result = await InitializeWithSTAThreadAsync(correlationId);

            if (result)
            {
                UpdatePerformanceCounter("com_operations_success");
                op.Complete();
            }
            else
            {
                UpdatePerformanceCounter("com_operations_failed");
                op.Fail("KT COM API 초기화 실패");
            }

            return result;
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("com_operations_failed");
            _logger.LogError(ex, "KT COM API 초기화 중 예상치 못한 오류");
            op.Fail("KT COM API 초기화 예외");
            return false;
        }
    }

    /// <summary>
    /// STA 스레드에서 초기화
    /// </summary>
    private async Task<bool> InitializeWithSTAThreadAsync(string correlationId)
    {
        var sw = Stopwatch.StartNew();

        try
        {
            _logger.LogInformation("전용 STA 스레드 초기화 시작 - CorrelationId: {CorrelationId}", correlationId);
            if (_containerControl != null)
            {
                _logger.LogDebug(
                    "LoginForm container 인자는 무시됨(COM은 전용 STA 호스트) - CorrelationId: {CorrelationId}",
                    correlationId);
            }

            _initializationTcs = new TaskCompletionSource<bool>();

            // STA 스레드 생성 및 시작
            _staThread = new Thread(() => STAThreadProc(correlationId))
            {
                Name = "KT COM STA Thread",
                IsBackground = true
            };
            _staThread.SetApartmentState(ApartmentState.STA);
            _staThread.Start();

            _logger.LogDebug("STA 스레드 시작됨 - ThreadId: {ThreadId}, CorrelationId: {CorrelationId}",
                _staThread.ManagedThreadId, correlationId);

            // 초기화 완료 대기 (30초 타임아웃)
            using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(30));
            var initTask = _initializationTcs.Task;
            var timeoutTask = Task.Delay(Timeout.Infinite, cts.Token);

            var completedTask = await Task.WhenAny(initTask, timeoutTask);

            if (completedTask == timeoutTask)
            {
                sw.Stop();
                _logger.LogError("❌ STA 스레드 초기화 타임아웃 (30초) - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                    sw.ElapsedMilliseconds, correlationId);
                return false;
            }

            var result = await initTask;
            sw.Stop();
            _logger.LogInformation("STA 스레드 초기화 결과: {Result} - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                result, sw.ElapsedMilliseconds, correlationId);

            return result;
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ STA 스레드 초기화 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
            return false;
        }
    }





    /// <summary>
    /// 로그인 (자격증명 제공)
    /// </summary>
    public async Task<bool> LoginAsync(string authKey, string userId, string password)
    {
        var sw = Stopwatch.StartNew();
        var correlationId = CorrelationIdGenerator.Generate("login");

        try
        {
            _logger.LogInformation("🔐 로그인 시작 - UserId: {UserId}, Thread: {ThreadId}, CorrelationId: {CorrelationId}",
                userId, Thread.CurrentThread.ManagedThreadId, correlationId);

            UpdatePerformanceCounter("login_attempts");
            UpdatePerformanceCounter("com_operations_total");

            if (_ktApi == null)
            {
                _logger.LogInformation("KT API 미초기화 - 자동 초기화 시도, CorrelationId: {CorrelationId}", correlationId);
                var initResult = await InitializeAsync();

                if (!initResult)
                {
                    UpdatePerformanceCounter("login_failures");
                    UpdatePerformanceCounter("com_operations_failed");
                    sw.Stop();
                    _logger.LogError("❌ 로그인 실패 - KT API 초기화 실패, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                        sw.ElapsedMilliseconds, correlationId);
                    return false;
                }
            }

            if (_ktApi == null)
            {
                UpdatePerformanceCounter("login_failures");
                UpdatePerformanceCounter("com_operations_failed");
                sw.Stop();
                _logger.LogError("❌ 로그인 실패 - KT API 초기화 후에도 null, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                    sw.ElapsedMilliseconds, correlationId);
                return false;
            }

            var serverType = _configuration.GetValue<int>("KTApi:ServerType", 0);
            _logger.LogDebug("KT API 로그인 호출 - ServerType: {ServerType}, UserId: {UserId}, CorrelationId: {CorrelationId}",
                serverType, userId, correlationId);

            // STA 스레드에서 Login 실행
            var result = await InvokeOnSTAThread(() =>
            {
                var loginSw = Stopwatch.StartNew();
                try
                {
                    var loginResult = _ktApi.Login(serverType, authKey, userId, password);
                    loginSw.Stop();
                    _logger.LogDebug("KT API Login() 호출 완료 - Result: {Result}, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                        loginResult, loginSw.ElapsedMilliseconds, correlationId);
                    return loginResult;
                }
                catch (Exception ex)
                {
                    loginSw.Stop();
                    _logger.LogError(ex, "KT API Login() 호출 중 COM 예외 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                        loginSw.ElapsedMilliseconds, correlationId);
                    throw;
                }
            });

            _logger.LogInformation("KT API Login() 결과 - ResultCode: {Result}, CorrelationId: {CorrelationId}", result, correlationId);

            bool success = false;
            string resultMessage = "";

            switch (result)
            {
                case 200:
                    _currentUserId = userId;
                    success = true;
                    resultMessage = "로그인 요청 성공 - EventLogin 대기 중";
                    _logger.LogInformation("✅ 로그인 요청 성공 - UserId: {UserId}, EventLogin으로 최종 상태 확인 예정, CorrelationId: {CorrelationId}",
                        userId, correlationId);
                    break;

                case 301:
                    resultMessage = "중복 로그인 감지 - 자동 해제 시도";
                    _logger.LogWarning("⚠️ 중복 로그인 감지 - 다른 위치에서 로그인됨, 자동 해제 시도, CorrelationId: {CorrelationId}", correlationId);

                    var kickOutResult = await LoginKickOutAsync(correlationId);
                    if (kickOutResult)
                    {
                        _logger.LogInformation("중복 로그인 해제 성공 - 재시도, CorrelationId: {CorrelationId}", correlationId);
                        // 재시도
                        return await LoginAsync(authKey, userId, password);
                    }
                    else
                    {
                        resultMessage = "중복 로그인 해제 실패";
                        _logger.LogError("중복 로그인 해제 실패, CorrelationId: {CorrelationId}", correlationId);
                    }
                    break;

                case 401:
                    resultMessage = "미등록된 사용자 ID";
                    _logger.LogWarning("❌ 로그인 실패 - 미등록된 ID: {UserId}, CorrelationId: {CorrelationId}", userId, correlationId);
                    break;

                case 405:
                    resultMessage = "잘못된 비밀번호";
                    _logger.LogWarning("❌ 로그인 실패 - 잘못된 비밀번호: {UserId}, CorrelationId: {CorrelationId}", userId, correlationId);
                    break;

                default:
                    resultMessage = $"알 수 없는 오류 (코드: {result})";
                    _logger.LogWarning("❌ 로그인 실패 - 알 수 없는 결과 코드: {Result}, UserId: {UserId}, CorrelationId: {CorrelationId}",
                        result, userId, correlationId);
                    break;
            }

            if (success)
            {
                UpdatePerformanceCounter("com_operations_success");
            }
            else
            {
                UpdatePerformanceCounter("login_failures");
                UpdatePerformanceCounter("com_operations_failed");
            }

            sw.Stop();
            _logger.LogInformation("{Status} 로그인 결과 - UserId: {UserId}, Message: {Message}, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                success ? "✅" : "❌", userId, resultMessage, sw.ElapsedMilliseconds, correlationId);

            return success;
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("login_failures");
            UpdatePerformanceCounter("com_operations_failed");
            sw.Stop();
            _logger.LogError(ex, "❌ 로그인 중 예상치 못한 오류 - UserId: {UserId}, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                userId, sw.ElapsedMilliseconds, correlationId);
            return false;
        }
    }

    /// <summary>
    /// 로그인 (설정 파일에서 자격증명 읽기)
    /// </summary>
    public async Task<bool> LoginAsync()
    {
        var correlationId = CorrelationIdGenerator.Generate("config_login");

        try
        {
            var authKey = _configuration["KTApi:AuthKey"];
            var userId = _configuration["KTApi:UserId"];
            var password = _configuration["KTApi:Password"];

            _logger.LogDebug("설정 파일에서 자격증명 로딩 - CorrelationId: {CorrelationId}", correlationId);

            if (string.IsNullOrEmpty(authKey))
            {
                _logger.LogError("❌ 설정 파일 로그인 실패 - AuthKey가 비어있음, CorrelationId: {CorrelationId}", correlationId);
                return false;
            }

            if (string.IsNullOrEmpty(userId))
            {
                _logger.LogError("❌ 설정 파일 로그인 실패 - UserId가 비어있음, CorrelationId: {CorrelationId}", correlationId);
                return false;
            }

            if (string.IsNullOrEmpty(password))
            {
                _logger.LogError("❌ 설정 파일 로그인 실패 - Password가 비어있음, CorrelationId: {CorrelationId}", correlationId);
                return false;
            }

            _logger.LogInformation("설정 파일 자격증명으로 로그인 시도 - UserId: {UserId}, CorrelationId: {CorrelationId}",
                userId, correlationId);

            return await LoginAsync(authKey, userId, password);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "❌ 설정 파일 로그인 중 오류 발생 - CorrelationId: {CorrelationId}", correlationId);
            return false;
        }
    }

    /// <summary>
    /// 중복 로그인 해제
    /// </summary>
    public async Task<bool> LoginKickOutAsync(string? parentCorrelationId = null)
    {
        var sw = Stopwatch.StartNew();
        var correlationId = parentCorrelationId ?? CorrelationIdGenerator.Generate("kickout");

        try
        {
            if (_ktApi == null)
            {
                _logger.LogError("❌ LoginKickOut 실패 - KT API가 null, CorrelationId: {CorrelationId}", correlationId);
                return false;
            }

            _logger.LogInformation("🔓 중복 로그인 해제 시작 - CorrelationId: {CorrelationId}", correlationId);
            UpdatePerformanceCounter("com_operations_total");

            var result = await InvokeOnSTAThread(() =>
            {
                var kickoutSw = Stopwatch.StartNew();
                try
                {
                    var kickoutResult = _ktApi.LoginKickOut();
                    kickoutSw.Stop();
                    _logger.LogDebug("KT API LoginKickOut() 호출 완료 - Result: {Result}, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                        kickoutResult, kickoutSw.ElapsedMilliseconds, correlationId);
                    return kickoutResult;
                }
                catch (Exception ex)
                {
                    kickoutSw.Stop();
                    _logger.LogError(ex, "KT API LoginKickOut() 호출 중 COM 예외 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                        kickoutSw.ElapsedMilliseconds, correlationId);
                    throw;
                }
            });

            var success = result == 200;

            if (success)
            {
                UpdatePerformanceCounter("com_operations_success");
            }
            else
            {
                UpdatePerformanceCounter("com_operations_failed");
            }

            sw.Stop();
            _logger.LogInformation("{Status} 중복 로그인 해제 결과 - Result: {Result}, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                success ? "✅" : "❌", result, sw.ElapsedMilliseconds, correlationId);

            return success;
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("com_operations_failed");
            sw.Stop();
            _logger.LogError(ex, "❌ 중복 로그인 해제 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
            return false;
        }
    }

    /// <summary>
    /// 로그아웃
    /// </summary>
    public async Task<bool> LogoutAsync()
    {
        var sw = Stopwatch.StartNew();
        var correlationId = CorrelationIdGenerator.Generate("logout");

        try
        {
            if (_ktApi == null)
            {
                _logger.LogWarning("로그아웃 요청 - 이미 KT API가 null, CorrelationId: {CorrelationId}", correlationId);
                return true;
            }

            _logger.LogInformation("🔒 로그아웃 시작 - UserId: {UserId}, CorrelationId: {CorrelationId}",
                _currentUserId, correlationId);

            UpdatePerformanceCounter("com_operations_total");

            await InvokeOnSTAThread(() =>
            {
                var logoutSw = Stopwatch.StartNew();
                try
                {
                    _ktApi.Logout();
                    logoutSw.Stop();
                    _logger.LogDebug("KT API Logout() 호출 완료 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                        logoutSw.ElapsedMilliseconds, correlationId);
                    return true;
                }
                catch (Exception ex)
                {
                    logoutSw.Stop();
                    _logger.LogError(ex, "KT API Logout() 호출 중 COM 예외 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                        logoutSw.ElapsedMilliseconds, correlationId);
                    throw;
                }
            });

            _logger.LogInformation("로그아웃 요청 완료 - EventLogin으로 최종 상태 확인 예정, CorrelationId: {CorrelationId}", correlationId);
            _currentUserId = string.Empty;

            UpdatePerformanceCounter("com_operations_success");
            sw.Stop();
            _logger.LogInformation("✅ 로그아웃 성공 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);

            return true;
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("com_operations_failed");
            sw.Stop();
            _logger.LogError(ex, "❌ 로그아웃 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
            return false;
        }
    }


    #region Helper Methods

    /// <summary>
    /// 전화번호 서비스 초기화
    /// </summary>
    private async Task InitializePhoneServices(string? parentCorrelationId = null)
    {
        var sw = Stopwatch.StartNew();
        var correlationId = parentCorrelationId ?? CorrelationIdGenerator.Generate("phone_init");

        try
        {
            _logger.LogInformation("📱 전화번호 서비스 초기화 시작 - CorrelationId: {CorrelationId}", correlationId);

            if (_ktApi == null)
            {
                _logger.LogError("❌ 전화번호 서비스 초기화 실패 - KT API가 null, CorrelationId: {CorrelationId}", correlationId);
                return;
            }

            UpdatePerformanceCounter("com_operations_total");

            // STA 스레드에서 전화번호 목록 가져오기
            var phoneList = await InvokeOnSTAThread(() =>
            {
                var phoneListSw = Stopwatch.StartNew();
                try
                {
                    var result = _ktApi.GetPhoneList();
                    phoneListSw.Stop();
                    _logger.LogDebug("KT API GetPhoneList() 호출 완료 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                        phoneListSw.ElapsedMilliseconds, correlationId);
                    return result;
                }
                catch (Exception ex)
                {
                    phoneListSw.Stop();
                    _logger.LogError(ex, "KT API GetPhoneList() 호출 중 COM 예외 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                        phoneListSw.ElapsedMilliseconds, correlationId);
                    throw;
                }
            });

            if (phoneList != null)
            {
                Array phoneArray = (Array)phoneList;
                _logger.LogInformation("전화번호 목록 조회 성공 - Count: {PhoneCount}개, CorrelationId: {CorrelationId}",
                    phoneArray.Length, correlationId);

                if (phoneArray.Length > 0)
                {
                    var registeredCount = 0;
                    var failedCount = 0;
                    var phoneEntries = new List<MainExternalPhoneSelector.PhoneListEntry>(phoneArray.Length);

                    // 각 전화번호 정보 로깅 및 수신번호 등록
                    for (int i = 0; i < phoneArray.Length; i++)
                    {
                        try
                        {
                            object phoneObj = phoneArray.GetValue(i) ?? throw new InvalidOperationException("Phone object is null");
                            dynamic phone = phoneObj;

                            // IKTDPhone 인터페이스 속성들
                            string telnum = phone.Telnum?.ToString() ?? "";
                            // TelnumPrt: Interop에 없을 수 있어 InvokeMember best-effort
                            string telnumPrt = TryReadComProperty(phoneObj, "TelnumPrt", out object? telnumPrtRaw)
                                ? telnumPrtRaw?.ToString() ?? ""
                                : "(속성 없음)";
                            bool canReceiveCID = Convert.ToBoolean(phone.Cid ?? false);
                            bool isMainNum = Convert.ToBoolean(phone.Mainnum ?? false);

                            phoneEntries.Add(new MainExternalPhoneSelector.PhoneListEntry(telnum, telnumPrt, isMainNum));

                            // 로그인 직후 GetPhoneList 결과 확인용 (Telnum / TelnumPrt)
                            _logger.LogInformation(
                                "GetPhoneList[{Index}/{Count}] Telnum={Telnum}, TelnumPrt={TelnumPrt}, Cid={CanReceiveCID}, Mainnum={IsMainNum}, Type={PhoneType}, CorrelationId: {CorrelationId}",
                                i + 1, phoneArray.Length, telnum, telnumPrt, canReceiveCID, isMainNum,
                                phoneObj.GetType().FullName ?? phoneObj.GetType().Name, correlationId);

                            // CID 수신 가능한 번호를 수신번호로 등록
                            if (canReceiveCID && !string.IsNullOrEmpty(telnum))
                            {
                                var setResult = await InvokeOnSTAThread(() =>
                                {
                                    var setPhoneSw = Stopwatch.StartNew();
                                    try
                                    {
                                        var result = _ktApi.SetRecvPhone(telnum);
                                        setPhoneSw.Stop();
                                        _logger.LogTrace("KT API SetRecvPhone({Telnum}) 호출 완료 - Result: {Result}, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                                            telnum, result, setPhoneSw.ElapsedMilliseconds, correlationId);
                                        return result;
                                    }
                                    catch (Exception ex)
                                    {
                                        setPhoneSw.Stop();
                                        _logger.LogError(ex, "KT API SetRecvPhone({Telnum}) 호출 중 COM 예외 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                                            telnum, setPhoneSw.ElapsedMilliseconds, correlationId);
                                        throw;
                                    }
                                });

                                UpdatePerformanceCounter("com_operations_total");

                                switch (setResult)
                                {
                                    case 200:
                                        registeredCount++;
                                        UpdatePerformanceCounter("phone_registrations");
                                        UpdatePerformanceCounter("com_operations_success");
                                        _logger.LogInformation("✅ 수신번호 등록 성공 - {Telnum} (#{Index}), CorrelationId: {CorrelationId}",
                                            telnum, i + 1, correlationId);
                                        break;
                                    case 0:
                                        failedCount++;
                                        UpdatePerformanceCounter("phone_registration_failures");
                                        UpdatePerformanceCounter("com_operations_failed");
                                        _logger.LogError("❌ 수신번호 등록 실패 - {Telnum}: 일반 오류 (코드: 0), CorrelationId: {CorrelationId}",
                                            telnum, correlationId);
                                        break;
                                    case 2000:
                                        failedCount++;
                                        UpdatePerformanceCounter("phone_registration_failures");
                                        UpdatePerformanceCounter("com_operations_failed");
                                        _logger.LogError("❌ 수신번호 등록 실패 - {Telnum}: 로그인되지 않음 (코드: 2000), CorrelationId: {CorrelationId}",
                                            telnum, correlationId);
                                        break;
                                    case 3001:
                                        failedCount++;
                                        UpdatePerformanceCounter("phone_registration_failures");
                                        UpdatePerformanceCounter("com_operations_failed");
                                        _logger.LogError("❌ 수신번호 등록 실패 - {Telnum}: 잘못된 번호 형식 (코드: 3001), CorrelationId: {CorrelationId}",
                                            telnum, correlationId);
                                        break;
                                    case 4005:
                                        failedCount++;
                                        UpdatePerformanceCounter("phone_registration_failures");
                                        UpdatePerformanceCounter("com_operations_failed");
                                        _logger.LogError("❌ 수신번호 등록 실패 - {Telnum}: 유효하지 않은 번호 (코드: 4005), CorrelationId: {CorrelationId}",
                                            telnum, correlationId);
                                        break;
                                    case 4004:
                                        failedCount++;
                                        UpdatePerformanceCounter("phone_registration_failures");
                                        UpdatePerformanceCounter("com_operations_failed");
                                        _logger.LogError("❌ 수신번호 등록 실패 - {Telnum}: 최대 개수 초과 (32개 제한) (코드: 4004), CorrelationId: {CorrelationId}",
                                            telnum, correlationId);
                                        break;
                                    default:
                                        failedCount++;
                                        UpdatePerformanceCounter("phone_registration_failures");
                                        UpdatePerformanceCounter("com_operations_failed");
                                        _logger.LogWarning("⚠️ 수신번호 등록 - {Telnum}: 알 수 없는 결과 (코드: {Result}), CorrelationId: {CorrelationId}",
                                            telnum, setResult, correlationId);
                                        break;
                                }
                            }
                            else
                            {
                                _logger.LogDebug("수신번호 등록 건너뜀 - {Telnum}: CID불가능 또는 빈 번호, CorrelationId: {CorrelationId}",
                                    telnum, correlationId);
                            }
                        }
                        catch (Exception ex)
                        {
                            failedCount++;
                            _logger.LogError(ex, "전화번호 처리 중 오류 - Index: {Index}, CorrelationId: {CorrelationId}",
                                i, correlationId);
                        }
                    }

                    _logger.LogInformation("전화번호 등록 완료 - 성공: {RegisteredCount}개, 실패: {FailedCount}개, CorrelationId: {CorrelationId}",
                        registeredCount, failedCount, correlationId);

                    RememberMainExternalPhone(phoneEntries, correlationId);

                    // 등록된 수신번호 목록 확인
                    await VerifyRegisteredPhones(correlationId);
                }
                else
                {
                    _logger.LogWarning("⚠️ 사용 가능한 전화번호가 없음 - CorrelationId: {CorrelationId}", correlationId);
                }
            }
            else
            {
                UpdatePerformanceCounter("com_operations_failed");
                _logger.LogWarning("⚠️ GetPhoneList()가 null 반환 - CorrelationId: {CorrelationId}", correlationId);
            }

            sw.Stop();
            _logger.LogInformation("✅ 전화번호 서비스 초기화 완료 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("com_operations_failed");
            sw.Stop();
            _logger.LogError(ex, "❌ 전화번호 서비스 초기화 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
    }

    /// <summary>
    /// GetPhoneList에서 070이 아닌 TelnumPrt(또는 Telnum)을 메인 외부번호로 보관 — EventV2CID 팬아웃 필터용.
    /// </summary>
    private void RememberMainExternalPhone(
        IReadOnlyList<MainExternalPhoneSelector.PhoneListEntry> phoneEntries,
        string correlationId)
    {
        MainExternalPhoneSelector.Selection? selection = MainExternalPhoneSelector.Select(phoneEntries);
        lock (_mainExternalPhoneLock)
        {
            if (selection == null)
            {
                _mainExternalPhoneDisplay = null;
                _mainExternalMatchDigits = Array.Empty<string>();
                _logger.LogWarning(
                    "메인 외부번호(non-070)를 찾지 못함 — EventV2CID 팬아웃 필터 비활성, CorrelationId: {CorrelationId}",
                    correlationId);
                return;
            }

            _mainExternalPhoneDisplay = selection.DisplayNumber;
            _mainExternalMatchDigits = selection.MatchDigitKeys;
        }

        _logger.LogInformation(
            "메인 외부번호 선정 — Display={Display}, LineTelnum={LineTelnum}, MatchKeys=[{MatchKeys}], CorrelationId: {CorrelationId}",
            selection.DisplayNumber,
            selection.LineTelnum,
            string.Join(",", selection.MatchDigitKeys),
            correlationId);
    }

    /// <summary>EventV2CID Callee가 메인 외부번호(또는 동일 회선 Telnum)인지.</summary>
    private bool IsMainExternalFocusCallee(string? callee)
    {
        IReadOnlyList<string> keys;
        lock (_mainExternalPhoneLock)
        {
            keys = _mainExternalMatchDigits;
        }

        if (keys.Count == 0)
        {
            // 미선정 시 필터하지 않음(기존 동작)
            return true;
        }

        return MainExternalPhoneSelector.MatchesFocus(callee, keys);
    }

    /// <summary>
    /// 등록된 수신번호 목록 확인
    /// </summary>
    private async Task VerifyRegisteredPhones(string correlationId)
    {
        try
        {
            UpdatePerformanceCounter("com_operations_total");

            var recvPhoneList = await InvokeOnSTAThread(() =>
            {
                var recvPhoneListSw = Stopwatch.StartNew();
                try
                {
                    var result = _ktApi!.GetRecvPhone();
                    recvPhoneListSw.Stop();
                    _logger.LogTrace("KT API GetRecvPhone() 호출 완료 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                        recvPhoneListSw.ElapsedMilliseconds, correlationId);
                    return result;
                }
                catch (Exception ex)
                {
                    recvPhoneListSw.Stop();
                    _logger.LogError(ex, "KT API GetRecvPhone() 호출 중 COM 예외 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                        recvPhoneListSw.ElapsedMilliseconds, correlationId);
                    throw;
                }
            });

            if (recvPhoneList != null)
            {
                Array recvArray = (Array)recvPhoneList;
                _logger.LogInformation("✅ 수신번호 등록 확인 - 총 {RecvPhoneCount}개 번호가 등록됨, CorrelationId: {CorrelationId}",
                    recvArray.Length, correlationId);

                for (int i = 0; i < recvArray.Length; i++)
                {
                    try
                    {
                        dynamic recvPhone = recvArray.GetValue(i) ?? throw new InvalidOperationException("Recv phone object is null");
                        var phoneNumber = (recvPhone.Callee?.ToString() ?? "Unknown") as string ?? "Unknown";
                        _logger.LogInformation("  📞 등록된 수신번호 #{Index}: {PhoneNumber}, CorrelationId: {CorrelationId}",
                            i + 1, phoneNumber, correlationId);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "수신번호 정보 조회 중 오류 - Index: {Index}, CorrelationId: {CorrelationId}",
                            i, correlationId);
                    }
                }

                UpdatePerformanceCounter("com_operations_success");

                if (recvArray.Length == 0)
                {
                    _logger.LogWarning("⚠️ 등록된 수신번호가 없음 - EventV2CID 수신 불가능, CorrelationId: {CorrelationId}", correlationId);
                }
            }
            else
            {
                UpdatePerformanceCounter("com_operations_failed");
                _logger.LogWarning("⚠️ GetRecvPhone()이 null 반환 - 등록 상태 확인 불가, CorrelationId: {CorrelationId}", correlationId);
            }
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("com_operations_failed");
            _logger.LogError(ex, "등록된 수신번호 목록 확인 중 오류 발생 - CorrelationId: {CorrelationId}", correlationId);
        }
    }


    /// <summary>
    /// 성능 메트릭 조회
    /// </summary>
    public Dictionary<string, object> GetPerformanceMetrics()
    {
        try
        {
            var uptime = DateTime.UtcNow - _creationTime;
            var metrics = new Dictionary<string, object>
            {
                ["creation_time"] = _creationTime,
                ["uptime_minutes"] = uptime.TotalMinutes,
                ["is_connected"] = _isConnected,
                ["current_user_id"] = _currentUserId,
                ["has_sta_thread"] = _staThread != null,
                ["sta_thread_alive"] = _staThread?.IsAlive ?? false,
                ["sta_thread_id"] = _staThread?.ManagedThreadId ?? -1,
                ["com_api_initialized"] = _ktApi != null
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
            return new Dictionary<string, object> { ["error"] = "Failed to retrieve metrics" };
        }
    }

    #endregion

    /// <summary>
    /// 현재 통화 상태 조회
    /// </summary>
    public Task<int> GetCallStatusAsync()
    {
        var correlationId = CorrelationIdGenerator.Generate("call_status");

        try
        {
            // EventManager에서 현재 활성 통화 수 확인
            var allEvents = _eventManager.GetAllEvents();
            var recentCutoff = DateTime.UtcNow.AddMinutes(-5);

            var activeCallCount = allEvents
                .Where(e => e.EventType == "CallConnected" || e.EventType == "CallOutgoing" || e.EventType == "CallIncoming")
                .Where(e => e.Timestamp > recentCutoff) // 최근 5분 이내
                .Count();

            _logger.LogDebug("통화 상태 조회 - ActiveCount: {ActiveCount}, CorrelationId: {CorrelationId}",
                activeCallCount, correlationId);

            // 0:없음, 1:발신중, 2:수신중, 3:통화중, 4:보류중
            var status = activeCallCount > 0 ? 3 : 0; // 단순화: 활성 통화가 있으면 3(통화중), 없으면 0(없음)

            _logger.LogTrace("통화 상태 결과 - Status: {Status}, CorrelationId: {CorrelationId}", status, correlationId);
            return Task.FromResult(status);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "통화 상태 조회 중 오류 발생 - CorrelationId: {CorrelationId}", correlationId);
            return Task.FromResult(0); // 오류 시 기본값
        }
    }

    /// <summary>
    /// 리소스 해제
    /// </summary>

    /// <summary>
    /// 도움말 표시
    /// </summary>
    /// <param name="serverType">서버 타입 (0: 개발서버, 1: 상용서버)</param>
    public async Task ShowHelpAsync(int? serverType = null)
    {
        var correlationId = CorrelationIdGenerator.Generate("help");

        try
        {
            if (_ktApi == null)
            {
                _logger.LogError("❌ HelpEx 실패 - KT API가 null, CorrelationId: {CorrelationId}", correlationId);
                return;
            }

            var server = serverType ?? _configuration.GetValue<int>("KTApi:ServerType", 1);

            _logger.LogInformation("📖 도움말 표시 - ServerType: {ServerType}, CorrelationId: {CorrelationId}",
                server, correlationId);

            UpdatePerformanceCounter("com_operations_total");

            await InvokeOnSTAThread(() =>
            {
                try
                {
                    _ktApi.HelpEx(server);
                    _logger.LogDebug("HelpEx() 호출 완료 - CorrelationId: {CorrelationId}", correlationId);
                    return true;
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "HelpEx() 호출 중 COM 예외 - CorrelationId: {CorrelationId}", correlationId);
                    throw;
                }
            });

            UpdatePerformanceCounter("com_operations_success");
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("com_operations_failed");
            _logger.LogError(ex, "❌ 도움말 표시 중 오류 발생 - CorrelationId: {CorrelationId}", correlationId);
        }
    }

    /// <summary>
    /// 환경설정 표시
    /// </summary>
    /// <param name="mode">설정 모드 (0x9010: 내정보, 0x9021: 통화상태설정 등)</param>
    /// <param name="style">스타일 (미사용)</param>
    /// <returns>변경된 설정의 비트 플래그</returns>
    public async Task<long> ShowConfigAsync(int mode = 0x9021, int style = 0)
    {
        var correlationId = CorrelationIdGenerator.Generate("config");

        try
        {
            if (_ktApi == null)
            {
                _logger.LogError("❌ ShowConfig 실패 - KT API가 null, CorrelationId: {CorrelationId}", correlationId);
                return 0;
            }

            if (!_isConnected)
            {
                _logger.LogWarning("⚠️ ShowConfig - 로그인되지 않음, CorrelationId: {CorrelationId}", correlationId);
                return 0;
            }

            _logger.LogInformation("⚙️ 환경설정 표시 - Mode: 0x{Mode:X}, CorrelationId: {CorrelationId}",
                mode, correlationId);

            UpdatePerformanceCounter("com_operations_total");

            var result = await InvokeOnSTAThread(() =>
            {
                try
                {
                    var configResult = _ktApi.ShowConfig(mode, style);
                    _logger.LogDebug("ShowConfig() 호출 완료 - Result: 0x{Result:X}, CorrelationId: {CorrelationId}",
                        configResult, correlationId);
                    return configResult;
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "ShowConfig() 호출 중 COM 예외 - CorrelationId: {CorrelationId}", correlationId);
                    throw;
                }
            });

            UpdatePerformanceCounter("com_operations_success");

            // 결과 플래그 로깅
            if (result > 0)
            {
                var changes = new List<string>();
                if ((result & 0x0002) != 0) changes.Add("알림창 표시");
                if ((result & 0x0004) != 0) changes.Add("비밀번호");
                if ((result & 0x0010) != 0) changes.Add("통화설정");
                if ((result & 0x0020) != 0) changes.Add("SMS발신서명");
                if ((result & 0x0400) != 0) changes.Add("ARS 설정");
                if ((result & 0x0800) != 0) changes.Add("레코딩 설정");

                if (changes.Count > 0)
                {
                    _logger.LogInformation("✅ 설정 변경됨 - {Changes}, CorrelationId: {CorrelationId}",
                        string.Join(", ", changes), correlationId);
                }
            }

            return result;
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("com_operations_failed");
            _logger.LogError(ex, "❌ 환경설정 표시 중 오류 발생 - CorrelationId: {CorrelationId}", correlationId);
            return 0;
        }
    }

    /// <summary>
    /// 회선청약 (LineJoin) 화면 표시
    /// </summary>
    /// <param name="authKey">인증키 (sAuthKey)</param>
    /// <returns>LineJoin 결과값 (long)</returns>
    public async Task<long> LineJoinAsync(string authKey)
    {
        var correlationId = CorrelationIdGenerator.Generate("linejoin");

        try
        {
            if (_ktApi == null)
            {
                _logger.LogError("❌ LineJoin 실패 - KT API가 null, CorrelationId: {CorrelationId}", correlationId);
                return 0;
            }

            if (!_isConnected)
            {
                _logger.LogWarning("⚠️ LineJoin - 로그인되지 않음, CorrelationId: {CorrelationId}", correlationId);
                return 0;
            }

            if (string.IsNullOrWhiteSpace(authKey))
            {
                _logger.LogError("❌ LineJoin 실패 - 인증키가 비어있음, CorrelationId: {CorrelationId}", correlationId);
                return 0;
            }

            _logger.LogInformation("📝 회선청약 화면 표시 - AuthKey: {AuthKeyMask}, CorrelationId: {CorrelationId}",
                authKey.Length > 4 ? authKey.Substring(0, 4) + "***" : "***", correlationId);

            UpdatePerformanceCounter("com_operations_total");

            var result = await InvokeOnSTAThread(() =>
            {
                try
                {
                    var lineJoinResult = _ktApi.LineJoin(authKey);
                    _logger.LogDebug("LineJoin() 호출 완료 - Result: {Result}, CorrelationId: {CorrelationId}",
                        lineJoinResult, correlationId);
                    return lineJoinResult;
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "LineJoin() 호출 중 COM 예외 - CorrelationId: {CorrelationId}", correlationId);
                    throw;
                }
            });

            UpdatePerformanceCounter("com_operations_success");

            if (result > 0)
            {
                _logger.LogInformation("✅ 회선청약 완료 - Result: {Result}, CorrelationId: {CorrelationId}",
                    result, correlationId);
            }
            else if (result == 0)
            {
                _logger.LogWarning("⚠️ 회선청약 취소 또는 실패 - CorrelationId: {CorrelationId}", correlationId);
            }

            return result;
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("com_operations_failed");
            _logger.LogError(ex, "❌ 회선청약 표시 중 오류 발생 - CorrelationId: {CorrelationId}", correlationId);
            return 0;
        }
    }

    /// <summary>
    /// 비밀번호 찾기 창 표시
    /// </summary>
    /// <returns>true: 성공, false: 실패</returns>
    public async Task FindPasswdExAsync()
    {
        var correlationId = CorrelationIdGenerator.Generate("findpwd");

        try
        {
            if (_ktApi == null)
            {
                _logger.LogError("❌ FindPasswdEx 실패 - KT API가 null, CorrelationId: {CorrelationId}", correlationId);
                return;
            }

            var server = _configuration.GetValue<int>("KTApi:ServerType", 1);

            _logger.LogInformation("🔑 비밀번호 찾기 창 표시 - ServerType: {ServerType}, CorrelationId: {CorrelationId}",
                server, correlationId);

            UpdatePerformanceCounter("com_operations_total");

            await InvokeOnSTAThread(() =>
            {
                try
                {
                    _ktApi.FindPasswdEx(server);
                    _logger.LogDebug("FindPasswdEx() 호출 완료 - CorrelationId: {CorrelationId}", correlationId);
                    return true;
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "FindPasswdEx() 호출 중 COM 예외 - CorrelationId: {CorrelationId}", correlationId);
                    throw;
                }
            });

            UpdatePerformanceCounter("com_operations_success");
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("com_operations_failed");
            _logger.LogError(ex, "❌ 비밀번호 찾기 중 오류 발생 - CorrelationId: {CorrelationId}", correlationId);
        }
    }

    public void Dispose()
    {
        if (_disposed)
        {
            return;
        }

        var sw = Stopwatch.StartNew();
        var correlationId = CorrelationIdGenerator.Generate("dispose");

        try
        {
            _logger.LogInformation("🔄 KTComBridge 리소스 해제 시작 - CorrelationId: {CorrelationId}", correlationId);

            // 액션 큐 완료
            try
            {
                _actionQueue.CompleteAdding();
                _logger.LogDebug("액션 큐 완료 처리됨 - CorrelationId: {CorrelationId}", correlationId);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "액션 큐 완료 처리 중 오류 - CorrelationId: {CorrelationId}", correlationId);
            }

            StopRecordingCatchUpWorker(correlationId);

            // STA 스레드에서 정리 작업 실행
            if (_staThread != null && _staThread.IsAlive)
            {
                _logger.LogDebug("STA 스레드에서 정리 작업 실행 - ThreadId: {ThreadId}, CorrelationId: {CorrelationId}",
                    _staThread.ManagedThreadId, correlationId);

                try
                {
                    var cleanupTask = InvokeOnSTAThread(() =>
                    {
                        CleanupComResources(correlationId);

                        // 메시지 루프 종료
                        try
                        {
                            Application.ExitThread();
                            _logger.LogDebug("STA 스레드 메시지 루프 종료 요청 완료 - CorrelationId: {CorrelationId}", correlationId);
                        }
                        catch (Exception ex)
                        {
                            _logger.LogWarning(ex, "메시지 루프 종료 중 오류 - CorrelationId: {CorrelationId}", correlationId);
                        }

                        return true;
                    });

                    // 5초 대기
                    if (!cleanupTask.Wait(TimeSpan.FromSeconds(5)))
                    {
                        _logger.LogWarning("STA 스레드 정리 작업 타임아웃 (5초) - CorrelationId: {CorrelationId}", correlationId);
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "STA 스레드 정리 작업 중 오류 - CorrelationId: {CorrelationId}", correlationId);
                }
            }
            else if (_ktApi != null)
            {
                // 메인 스레드에서 직접 정리
                _logger.LogDebug("메인 스레드에서 직접 정리 - CorrelationId: {CorrelationId}", correlationId);
                CleanupComResources(correlationId);
            }

            // STA 스레드 종료 대기
            if (_staThread != null)
            {
                _logger.LogDebug("STA 스레드 종료 대기 - CorrelationId: {CorrelationId}", correlationId);

                if (!_staThread.Join(TimeSpan.FromSeconds(5)))
                {
                    _logger.LogWarning("STA 스레드 종료 타임아웃 (5초) - 강제 종료하지 않음, CorrelationId: {CorrelationId}", correlationId);
                }
                else
                {
                    _logger.LogDebug("STA 스레드 정상 종료 완료 - CorrelationId: {CorrelationId}", correlationId);
                }
            }

            // 기타 리소스 정리
            try
            {
                _messageLoopControl?.Dispose();
                _actionQueue.Dispose();
                _logger.LogDebug("기타 리소스 정리 완료 - CorrelationId: {CorrelationId}", correlationId);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "기타 리소스 정리 중 오류 - CorrelationId: {CorrelationId}", correlationId);
            }

            sw.Stop();
            _logger.LogInformation("✅ KTComBridge 리소스 해제 완료 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ KTComBridge 리소스 해제 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
        finally
        {
            _disposed = true;
            _isConnected = false;
            try
            {
                _recordingComGate.Dispose();
            }
            catch (ObjectDisposedException)
            {
                // 이미 해제됨
            }

            _logger.LogInformation("KTComBridge disposed flag 설정 완료 - CorrelationId: {CorrelationId}", correlationId);
        }
    }

    /// <summary>
    /// COM 리소스 정리
    /// </summary>
    private void CleanupComResources(string correlationId)
    {
        var sw = Stopwatch.StartNew();

        try
        {
            if (_ktApi != null)
            {
                _logger.LogDebug("COM 리소스 정리 시작 - CorrelationId: {CorrelationId}", correlationId);

                // 이벤트 핸들러 해제
                try
                {
                    _ktApi.EventV2CID -= OnEventV2CID;
                    _ktApi.EventConnect -= OnEventConnect;
                    _ktApi.EventLogin -= OnEventLogin;
                    _ktApi.EventCTC -= OnEventCTC;
                    _ktApi.EventCallTerminate -= OnEventCallTerminate;
                    _ktApi.EventSyncRecord -= OnEventSyncRecord;
                    _ktApi.EventV2Record -= OnEventV2Record;
                    _ktApi.EventRecord -= OnEventRecord;

                    try { _ktApi.EventDTC -= OnEventDTC; } catch { }
                    try { _ktApi.EventSMS -= OnEventSMS; } catch { }

                    _logger.LogDebug("이벤트 핸들러 해제 완료 - CorrelationId: {CorrelationId}", correlationId);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "이벤트 핸들러 해제 중 오류 - CorrelationId: {CorrelationId}", correlationId);
                }

                // 로그아웃
                if (_isConnected)
                {
                    try
                    {
                        _logger.LogDebug("연결된 상태에서 로그아웃 시도 - UserId: {UserId}, CorrelationId: {CorrelationId}",
                            _currentUserId, correlationId);
                        _ktApi.Logout();
                        _logger.LogDebug("로그아웃 완료 - CorrelationId: {CorrelationId}", correlationId);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "로그아웃 중 오류 - CorrelationId: {CorrelationId}", correlationId);
                    }
                }

                // COM 객체 해제
                try
                {
                    _ktApi.Dispose();
                    _ktApi = null;
                    _logger.LogDebug("COM 객체 해제 완료 - CorrelationId: {CorrelationId}", correlationId);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "COM 객체 해제 중 오류 - CorrelationId: {CorrelationId}", correlationId);
                }
            }

            sw.Stop();
            _logger.LogDebug("✅ COM 리소스 정리 완료 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ COM 리소스 정리 중 치명적 오류 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
    }
}
