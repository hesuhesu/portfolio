using callManager.WebServer.Models;
using callManager.WebServer.Models.DTOs;
using callManager.WebServer.Services;
using callManager.WebServer.Services.Interfaces;
using KTPCBizLib;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using System.Net;
using System.Reflection;

namespace callManager.WebServer.Controllers;

/// <summary>
/// 통화 상태 API 컨트롤러
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class CallsController : ControllerBase
{
    private readonly IEventManager _eventManager; // EventManager 직접 접근용
    private readonly IKTComBridge _ktComBridge;   // 로그인 상태 확인용
    private readonly ILogger<CallsController> _logger;

    public CallsController(
        IEventManager eventManager,
        IKTComBridge ktComBridge,
        ILogger<CallsController> logger)
    {
        _eventManager = eventManager;
        _ktComBridge = ktComBridge;
        _logger = logger;
    }

    /// <summary>
    /// 통화 상태 조회 (폴링용)
    /// </summary>
    /// <param name="lastEventId">클라이언트가 마지막으로 확인한 이벤트 ID</param>
    /// <returns>현재 통화 상태</returns>
    /// <response code="200">성공적으로 상태를 조회함</response>
    /// <response code="500">서버 오류</response>
    [HttpGet("status")]
    [ProducesResponseType(typeof(ApiResponse<CallStatusResponse>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public async Task<ActionResult<ApiResponse<CallStatusResponse>>> GetStatus(
        [FromQuery] string? lastEventId = null)
    {
        try
        {
            // 🔧 로그인 상태 확인
            if (!_ktComBridge.IsConnected)
            {
                _logger.LogWarning("GetStatus called without login - returning login-required response");

                // 로그인 안 됨: 클라이언트에 로그인 필요 메시지 반환
                var notConnectedResponse = new CallStatusResponse
                {
                    HasNewChanges = false,
                    CurrentEventId = "evt_000000",
                    RecentEvents = new List<CallEvent>(),
                    ActiveCalls = new List<CallEvent>(),
                    ActiveCallCount = 0,
                    HasActiveCalls = false,
                    LastUpdated = DateTime.UtcNow
                };

                var response = new ApiResponse<CallStatusResponse>
                {
                    Success = true,
                    Data = notConnectedResponse,
                    Message = "로그인 필요",
                    Timestamp = DateTime.UtcNow
                };

                return Ok(response);
            }

            // 클라이언트 세션 ID 추출 (IP + User-Agent 기반)
            var sessionId = ExtractSessionId();

            _logger.LogDebug($"Smart status request received - SessionId: {sessionId}, lastEventId: {lastEventId ?? "null"}");

            // SmartEventManager를 통한 스마트 상태 조회
            // EventManager가 세션별로 lastEventId를 관리하므로 lastEventId가 null이어도 자동 처리됨
            var status = await _eventManager.GetCurrentStatusSmartAsync(lastEventId, sessionId);

            // LastRequestedEventId는 이제 EventManager에서 설정하므로 Controller에서 별도 설정 불필요

            var apiResponse = new ApiResponse<CallStatusResponse>
            {
                Success = true,
                Data = status,
                Timestamp = DateTime.UtcNow
            };

            _logger.LogDebug($"Smart status response - SessionId: {sessionId}, HasNewChanges: {status.HasNewChanges}, ActiveCalls: {status.ActiveCallCount}");

            return Ok(apiResponse);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting call status");

            return StatusCode(500, new ApiResponse<CallStatusResponse>
            {
                Success = false,
                Message = "서버 오류가 발생했습니다.",
                Timestamp = DateTime.UtcNow
            });
        }
    }

    /// <summary>
    /// 헬스 체크
    /// </summary>
    /// <returns>서버 상태</returns>
    [HttpGet("health")]
    [ProducesResponseType(typeof(object), StatusCodes.Status200OK)]
    public async Task<ActionResult> Health()
    {
        try
        {
            var activeCallCount = await _eventManager.GetActiveCallCountAsync();
            
            var health = new
            {
                Status = "Healthy",
                Timestamp = DateTime.UtcNow,
                ActiveCalls = activeCallCount,
                Version = "1.0.0"
            };
            
            return Ok(health);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Health check failed");
            
            return StatusCode(500, new
            {
                Status = "Unhealthy",
                Error = ex.Message,
                Timestamp = DateTime.UtcNow
            });
        }
    }

    /// <summary>
    /// 디버그용 KT GetRecord 호출 결과 조회
    /// </summary>
    /// <param name="dbid">통화 DBID</param>
    /// <param name="uploadToBackend">dbid로 mp3/txt를 수집해 하나히어링 백엔드로 업로드할지 여부 (직접 수집 경로)</param>
    /// <param name="simulateEventCallTerminate">true면 실제 종료 이벤트와 동일한 HandleCallRecordingUploadAsync 파이프라인(재시도·매니페스트·단계 로그). uploadToBackend와 동시에 true면 이쪽만 수행</param>
    /// <param name="terminateDurationSeconds">시뮬레이션 통화 시간(초), 업로드 DTO Duration에 반영</param>
    /// <param name="terminateMode">시뮬레이션 종료 모드 (KT EventCallTerminate nMode와 동일 의미로 로그/AdditionalData에만 사용)</param>
    [HttpGet("debug/record/{dbid}")]
    [ProducesResponseType(typeof(object), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(object), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(object), StatusCodes.Status500InternalServerError)]
    public async Task<ActionResult> DebugGetRecord(
        [FromRoute] string dbid,
        [FromQuery] bool uploadToBackend = false,
        [FromQuery] bool simulateEventCallTerminate = false,
        [FromQuery] int terminateDurationSeconds = 0,
        [FromQuery] int terminateMode = 0)
    {
        if (string.IsNullOrWhiteSpace(dbid))
        {
            return BadRequest(new
            {
                success = false,
                message = "dbid is required"
            });
        }

        if (!_ktComBridge.IsConnected)
        {
            return BadRequest(new
            {
                success = false,
                message = "KT API not connected"
            });
        }

        try
        {
            object? rawResult = await _ktComBridge.GetRecordRawAsync(dbid);
            string rawType = rawResult?.GetType().FullName ?? "null";

            // COM/런타임에서 GetRecord 결과가 Task로 한 겹 감싸져 오는 경우가 있어 언랩 후 Array로 본다.
            (rawResult, int taskUnwrapDepth) = await ComTaskUnwrap.UnwrapTaskLikeAsync(rawResult);

            Array? recordArray = rawResult as Array;
            bool isArray = recordArray != null;

            List<object> previewItems = new();
            int previewCount = 0;
            int count = 0;
            string caller = string.Empty;
            string callee = string.Empty;

            if (recordArray != null)
            {
                count = recordArray.Length;
                previewCount = Math.Min(recordArray.Length, 3);

                // GetRecord는 Array, 원소는 GetValue(i)로 꺼내 KTDRecord로 캐스트해 SDK 필드를 읽는다.
                for (int i = 0; i < previewCount; i++)
                {
                    object? item = recordArray.GetValue(i);
                    if (item == null)
                    {
                        previewItems.Add(new { index = i, isNull = true });
                        continue;
                    }

                    try
                    {
                        KTDRecord rec = (KTDRecord)item;
                        // KTDRecord 버전별 필드명이 다를 수 있어 반사 기반으로 caller/callee를 추출한다.
                        if (string.IsNullOrEmpty(caller))
                        {
                            caller = ReadFirstNonEmptyProperty(item, "ANI", "Caller", "sCaller");
                        }

                        if (string.IsNullOrEmpty(callee))
                        {
                            callee = ReadFirstNonEmptyProperty(item, "DNIS", "Callee", "sCallee");
                        }

                        previewItems.Add(new
                        {
                            index = i,
                            itemType = item.GetType().FullName,
                            dbid = SafeToString(rec.DBID),
                            id = SafeToInt(rec.ID),
                            beginTime = SafeToString(rec.BeginTime),
                            endTime = SafeToString(rec.EndTime),
                            source = SafeToInt(rec.Source)
                        });
                    }
                    catch (Exception castEx)
                    {
                        _logger.LogWarning(castEx, "DebugGetRecord KTDRecord 캐스트 실패 - DBID: {DBID}, Index: {Index}", dbid, i);
                        previewItems.Add(new
                        {
                            index = i,
                            itemType = item.GetType().FullName,
                            castError = castEx.Message
                        });
                    }
                }
            }

            bool uploadSucceeded = false;
            bool simulateTerminatePipelineRan = false;
            if (simulateEventCallTerminate)
            {
                await _ktComBridge.SimulateTerminatedRecordingUploadAsync(dbid, terminateDurationSeconds, terminateMode);
                simulateTerminatePipelineRan = true;
                uploadSucceeded = true;
            }
            else if (uploadToBackend)
            {
                await _ktComBridge.UploadRecordingBundleByDbidAsync(dbid);
                uploadSucceeded = true;
            }

            return Ok(new
            {
                success = true,
                dbid,
                caller,
                callee,
                rawType,
                taskUnwrapDepth,
                unwrappedType = rawResult?.GetType().FullName,
                simulateEventCallTerminate = simulateTerminatePipelineRan,
                terminateDurationSeconds = simulateTerminatePipelineRan ? terminateDurationSeconds : (int?)null,
                terminateMode = simulateTerminatePipelineRan ? terminateMode : (int?)null,
                isArray,
                count,
                previewCount,
                items = previewItems,
                uploadToBackend,
                uploadSucceeded
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "DebugGetRecord failed - DBID: {DBID}", dbid);
            return StatusCode(500, new
            {
                success = false,
                dbid,
                message = ex.Message
            });
        }
    }

    /// <summary>
    /// 디버그: 동일 DBID CID 팬아웃을 Remember 경로로 주입 (실전화 없이 sticky-200 검증).
    /// </summary>
    [HttpPost("debug/cid")]
    [ProducesResponseType(typeof(object), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(object), StatusCodes.Status400BadRequest)]
    public ActionResult DebugInjectCid([FromBody] DebugCidInjectRequest request)
    {
        if (request == null || string.IsNullOrWhiteSpace(request.Dbid))
        {
            return BadRequest(new { success = false, message = "dbid is required" });
        }

        if (request.Legs == null || request.Legs.Count == 0)
        {
            return BadRequest(new { success = false, message = "legs is required" });
        }

        try
        {
            var legs = request.Legs
                .Select(l => new CidDebugLeg { SResult = l.SResult ?? string.Empty, Callee = l.Callee })
                .ToList();
            _ktComBridge.RememberCidLegsForDebug(request.Dbid, legs);

            bool found = _ktComBridge.TryGetCidAnswerStateForDebug(request.Dbid, out CidAnswerSnapshot snapshot);
            return Ok(new
            {
                success = true,
                dbid = request.Dbid,
                legCount = legs.Count,
                found,
                answered = found && snapshot.Answered,
                answeredCallee = found ? snapshot.AnsweredCallee : null,
                lastNonAnswered = found ? snapshot.LastNonAnsweredResult : null
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "DebugInjectCid failed - DBID: {DBID}", request.Dbid);
            return StatusCode(500, new { success = false, message = ex.Message });
        }
    }

    /// <summary>
    /// 디버그: sticky CID 상태 조회.
    /// </summary>
    [HttpGet("debug/cid/{dbid}")]
    [ProducesResponseType(typeof(object), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(object), StatusCodes.Status404NotFound)]
    public ActionResult DebugGetCid([FromRoute] string dbid)
    {
        if (string.IsNullOrWhiteSpace(dbid))
        {
            return BadRequest(new { success = false, message = "dbid is required" });
        }

        if (!_ktComBridge.TryGetCidAnswerStateForDebug(dbid, out CidAnswerSnapshot snapshot))
        {
            return NotFound(new
            {
                success = false,
                dbid,
                message = "no CID history for dbid"
            });
        }

        return Ok(new
        {
            success = true,
            dbid,
            answered = snapshot.Answered,
            answeredCallee = snapshot.AnsweredCallee,
            lastNonAnswered = snapshot.LastNonAnsweredResult
        });
    }

    /// <summary>
    /// 디버그: 최근 N일 후보 중 로컬 mp3 없으면 COM 다운로드·업로드 (UI 블로킹 관찰용).
    /// </summary>
    [HttpPost("debug/backfill-recordings")]
    [ProducesResponseType(typeof(object), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(object), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult> DebugBackfillRecordings([FromQuery] int days = 5)
    {
        if (days < 1 || days > 90)
        {
            return BadRequest(new
            {
                success = false,
                message = "days는 1~90 사이여야 합니다."
            });
        }

        if (!_ktComBridge.IsConnected)
        {
            return BadRequest(new
            {
                success = false,
                message = "KT API not connected — 로그인 후 다시 시도하세요."
            });
        }

        try
        {
            RecordingBackfillResult result = await _ktComBridge.BackfillRecordingsForDebugAsync(days);
            return Ok(new
            {
                success = true,
                message = "백필 완료. 진행 중 로그인/연결 대기가 고착되지 않았는지 UI에서 확인하세요.",
                result.Days,
                result.CandidateCount,
                result.SkippedLocalExists,
                result.Downloaded,
                result.Failed,
                items = result.Items
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "DebugBackfillRecordings failed - Days: {Days}", days);
            return StatusCode(500, new { success = false, message = ex.Message });
        }
    }

    #region Private Methods

    private static int? SafeToInt(object? value)
    {
        if (value == null)
        {
            return null;
        }

        try
        {
            return Convert.ToInt32(value);
        }
        catch
        {
            return null;
        }
    }

    private static string SafeToString(object? value)
    {
        return value?.ToString() ?? string.Empty;
    }

    private static string ReadFirstNonEmptyProperty(object target, params string[] propertyNames)
    {
        Type targetType = target.GetType();

        foreach (string propertyName in propertyNames)
        {
            try
            {
                PropertyInfo? propertyInfo = targetType.GetProperty(propertyName, BindingFlags.Public | BindingFlags.Instance | BindingFlags.IgnoreCase);
                if (propertyInfo == null)
                {
                    continue;
                }

                object? value = propertyInfo.GetValue(target);
                string text = SafeToString(value);
                if (!string.IsNullOrWhiteSpace(text))
                {
                    return text;
                }
            }
            catch
            {
                // COM 프록시 속성 접근 오류는 무시하고 다음 후보 필드를 시도한다.
            }
        }

        return string.Empty;
    }

    /// <summary>
    /// HTTP 컨텍스트에서 클라이언트 세션 ID 추출
    /// IP 주소 + User-Agent의 해시값으로 고유 세션 생성
    /// </summary>
    private string ExtractSessionId()
    {
        try
        {
            // 클라이언트 IP 주소 추출
            var clientIp = GetClientIpAddress();
            
            // User-Agent 추출
            var userAgent = Request.Headers["User-Agent"].ToString();
            
            // IP + User-Agent 조합으로 세션 ID 생성 (해시화)
            var sessionData = $"{clientIp}|{userAgent}";
            var sessionHash = sessionData.GetHashCode().ToString("X");
            
            // 짧은 세션 ID 생성 (8자리)
            var sessionId = $"s{Math.Abs(sessionHash.GetHashCode()) % 10000000:D7}";
            
            _logger.LogTrace($"Session ID generated: {sessionId} from {clientIp}");
            
            return sessionId;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Failed to extract session ID, using default");
            return $"default_{DateTime.UtcNow.Ticks % 1000000}";
        }
    }

    /// <summary>
    /// 클라이언트 IP 주소 추출 (프록시 고려)
    /// </summary>
    private string GetClientIpAddress()
    {
        try
        {
            // X-Forwarded-For 헤더 확인 (프록시/로드밸런서 환경)
            var forwardedFor = Request.Headers["X-Forwarded-For"].FirstOrDefault();
            if (!string.IsNullOrEmpty(forwardedFor))
            {
                // 첫 번째 IP가 실제 클라이언트 IP
                return forwardedFor.Split(',')[0].Trim();
            }

            // X-Real-IP 헤더 확인 (Nginx 등)
            var realIp = Request.Headers["X-Real-IP"].FirstOrDefault();
            if (!string.IsNullOrEmpty(realIp))
            {
                return realIp;
            }

            // HttpContext에서 직접 추출
            var remoteIp = HttpContext.Connection.RemoteIpAddress;
            if (remoteIp != null)
            {
                // IPv6 loopback을 IPv4 loopback으로 변환
                if (IPAddress.IsLoopback(remoteIp))
                {
                    return "127.0.0.1";
                }
                
                return remoteIp.ToString();
            }

            return "unknown";
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Failed to extract client IP address");
            return "unknown";
        }
    }

    #endregion
}
