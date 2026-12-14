using callManager.WebServer.Models;
using callManager.WebServer.Utilities;
using KTPCBizLib;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.Json;
using System.Reflection;
using System.Runtime.InteropServices.ComTypes;

namespace callManager.WebServer.Services;

/// <summary>
/// KTComBridge의 녹음/전사 수집 및 업로드 흐름을 담당한다.
/// </summary>
public partial class KTComBridge
{
    /// <summary>GetRecord에서 녹음 행을 못 받았을 때 <see cref="GetDownloadableRecordIdAsync"/> 반환값. KT 쪽 유효 ID는 0을 포함한다.</summary>
    private const int RecordIdNotAvailable = -1;

    /// <summary>
    /// 디버깅 시 특정 DBID로 GetRecord 원본 결과를 조회한다.
    /// </summary>
    public async Task<object?> GetRecordRawAsync(string dbid)
    {
        if (string.IsNullOrWhiteSpace(dbid))
        {
            throw new ArgumentException("dbid is required", nameof(dbid));
        }

        return await InvokeOnSTAThread(() => _ktApi?.GetRecord(dbid));
    }

    /// <summary>
    /// 디버그/재처리용: dbid로 mp3(audio) + txt(transcript)를 수집해 하나히어링 백엔드로 업로드한다.
    /// </summary>
    public async Task UploadRecordingBundleByDbidAsync(string dbid)
    {
        if (string.IsNullOrWhiteSpace(dbid))
        {
            throw new ArgumentException("dbid is required", nameof(dbid));
        }

        if (!_recordingUploadInFlight.TryAdd(dbid, 0))
        {
            throw new InvalidOperationException("이미 해당 DBID 업로드가 진행 중입니다.");
        }

        try
        {
            (string caller, string callee, bool resolved) = await ResolveCallerCalleeForUploadAsync(dbid, null)
                .ConfigureAwait(false);
            if (!resolved)
            {
                throw new InvalidOperationException(
                    "백엔드 업로드에 필요한 caller·callee를 통화 이벤트 히스토리·GetCall에서 찾지 못했습니다. DBID·로그인·통화내역을 확인하세요.");
            }

            // CallEvent는 GetRecordingUploadDataAsync 내부에서 dbid/CallId/Caller/Callee/Duration만 참조한다.
            CallEvent callEvent = new()
            {
                CallId = $"call_{dbid}",
                Caller = caller,
                Callee = callee,
                Duration = 0,
                AdditionalData = new Dictionary<string, object>
                {
                    ["dbid"] = dbid
                }
            };

            CallRecordingUploadData? uploadData = await GetRecordingUploadDataAsync(callEvent);
            if (uploadData == null)
            {
                throw new InvalidOperationException("녹음/전사 데이터 수집 실패 (dbid 또는 recordId/전사 결과 확인 필요)");
            }

            _recordingUploadService.SaveLocalRecordingFiles(uploadData);
            await _recordingUploadService.UploadRecordingBundleAsync(uploadData);
        }
        finally
        {
            _recordingUploadInFlight.TryRemove(dbid, out _);
        }
    }

    /// <summary>
    /// 다중 PC·다중 회선 환경에서 AI 업로드를 이 PC에서 할지. false여도 CID/UI 이벤트는 유지.
    /// AppData user-settings 우선(트레이 토글 즉시 반영).
    /// </summary>
    private bool IsAiRecordingUploadEnabled() =>
        CallManagerUserStore.GetEnableAiRecordingUpload(_configuration);

    /// <summary>EventV2CID sResult를 DBID별 sticky tracker에 반영 (200 우선, callee 보존).</summary>
    private void RememberCidResult(string dbid, string? sResult, string? callee = null)
    {
        if (string.IsNullOrWhiteSpace(dbid) || string.IsNullOrWhiteSpace(sResult))
        {
            return;
        }

        _cidAnswerTracker.Remember(dbid, sResult, callee);
        bool answered = _cidAnswerTracker.IsAnswered(dbid);
        _cidAnswerTracker.TryGetAnsweredCallee(dbid, out string? answeredCallee);
        _logger.LogDebug(
            "CID 결과 기록 — DBID: {DBID}, sResult: {Result}, Callee: {Callee}, Answered: {Answered}, AnsweredCallee: {AnsweredCallee}",
            dbid,
            sResult.Trim(),
            callee,
            answered,
            answeredCallee);
    }

    /// <summary>
    /// 착신 CID가 있으면 응답(200 sticky)만 업로드. CID 이력 없음(발신 등)은 허용.
    /// 동일 DBID에 200 후 407이 와도 업로드를 막지 않는다.
    /// </summary>
    private bool IsCidAnsweredForUpload(string dbid, out string skipReason)
    {
        skipReason = string.Empty;
        if (string.IsNullOrWhiteSpace(dbid))
        {
            skipReason = "dbid empty";
            return false;
        }

        if (!_cidAnswerTracker.HasHistory(dbid))
        {
            return true;
        }

        if (_cidAnswerTracker.IsAnswered(dbid))
        {
            return true;
        }

        string cidResult = _cidAnswerTracker.TryGetLastNonAnsweredResult(dbid, out string? last)
            ? last!
            : "unknown";
        skipReason = $"CID sResult={cidResult} (answered=200 only)";
        return false;
    }

    /// <summary>
    /// 디버그: OnEventCallTerminate에서와 같이 <see cref="HandleCallRecordingUploadAsync"/> 경로만 탄다 (단계 로그 [01]~[06], 매니페스트, GetRecord 재시도).
    /// </summary>
    public async Task SimulateTerminatedRecordingUploadAsync(string dbid, int durationSeconds = 0, int terminateMode = 0)
    {
        if (string.IsNullOrWhiteSpace(dbid))
        {
            throw new ArgumentException("dbid is required", nameof(dbid));
        }

        (string caller, string callee, bool resolved) = await ResolveCallerCalleeForUploadAsync(dbid, null)
            .ConfigureAwait(false);
        if (!resolved)
        {
            throw new InvalidOperationException(
                "시뮬레이션에 필요한 caller·callee를 통화 이벤트 히스토리·GetCall에서 찾지 못했습니다. DBID·로그인·통화내역을 확인하세요.");
        }

        string correlationId = CorrelationIdGenerator.Generate("debugterm");
        string eventId = _eventManager.GenerateNextEventId();
        CallEvent callEvent = KTCallEventFactory.CreateTerminatedEvent(
            eventId,
            dbid,
            caller,
            callee,
            durationSeconds,
            terminateMode,
            "디버그 API(EventCallTerminate 파이프라인 시뮬레이션)",
            correlationId,
            Environment.CurrentManagedThreadId,
            eventSource: "DebugSimulateEventCallTerminate");
        callEvent.CallId = $"call_{dbid}";

        _logger.LogInformation(
            "디버그: EventCallTerminate와 동일 업로드 파이프라인 시뮬레이션 — DBID: {DBID}, Duration: {Duration}, Mode: {Mode}, EventId: {EventId}, CorrelationId: {CorrelationId}",
            dbid,
            durationSeconds,
            terminateMode,
            eventId,
            correlationId);

        await HandleCallRecordingUploadAsync(callEvent).ConfigureAwait(false);
    }

    /// <summary>디버그: EventV2CID와 동일 Remember 경로로 CID legs 주입.</summary>
    public void RememberCidLegsForDebug(string dbid, IReadOnlyList<CidDebugLeg> legs)
    {
        if (string.IsNullOrWhiteSpace(dbid))
        {
            throw new ArgumentException("dbid is required", nameof(dbid));
        }

        if (legs == null || legs.Count == 0)
        {
            throw new ArgumentException("legs is required", nameof(legs));
        }

        foreach (CidDebugLeg leg in legs)
        {
            RememberCidResult(dbid, leg.SResult, leg.Callee);
        }

        _logger.LogInformation(
            "디버그 CID legs 주입 완료 — DBID: {DBID}, LegCount: {LegCount}, Answered: {Answered}",
            dbid,
            legs.Count,
            _cidAnswerTracker.IsAnswered(dbid));
    }

    /// <summary>디버그: sticky CID 스냅샷 조회.</summary>
    public bool TryGetCidAnswerStateForDebug(string dbid, out CidAnswerSnapshot snapshot)
    {
        return _cidAnswerTracker.TryGetSnapshot(dbid, out snapshot);
    }

    /// <summary>
    /// 디버그: 최근 N일 매니페스트·CallUploads 후보 중 로컬 mp3 없으면 COM 다운로드 경로 실행.
    /// </summary>
    public async Task<RecordingBackfillResult> BackfillRecordingsForDebugAsync(int days)
    {
        if (days < 1)
        {
            days = 5;
        }

        DateTime utcCutoff = DateTime.UtcNow.AddDays(-days);
        var candidates = new SortedSet<string>(StringComparer.Ordinal);
        string saveDirectory = _recordingManifestService?.LocalSaveDirectory
            ?? _configuration["HanaHearingBackend:LocalSaveDirectory"]
            ?? "C:\\NICEVCAT\\CallUploads";

        if (_recordingManifestService != null)
        {
            foreach (RecordingManifestEntry entry in _recordingManifestService.GetEntriesSince(utcCutoff))
            {
                if (!string.IsNullOrWhiteSpace(entry.Dbid))
                {
                    candidates.Add(entry.Dbid.Trim());
                }
            }
        }

        // 한 번 스캔해 후보·로컬 존재 집합을 같이 만든다 (후보별 EnumerateFiles N+1 방지)
        var localMp3Dbids = new HashSet<string>(StringComparer.Ordinal);
        if (Directory.Exists(saveDirectory))
        {
            foreach (string path in Directory.EnumerateFiles(saveDirectory, "*.mp3"))
            {
                DateTime stamp = File.GetLastWriteTimeUtc(path);
                string name = Path.GetFileNameWithoutExtension(path);
                int sep = name.LastIndexOf('_');
                if (sep <= 0)
                {
                    continue;
                }

                string token = name[..sep];
                if (string.IsNullOrWhiteSpace(token))
                {
                    continue;
                }

                localMp3Dbids.Add(token);
                if (stamp >= utcCutoff)
                {
                    candidates.Add(token);
                }
            }
        }

        var result = new RecordingBackfillResult
        {
            Days = days,
            CandidateCount = candidates.Count,
            Items = new List<RecordingBackfillItemResult>()
        };

        _logger.LogInformation(
            "디버그 백필 시작 — Days: {Days}, Candidates: {Count}, CutoffUtc: {Cutoff}, SaveDir: {SaveDir}",
            days,
            candidates.Count,
            utcCutoff,
            saveDirectory);

        foreach (string dbid in candidates)
        {
            if (localMp3Dbids.Contains(dbid))
            {
                result.SkippedLocalExists++;
                result.Items.Add(new RecordingBackfillItemResult
                {
                    Dbid = dbid,
                    Action = "skipped_local_exists",
                    Detail = "로컬 mp3 존재 — COM GetRecordFile 스킵"
                });
                PersistCatchUpFromBackfill(dbid, "SkippedLocal", error: null, advance: true);
                continue;
            }

            try
            {
                _logger.LogInformation(
                    "백필 COM 다운로드 시작 — DBID: {DBID}, CallerThread: {ThreadId}",
                    dbid,
                    Environment.CurrentManagedThreadId);
                await UploadRecordingBundleByDbidAsync(dbid).ConfigureAwait(false);
                result.Downloaded++;
                result.Items.Add(new RecordingBackfillItemResult
                {
                    Dbid = dbid,
                    Action = "downloaded",
                    Detail = "UploadRecordingBundleByDbidAsync 완료"
                });
                PersistCatchUpFromBackfill(dbid, "Success", error: null, advance: true);
            }
            catch (Exception ex)
            {
                result.Failed++;
                result.Items.Add(new RecordingBackfillItemResult
                {
                    Dbid = dbid,
                    Action = "failed",
                    Detail = ex.Message
                });
                PersistCatchUpFromBackfill(dbid, "Failed", error: ex.Message, advance: false);
                _logger.LogWarning(ex, "백필 실패 — DBID: {DBID}", dbid);
            }
        }

        _logger.LogInformation(
            "디버그 백필 완료 — Candidates: {Candidates}, Skipped: {Skipped}, Downloaded: {Downloaded}, Failed: {Failed}",
            result.CandidateCount,
            result.SkippedLocalExists,
            result.Downloaded,
            result.Failed);

        return result;
    }

    /// <summary>
    /// 백엔드 업로드용 발신/착신 번호를 이벤트 → 히스토리 → GetCall 순으로 확보한다.
    /// </summary>
    private async Task<(string Caller, string Callee, bool Resolved)> ResolveCallerCalleeForUploadAsync(
        string dbid,
        CallEvent? callEvent)
    {
        string caller = callEvent?.Caller?.Trim() ?? string.Empty;
        string callee = callEvent?.Callee?.Trim() ?? string.Empty;

        if (!HasCompleteCallLegs(caller, callee))
        {
            (caller, callee) = _eventManager.GetCallInfoForTermination(dbid);
            caller = caller?.Trim() ?? string.Empty;
            callee = callee?.Trim() ?? string.Empty;
        }

        if (!HasCompleteCallLegs(caller, callee))
        {
            (caller, callee) = await TryResolveCallerCalleeFromKtGetCallAsync(dbid).ConfigureAwait(false);
        }

        // 다회선 동일 DBID: 응답(200) leg callee를 업로드 메타에 우선
        if (_cidAnswerTracker.TryGetAnsweredCallee(dbid, out string? answeredCallee) &&
            !string.IsNullOrWhiteSpace(answeredCallee))
        {
            callee = answeredCallee;
        }

        return (caller, callee, HasCompleteCallLegs(caller, callee));
    }

    private static bool HasCompleteCallLegs(string caller, string callee)
    {
        return !string.IsNullOrWhiteSpace(caller) && !string.IsNullOrWhiteSpace(callee);
    }

    /// <summary>
    /// KT GetCall(DBID)로 통화내역의 발신/착신 번호를 조회한다 (백엔드 caller/callee 필수 충족).
    /// </summary>
    private async Task<(string Caller, string Callee)> TryResolveCallerCalleeFromKtGetCallAsync(string dbid)
    {
        object? callObj = await InvokeOnSTAThread(() => _ktApi?.GetCall(dbid));
        if (callObj == null || !callObj.GetType().IsCOMObject)
        {
            _logger.LogWarning("GetCall 결과 없음 또는 COM 객체 아님 - DBID: {DBID}", dbid);
            return (string.Empty, string.Empty);
        }

        try
        {
            if (callObj is IKTDCallData d)
            {
                string c = (d.Caller ?? string.Empty).Trim();
                string e = (d.Callee ?? string.Empty).Trim();
                _logger.LogInformation(
                    "GetCall 메타 - DBID: {DBID}, Kind: {Kind}, Status: {Status}, HasRecord: {HasRecord}, HasAiRecord: {HasAiRecord}, HasAiMemo: {HasAiMemo}",
                    d.DBID,
                    d.Kind,
                    d.Status,
                    d.HasRecord,
                    d.HasAiRecord,
                    d.HasAiMemo);
                return (c, e);
            }

            if (callObj is IKTDCallDataEx dx)
            {
                string c = (dx.Caller ?? string.Empty).Trim();
                string e = (dx.Callee ?? string.Empty).Trim();
                _logger.LogInformation("GetCall(Ex 형태) 메타 - DBID: {DBID}, Kind: {Kind}", dx.DBID, dx.Kind);
                return (c, e);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "GetCall COM에서 Caller/Callee 읽기 실패 - DBID: {DBID}", dbid);
        }

        try
        {
            dynamic dyn = callObj;
            string c = dyn.Caller?.ToString()?.Trim() ?? string.Empty;
            string e = dyn.Callee?.ToString()?.Trim() ?? string.Empty;
            return (c, e);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "GetCall 동적 Caller/Callee 읽기 실패 - DBID: {DBID}", dbid);
            return (string.Empty, string.Empty);
        }
    }

    /// <summary>
    /// 통화 종료 이벤트를 기준으로 녹음/전사 업로드를 시도한다
    /// </summary>
    /// <param name="inFlightAlreadyReserved">true면 호출측이 이미 TryAdd함(Dispatch 경로). finally에서 해제하지 않는다.</param>
    private async Task HandleCallRecordingUploadAsync(CallEvent callEvent, bool inFlightAlreadyReserved = false)
    {
        string dbid = GetAdditionalDataString(callEvent, "dbid");
        if (string.IsNullOrWhiteSpace(dbid))
        {
            _logger.LogWarning("녹음 업로드 시작 스킵 - callEvent.AdditionalData에 dbid 없음, EventType: {EventType}, CallId: {CallId}",
                callEvent.EventType, callEvent.CallId);
            return;
        }

        // 디스패치 가드 우회 경로(디버그 등) 방어 — UI와 무관하게 업로드만 차단
        if (!IsAiRecordingUploadEnabled())
        {
            _logger.LogInformation(
                "AI레코딩 업로드 스킵 — DBID: {DBID}, Trigger: {Trigger}, Reason: EnableAiRecordingUpload=false",
                dbid,
                callEvent.EventType);
            return;
        }

        if (!IsCidAnsweredForUpload(dbid, out string cidSkipReason))
        {
            _logger.LogInformation(
                "AI레코딩 업로드 스킵 — DBID: {DBID}, Trigger: {Trigger}, Reason: {Reason}",
                dbid,
                callEvent.EventType,
                cidSkipReason);
            return;
        }

        (string resolvedCaller, string resolvedCallee, bool callLegsResolved) =
            await ResolveCallerCalleeForUploadAsync(dbid, callEvent).ConfigureAwait(false);
        if (!callLegsResolved)
        {
            _logger.LogWarning(
                "녹음 업로드 스킵 — Caller/Callee 없음 — DBID: {DBID}, EventType: {EventType}, CallId: {CallId}, Caller: {Caller}, Callee: {Callee}",
                dbid,
                callEvent.EventType,
                callEvent.CallId,
                resolvedCaller,
                resolvedCallee);
            return;
        }

        callEvent.Caller = resolvedCaller;
        callEvent.Callee = resolvedCallee;

        _logger.LogInformation(
            "AI레코딩 파이프라인 [02/06] 업로드 수집 시작 - DBID: {DBID}, CallId: {CallId}, EventType: {EventType}, Duration: {Duration}, Caller: {Caller}, Callee: {Callee}, AdditionalDataKeys: {AdditionalDataKeys}, AdditionalDataJson: {AdditionalDataJson}",
            dbid,
            callEvent.CallId,
            callEvent.EventType,
            callEvent.Duration,
            callEvent.Caller,
            callEvent.Callee,
            callEvent.AdditionalData == null ? "none" : string.Join(",", callEvent.AdditionalData.Keys),
            SerializeAdditionalData(callEvent.AdditionalData));

        if (!inFlightAlreadyReserved)
        {
            if (!_recordingUploadInFlight.TryAdd(dbid, 0))
            {
                _logger.LogInformation("이미 녹음 업로드 진행 중 - DBID: {DBID}", dbid);
                return;
            }
        }

        try
        {
            await RunCallRecordingUploadCoreAsync(callEvent, dbid).ConfigureAwait(false);
        }
        finally
        {
            if (!inFlightAlreadyReserved)
            {
                ReleaseRecordingUploadInFlight(dbid);
            }
        }
    }

    /// <summary>in-flight 해제 + 응답(sticky-200) CID만 Clear.</summary>
    private void ReleaseRecordingUploadInFlight(string dbid)
    {
        _recordingUploadInFlight.TryRemove(dbid, out _);
        if (_cidAnswerTracker.IsAnswered(dbid))
        {
            _cidAnswerTracker.Clear(dbid);
        }
    }

    /// <summary>수집·로컬 저장·백엔드 업로드 (in-flight는 호출측에서 보유).</summary>
    private async Task RunCallRecordingUploadCoreAsync(CallEvent callEvent, string dbid)
    {
        try
        {
            CallRecordingUploadData? uploadData = await GetRecordingUploadDataAsync(callEvent);
            if (uploadData == null)
            {
                _logger.LogWarning("녹음/전사 데이터 수집 실패 - DBID: {DBID}", dbid);
                return;
            }

            string transcriptPreview = uploadData.TranscriptBytes.Length == 0
                ? string.Empty
                : ToPreview(Encoding.UTF8.GetString(uploadData.TranscriptBytes), 400);
            _logger.LogInformation(
                "AI레코딩 파이프라인 [03/06] 수집·변환 완료 - DBID: {DBID}, CallId: {CallId}, RecordId: {RecordId}, Caller: {Caller}, Callee: {Callee}, DurationSeconds: {DurationSeconds}, CallStartedAt: {CallStartedAt}, CallEndedAt: {CallEndedAt}, AudioFile: {AudioFile}, AudioBytes: {AudioBytes}, TranscriptFile: {TranscriptFile}, TranscriptBytes: {TranscriptBytes}, TranscriptPreview: {TranscriptPreview}",
                uploadData.Dbid,
                uploadData.CallId,
                uploadData.RecordId,
                uploadData.Caller,
                uploadData.Callee,
                uploadData.DurationSeconds,
                uploadData.CallStartedAt,
                uploadData.CallEndedAt,
                uploadData.AudioFileName,
                uploadData.AudioBytes.Length,
                uploadData.TranscriptFileName,
                uploadData.TranscriptBytes.Length,
                transcriptPreview);

            _logger.LogInformation(
                "AI레코딩 파이프라인 [04/06] 로컬 저장 시작 - DBID: {DBID}, RecordId: {RecordId}",
                uploadData.Dbid,
                uploadData.RecordId);
            _recordingUploadService.SaveLocalRecordingFiles(uploadData);
            _recordingManifestService?.AddOrUpdate(uploadData, "SavedLocally");

            _logger.LogInformation(
                "AI레코딩 파이프라인 [05/06] 백엔드 업로드 시작 - DBID: {DBID}, RecordId: {RecordId}",
                uploadData.Dbid,
                uploadData.RecordId);
            await _recordingUploadService.UploadRecordingBundleAsync(uploadData);
            _logger.LogInformation(
                "AI레코딩 파이프라인 [06/06] 전체 완료 - DBID: {DBID}, RecordId: {RecordId}",
                uploadData.Dbid,
                uploadData.RecordId);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "통화 종료 후 녹음 업로드 실패 - DBID: {DBID}", dbid);
            _recordingManifestService?.MarkFailed(dbid, ex.Message);
        }
    }

    /// <summary>
    /// EventSyncRecord·EventV2Record 등에서 AI 업로드 파이프라인을 백그라운드로 시작한다 (EventManager 미적재).
    /// </summary>
    private void DispatchRecordingUploadFromKtRecordingEvent(
        string dbid,
        string ktTrigger,
        IReadOnlyDictionary<string, object>? triggerDetails = null)
    {
        if (string.IsNullOrWhiteSpace(dbid))
        {
            return;
        }

        if (!IsAiRecordingUploadEnabled())
        {
            _logger.LogInformation(
                "AI레코딩 업로드 스킵 — DBID: {DBID}, Trigger: {Trigger}, Reason: EnableAiRecordingUpload=false",
                dbid,
                ktTrigger);
            return;
        }

        if (!IsCidAnsweredForUpload(dbid, out string cidSkipReason))
        {
            _logger.LogInformation(
                "AI레코딩 업로드 스킵 — DBID: {DBID}, Trigger: {Trigger}, Reason: {Reason}",
                dbid,
                ktTrigger,
                cidSkipReason);
            return;
        }

        // Task.Run 전에 in-flight 확보 — 중복 태스크·GetCall 폭주 방지
        if (!_recordingUploadInFlight.TryAdd(dbid, 0))
        {
            _logger.LogInformation(
                "AI레코딩 업로드 스킵 — DBID: {DBID}, Trigger: {Trigger}, Reason: already in-flight",
                dbid,
                ktTrigger);
            return;
        }

        _ = Task.Run(async () =>
        {
            try
            {
                await RunRecordingUploadDispatchFromKtAsync(dbid, ktTrigger, triggerDetails).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "KT 레코딩 이벤트 업로드 디스패치 실패 — DBID: {DBID}, Trigger: {Trigger}", dbid, ktTrigger);
            }
            finally
            {
                ReleaseRecordingUploadInFlight(dbid);
            }
        });
    }

    /// <summary>
    /// KT 레코딩 이벤트용 CallEvent를 조립한 뒤 기존 종료 업로드 경로와 동일하게 처리한다.
    /// </summary>
    private async Task RunRecordingUploadDispatchFromKtAsync(
        string dbid,
        string ktTrigger,
        IReadOnlyDictionary<string, object>? triggerDetails)
    {
        string correlationId = CorrelationIdGenerator.Generate("recupload");
        int threadId = Environment.CurrentManagedThreadId;

        (string caller, string callee, bool resolved) = await ResolveCallerCalleeForUploadAsync(dbid, null)
            .ConfigureAwait(false);
        if (!resolved)
        {
            _logger.LogWarning(
                "녹음 업로드 디스패치 스킵 — Caller/Callee 없음 — DBID: {DBID}, Trigger: {Trigger}, Caller: {Caller}, Callee: {Callee}",
                dbid,
                ktTrigger,
                caller,
                callee);
            return;
        }

        string eventId = _eventManager.GenerateNextEventId();
        CallEvent callEvent = KTCallEventFactory.CreateRecordingUploadTriggerEvent(
            eventId,
            dbid,
            caller,
            callee,
            ktTrigger,
            durationSeconds: 0,
            correlationId,
            threadId,
            triggerDetails);
        callEvent.CallId = $"call_{dbid}";

        _logger.LogInformation(
            "AI레코딩 파이프라인 [01b/06] KT 레코딩 이벤트에서 업로드 디스패치 — DBID: {DBID}, Trigger: {Trigger}, EventId: {EventId}, CorrelationId: {CorrelationId}",
            dbid,
            ktTrigger,
            eventId,
            correlationId);

        await HandleCallRecordingUploadAsync(callEvent, inFlightAlreadyReserved: true).ConfigureAwait(false);
    }

    /// <summary>
    /// KT COM API에서 audio/transcript를 모두 수집해 업로드 묶음을 만든다
    /// </summary>
    private async Task<CallRecordingUploadData?> GetRecordingUploadDataAsync(CallEvent callEvent)
    {
        string dbid = GetAdditionalDataString(callEvent, "dbid");
        if (string.IsNullOrWhiteSpace(dbid))
        {
            return null;
        }

        await _recordingComGate.WaitAsync().ConfigureAwait(false);
        try
        {
            return await GetRecordingUploadDataUnderComGateAsync(callEvent, dbid).ConfigureAwait(false);
        }
        finally
        {
            _recordingComGate.Release();
        }
    }

    /// <summary>COM 게이트 보유 상태에서만 호출 — GetRecord/파일/전사 수집.</summary>
    private async Task<CallRecordingUploadData?> GetRecordingUploadDataUnderComGateAsync(CallEvent callEvent, string dbid)
    {
        int idResult = await GetDownloadableRecordIdWithRetryAsync(dbid);
        if (idResult == RecordIdNotAvailable)
        {
            _logger.LogWarning(
                "GetRecord에서 녹음 ID를 얻지 못함 - DBID: {DBID} (빈 배열·캐스트 실패 등, ID 0과 구분: 실패는 {Sentinel})",
                dbid,
                RecordIdNotAvailable);
            return null;
        }

        int resolvedRecordId = idResult;
        _logger.LogInformation("레코딩 ID 선택 완료 - DBID: {DBID}, RecordId: {RecordId}", dbid, resolvedRecordId);

        string audioBase64;
        try
        {
            audioBase64 = await InvokeOnSTAThread(() =>
                _ktApi?.GetRecordFile(dbid, resolvedRecordId)?.ToString() ?? string.Empty);
        }
        catch (COMException ex)
        {
            _logger.LogWarning(ex,
                "GetRecordFile COMException - DBID: {DBID}, RecordId: {RecordId}, HRESULT: 0x{HResult:X8}",
                dbid,
                resolvedRecordId,
                ex.HResult);
            return null;
        }

        if (string.IsNullOrWhiteSpace(audioBase64))
        {
            _logger.LogWarning("레코딩 파일 Base64가 비어있음 - DBID: {DBID}, RecordId: {RecordId}", dbid, resolvedRecordId);
            return null;
        }

        _logger.LogInformation(
            "레코딩 Base64 수신 - DBID: {DBID}, RecordId: {RecordId}, Base64Length: {Base64Length}, Base64Prefix: {Base64Prefix}",
            dbid,
            resolvedRecordId,
            audioBase64.Length,
            ToPreview(audioBase64, 80));

        byte[] audioBytes = Convert.FromBase64String(audioBase64);
        _logger.LogInformation("레코딩 Base64 디코딩 완료 - DBID: {DBID}, RecordId: {RecordId}, AudioBytes: {AudioBytes}",
            dbid, resolvedRecordId, audioBytes.Length);
        List<CallTranscriptSegment> transcriptSegments = await GetTranscriptSegmentsAsync(dbid, resolvedRecordId);
        if (transcriptSegments.Count == 0)
        {
            _logger.LogWarning("전사문이 비어있음 - DBID: {DBID}, RecordId: {RecordId}", dbid, resolvedRecordId);
            return null;
        }

        CallTranscriptSegment firstSegment = transcriptSegments[0];
        _logger.LogInformation(
            "전사 세그먼트 수집 완료 - DBID: {DBID}, RecordId: {RecordId}, SegmentCount: {SegmentCount}, FirstSegment: [{Start}~{End}][{RecType}] {TranscriptPreview}",
            dbid,
            resolvedRecordId,
            transcriptSegments.Count,
            firstSegment.StartTime,
            firstSegment.EndTime,
            firstSegment.RecType,
            ToPreview(firstSegment.Transcript, 120));

        (string callStartedAt, string callEndedAt) = await GetCallTimeWindowByRecordIdAsync(dbid, resolvedRecordId);
        return _recordingUploadService.BuildUploadData(
            callEvent,
            dbid,
            resolvedRecordId,
            audioBytes,
            transcriptSegments,
            callStartedAt,
            callEndedAt);
    }

    /// <summary>
    /// GetRecord에서 선택된 recordId의 Begin/End 시각을 yyyy-MM-dd HH:mm:ss 포맷으로 추출한다.
    /// </summary>
    private async Task<(string CallStartedAt, string CallEndedAt)> GetCallTimeWindowByRecordIdAsync(string dbid, int recordId)
    {
        try
        {
            object? recordList = await InvokeOnSTAThread(() => _ktApi?.GetRecord(dbid));
            (recordList, _) = await ComTaskUnwrap.UnwrapTaskLikeAsync(recordList);
            if (recordList is not Array recordArray || recordArray.Length == 0)
            {
                return (string.Empty, string.Empty);
            }

            for (int i = 0; i < recordArray.Length; i++)
            {
                object? item = recordArray.GetValue(i);
                if (item == null)
                {
                    continue;
                }

                try
                {
                    KTDRecord record = (KTDRecord)item;
                    int parsedRecordId = Convert.ToInt32(record.ID);
                    if (parsedRecordId != recordId)
                    {
                        continue;
                    }

                    string startedAt = NormalizeRecordDateTime(record.BeginTime);
                    string endedAt = NormalizeRecordDateTime(record.EndTime);
                    _logger.LogInformation(
                        "GetRecord 통화시각 추출 완료 - DBID: {DBID}, RecordId: {RecordId}, BeginTime: {BeginTime}, EndTime: {EndTime}",
                        dbid,
                        recordId,
                        startedAt,
                        endedAt);
                    return (startedAt, endedAt);
                }
                catch
                {
                    // best-effort: 일부 원소 캐스트 실패는 다음 원소를 계속 본다.
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "GetRecord 통화시각 추출 실패 - DBID: {DBID}, RecordId: {RecordId}", dbid, recordId);
        }

        return (string.Empty, string.Empty);
    }

    /// <summary>
    /// KTDRecord Begin/EndTime 원시값을 yyyy-MM-dd HH:mm:ss 포맷으로 정규화한다.
    /// </summary>
    private string NormalizeRecordDateTime(object? raw)
    {
        if (raw == null)
        {
            return string.Empty;
        }

        if (raw is DateTime dt)
        {
            return dt.ToString("yyyy-MM-dd HH:mm:ss");
        }

        string text = raw.ToString()?.Trim() ?? string.Empty;
        if (string.IsNullOrWhiteSpace(text))
        {
            return string.Empty;
        }

        if (DateTime.TryParse(text, out DateTime parsed))
        {
            return parsed.ToString("yyyy-MM-dd HH:mm:ss");
        }

        if (text.Length == 14 && long.TryParse(text, out _))
        {
            string yyyy = text.Substring(0, 4);
            string MM = text.Substring(4, 2);
            string dd = text.Substring(6, 2);
            string HH = text.Substring(8, 2);
            string mm = text.Substring(10, 2);
            string ss = text.Substring(12, 2);
            return $"{yyyy}-{MM}-{dd} {HH}:{mm}:{ss}";
        }

        return string.Empty;
    }

    /// <summary>
    /// GetRecord 결과에서 다운로드 가능한 레코딩 ID를 선택한다. 0은 KT에서 허용하는 정상 ID일 수 있다.
    /// 폴링 핫 경로: Information은 성공(또는 비배열)만, 항목 덤프·shape는 Trace.
    /// </summary>
    /// <returns>0 이상: 녹음 ID. <see cref="RecordIdNotAvailable"/>: 배열 없음·빈 목록·파싱 실패.</returns>
    private async Task<int> GetDownloadableRecordIdAsync(string dbid)
    {
        object? recordList = await InvokeOnSTAThread(() => _ktApi?.GetRecord(dbid));
        _logger.LogTrace(
            "GetRecord 원본 수신 - DBID: {DBID}, RawType: {RawType}",
            dbid,
            recordList?.GetType().FullName ?? "null");

        (recordList, int taskUnwrapDepth) = await ComTaskUnwrap.UnwrapTaskLikeAsync(recordList);
        if (taskUnwrapDepth > 0)
        {
            _logger.LogTrace(
                "GetRecord Task 언랩 - DBID: {DBID}, Depth: {Depth}, UnwrappedType: {UnwrappedType}",
                dbid,
                taskUnwrapDepth,
                recordList?.GetType().FullName ?? "null");
        }

        if (recordList is not Array recordArray)
        {
            _logger.LogWarning(
                "GetRecord 결과가 배열이 아님 - DBID: {DBID}, RawType: {RawType}",
                dbid,
                recordList?.GetType().FullName ?? "null");
            return RecordIdNotAvailable;
        }

        if (recordArray.Length == 0)
        {
            // 재시도 루프에서 매 폴링 호출됨 — Warning 스팸 방지
            _logger.LogTrace(
                "GetRecord 배열 길이 0 - DBID: {DBID}, ArrayType: {ArrayType}",
                dbid,
                recordArray.GetType().FullName);
            return RecordIdNotAvailable;
        }

        for (int index = 0; index < recordArray.Length; index++)
        {
            object? item = recordArray.GetValue(index);
            if (item == null)
            {
                _logger.LogTrace("GetRecord 항목 null - DBID: {DBID}, Index: {Index}", dbid, index);
                continue;
            }

            try
            {
                KTDRecord ktd;
                try
                {
                    ktd = (KTDRecord)item;
                }
                catch (InvalidCastException ex)
                {
                    _logger.LogDebug(ex,
                        "GetRecord 항목이 KTDRecord로 캐스트되지 않음 - DBID: {DBID}, Index: {Index}, ItemType: {ItemType}",
                        dbid,
                        index,
                        item.GetType().FullName);
                    continue;
                }

                if (index == 0 && _logger.IsEnabled(LogLevel.Trace))
                {
                    try
                    {
                        LogKtdRecordShape(dbid, index, item);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogTrace(ex, "GetRecord 항목 shape 로깅 실패 - DBID: {DBID}, Index: {Index}", dbid, index);
                    }
                }

                object? idObj = ktd.ID;
                int recordId = 0;
                try
                {
                    recordId = Convert.ToInt32(idObj ?? 0);
                }
                catch (Exception ex)
                {
                    _logger.LogDebug(ex, "GetRecord KTDRecord.ID 정수 변환 실패 - DBID: {DBID}, Index: {Index}", dbid, index);
                }

                _logger.LogTrace(
                    "GetRecord 항목 ID 확인 - DBID: {DBID}, Index: {Index}, RawID: {RawID}, ParsedRecordId: {ParsedRecordId}, BeginTime: {BeginTime}, EndTime: {EndTime}, Source: {Source}",
                    dbid,
                    index,
                    ToValuePreview(idObj, 60),
                    recordId,
                    ktd.BeginTime,
                    ktd.EndTime,
                    ktd.Source);

                if (recordId < 0)
                {
                    _logger.LogTrace(
                        "GetRecord 항목 ID<0 스냅샷 후보 탐색 시작 - DBID: {DBID}, Index: {Index}",
                        dbid,
                        index);

                    if (index == 0 && _logger.IsEnabled(LogLevel.Trace))
                    {
                        try
                        {
                            await InvokeOnSTAThread(() =>
                            {
                                LogComDispatchMemberNames(dbid, index, item);
                                return true;
                            });
                        }
                        catch (Exception ex)
                        {
                            _logger.LogTrace(ex, "KTDRecord IDispatch 멤버 열거 실패 - DBID: {DBID}, Index: {Index}",
                                dbid, index);
                        }
                    }

                    string[] idCandidates = new[]
                    {
                        "ID",
                        "RecID",
                        "RecId",
                        "RecordID",
                        "RecordId",
                        "RecordingID",
                        "RecordingId",
                        "RecNo",
                        "RecNum",
                        "RecNumber",
                        "FileID",
                        "FileId",
                        "MediaID",
                        "MediaId"
                    };

                    int foundCandidateId = 0;
                    string foundCandidateName = "none";

                    foreach (string name in idCandidates)
                    {
                        if (!TryReadComProperty(item, name, out object? raw))
                        {
                            continue;
                        }

                        int candParsed = 0;
                        try { candParsed = Convert.ToInt32(raw ?? 0); } catch { }

                        if (candParsed > 0)
                        {
                            foundCandidateId = candParsed;
                            foundCandidateName = name;
                            break;
                        }
                    }

                    _logger.LogTrace(
                        "GetRecord 항목 ID<0 후보 - DBID: {DBID}, Index: {Index}, FirstPositiveCandidate: {CandidateName}/{CandidateId}",
                        dbid,
                        index,
                        foundCandidateName,
                        foundCandidateId);

                    if (foundCandidateId > 0)
                    {
                        recordId = foundCandidateId;
                    }
                    else
                    {
                        continue;
                    }
                }

                _logger.LogInformation(
                    "GetRecord 레코딩 ID 선택 - DBID: {DBID}, RecordId: {RecordId}, RecordCount: {RecordCount}, Index: {Index}",
                    dbid,
                    recordId,
                    recordArray.Length,
                    index);
                return recordId;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "레코딩 메타 파싱 실패 - DBID: {DBID}, Index: {Index}, ItemType: {ItemType}",
                    dbid, index, item.GetType().FullName);
            }
        }

        return RecordIdNotAvailable;
    }

    /// <summary>
    /// GetRecord에 메타가 나타날 때까지 재시도한다 (EventCallTerminate 직후 빈 배열·EventSyncRecord 이전 시점 대응).
    /// </summary>
    private async Task<int> GetDownloadableRecordIdWithRetryAsync(string dbid)
    {
        // MaxWaitSeconds==0이면 첫 시도 후 즉시 종료(상수만 바꿔 디버그할 때용).
        DateTime deadline = DateTime.UtcNow.AddSeconds(Math.Max(0, RecordingRecordMetaMaxWaitSeconds));
        int attempt = 0;
        DateTime? lastProgressLog = null;

        while (true)
        {
            attempt++;
            int id = await GetDownloadableRecordIdAsync(dbid).ConfigureAwait(false);
            if (id != RecordIdNotAvailable)
            {
                if (attempt > 1)
                {
                    _logger.LogInformation(
                        "GetRecord 메타 수신 — DBID: {DBID}, 시도: {Attempt}, RecordId: {RecordId}",
                        dbid,
                        attempt,
                        id);
                }

                return id;
            }

            if (DateTime.UtcNow >= deadline)
            {
                _logger.LogWarning(
                    "GetRecord 메타 타임아웃 — DBID: {DBID}, 시도: {Attempt}, 최대 대기: {MaxWaitSeconds}s",
                    dbid,
                    attempt,
                    RecordingRecordMetaMaxWaitSeconds);
                return RecordIdNotAvailable;
            }

            DateTime now = DateTime.UtcNow;
            if (lastProgressLog == null || (now - lastProgressLog.Value).TotalSeconds >= 10)
            {
                lastProgressLog = now;
                double remaining = Math.Max(0, (deadline - now).TotalSeconds);
                _logger.LogInformation(
                    "GetRecord 메타 대기 중 — DBID: {DBID}, 시도: {Attempt}, 남은 초(대략): {RemainingSeconds:F0}",
                    dbid,
                    attempt,
                    remaining);
            }

            int delayMs = Math.Max(100, RecordingRecordMetaPollIntervalMs);
            await Task.Delay(delayMs).ConfigureAwait(false);
        }
    }

    /// <summary>
    /// GetRecordText 결과가 준비될 때까지 폴링한다. 매뉴얼: GetLastResult 201 = 준비중·일정 시간 후 재시도.
    /// </summary>
    private async Task<List<CallTranscriptSegment>> GetTranscriptSegmentsAsync(string dbid, int recordId)
    {
        int pollingDelaySeconds = _recordingUploadService.GetTranscriptPollingDelaySeconds();
        int attempt = 0;

        while (true)
        {
            attempt++;
            object? transcriptResult = await InvokeOnSTAThread(() => _ktApi?.GetRecordText(dbid, recordId));
            int lastResult = await InvokeOnSTAThread(() => Convert.ToInt32(_ktApi?.GetLastResult() ?? 0));
            int rawCount = transcriptResult is Array transcriptArray ? transcriptArray.Length : 0;

            _logger.LogInformation(
                "GetRecordText 응답 - DBID: {DBID}, RecordId: {RecordId}, Attempt: {Attempt}, LastResult: {LastResult}, RawType: {RawType}, RawCount: {RawCount}",
                dbid,
                recordId,
                attempt,
                lastResult,
                transcriptResult?.GetType().FullName ?? "null",
                rawCount);

            if (_recordingUploadService.IsTranscriptReady(lastResult))
            {
                List<CallTranscriptSegment> parsedSegments = _recordingUploadService.ParseTranscriptSegments(transcriptResult);
                _logger.LogInformation(
                    "전사 준비 완료(200) - DBID: {DBID}, RecordId: {RecordId}, Attempt: {Attempt}, ParsedSegmentCount: {ParsedSegmentCount}",
                    dbid, recordId, attempt, parsedSegments.Count);
                return parsedSegments;
            }

            if (!_recordingUploadService.IsTranscriptPreparing(lastResult))
            {
                throw new InvalidOperationException(
                    $"GetRecordText 실패 - DBID: {dbid}, RecordId: {recordId}, Result: {lastResult}");
            }

            _logger.LogInformation(
                "전사문 생성 대기 중 - DBID: {DBID}, RecordId: {RecordId}, Attempt: {Attempt}",
                dbid, recordId, attempt);

            await Task.Delay(TimeSpan.FromSeconds(pollingDelaySeconds));
        }
    }

    private string GetAdditionalDataString(CallEvent callEvent, string key)
    {
        if (callEvent.AdditionalData == null)
        {
            return string.Empty;
        }

        return callEvent.AdditionalData.TryGetValue(key, out object? value)
            ? value?.ToString() ?? string.Empty
            : string.Empty;
    }

    private string SerializeAdditionalData(Dictionary<string, object>? additionalData)
    {
        if (additionalData == null || additionalData.Count == 0)
        {
            return "{}";
        }

        try
        {
            return JsonSerializer.Serialize(additionalData);
        }
        catch
        {
            return "{serialization_failed}";
        }
    }

    /// <summary>
    /// COM 객체(KTDRecord)에서 공개 속성들을 읽어 "필드 모양"을 로그로 남긴다.
    /// </summary>
    private void LogKtdRecordShape(string dbid, int index, object item)
    {
        var sb = new System.Text.StringBuilder();
        sb.Append("ItemType=").Append(item.GetType().FullName ?? item.GetType().Name);

        // IDictionary 형태(가능한 경우)도 같이 확인한다.
        if (item is System.Collections.IDictionary dict)
        {
            sb.Append(", IDictionaryCount=").Append(dict.Count);

            int logged = 0;
            foreach (System.Collections.DictionaryEntry entry in dict)
            {
                if (logged >= 20)
                {
                    break;
                }

                string key = entry.Key?.ToString() ?? "null";
                object? value = entry.Value;
                bool isSensitive = key.Equals("ANI", StringComparison.OrdinalIgnoreCase)
                                    || key.Equals("DNIS", StringComparison.OrdinalIgnoreCase);

                string valuePreview = isSensitive
                    ? MaskPhone(value)
                    : ToValuePreview(value, 80);

                sb.Append(' ')
                    .Append(key)
                    .Append(':')
                    .Append(value?.GetType().Name ?? "null")
                    .Append('=')
                    .Append(valuePreview);
                logged++;
            }
        }

        // 일반적인 공개 프로퍼티(가능한 경우)를 나열한다.
        PropertyInfo[] props = item.GetType().GetProperties(BindingFlags.Public | BindingFlags.Instance);
        sb.Append(", PublicProps=").Append(props.Length);

        int propLogged = 0;
        foreach (PropertyInfo prop in props)
        {
            if (propLogged >= 30)
            {
                break;
            }

            object? value = null;
            try
            {
                value = prop.GetValue(item);
            }
            catch
            {
                // COM 객체는 특정 속성 접근이 실패할 수 있으므로 best-effort로 계속 진행한다.
                continue;
            }

            bool isSensitive = prop.Name.Equals("ANI", StringComparison.OrdinalIgnoreCase)
                                || prop.Name.Equals("DNIS", StringComparison.OrdinalIgnoreCase);
            string valuePreview = isSensitive
                ? MaskPhone(value)
                : ToValuePreview(value, 80);

            sb.Append(' ')
                .Append(prop.Name)
                .Append(':')
                .Append(prop.PropertyType.Name)
                .Append('=')
                .Append(valuePreview);

            propLogged++;
        }

        _logger.LogTrace(
            "GetRecord 항목 shape - DBID: {DBID}, Index: {Index}, Shape: {Shape}",
            dbid,
            index,
            ToPreview(sb.ToString(), 1200));
    }

    /// <summary>
    /// COM __ComObject에서 특정 프로퍼티명을 best-effort로 읽는다.
    /// reflection property 열거가 안 되는 경우를 대비해 InvokeMember(GetProperty)로 시도한다.
    /// </summary>
    private bool TryReadComProperty(object comObj, string propertyName, out object? value)
    {
        value = null;
        if (comObj == null || string.IsNullOrWhiteSpace(propertyName))
        {
            return false;
        }

        try
        {
            value = comObj.GetType().InvokeMember(
                propertyName,
                BindingFlags.Instance | BindingFlags.Public | BindingFlags.GetProperty | BindingFlags.IgnoreCase,
                binder: null,
                target: comObj,
                args: new object[0]);

            return true;
        }
        catch
        {
            return false;
        }
    }

    /// <summary>
    /// COM 객체(__ComObject)에서 IDispatch/TypeInfo 기반 멤버명(프로퍼티/메서드)을 열거해 로그로 남긴다.
    /// </summary>
    private void LogComDispatchMemberNames(string dbid, int index, object comObj)
    {
        try
        {
            if (comObj == null)
            {
                return;
            }

            IntPtr pDisp = Marshal.GetIDispatchForObject(comObj);
            if (pDisp == IntPtr.Zero)
            {
                _logger.LogDebug("KTDRecord IDispatch 없음 - DBID: {DBID}, Index: {Index}", dbid, index);
                return;
            }

            object disp = Marshal.GetObjectForIUnknown(pDisp);
            if (disp == null)
            {
                _logger.LogDebug("KTDRecord dispatch 객체 변환 실패 - DBID: {DBID}, Index: {Index}", dbid, index);
                return;
            }

            Type dispType = disp.GetType();

            object[] typeInfoCountArgs = new object[] { 0u };
            dispType.InvokeMember(
                "GetTypeInfoCount",
                BindingFlags.InvokeMethod,
                binder: null,
                target: disp,
                args: typeInfoCountArgs);

            uint typeInfoCount = (uint)typeInfoCountArgs[0];
            if (typeInfoCount == 0)
            {
                _logger.LogDebug("KTDRecord TypeInfo 없음 - DBID: {DBID}, Index: {Index}", dbid, index);
                return;
            }

            object[] getTypeInfoArgs = new object[] { 0u, 0u, null! };
            dispType.InvokeMember(
                "GetTypeInfo",
                BindingFlags.InvokeMethod,
                binder: null,
                target: disp,
                args: getTypeInfoArgs);

            ITypeInfo typeInfo = (ITypeInfo)getTypeInfoArgs[2];

            IntPtr pTypeAttr = IntPtr.Zero;
            typeInfo.GetTypeAttr(out pTypeAttr);
            if (pTypeAttr == IntPtr.Zero)
            {
                _logger.LogDebug("KTDRecord TypeAttr 없음 - DBID: {DBID}, Index: {Index}", dbid, index);
                return;
            }

            TYPEATTR typeAttr = (TYPEATTR)Marshal.PtrToStructure(pTypeAttr, typeof(TYPEATTR))!;

            // 출력 폭 제한: 너무 많은 멤버를 한 번에 찍지 않도록 상한을 둔다.
            int maxMemberNames = 80;
            var memberSb = new System.Text.StringBuilder();
            int memberCount = 0;
            var seen = new System.Collections.Generic.HashSet<string>(StringComparer.OrdinalIgnoreCase);

            try
            {
                for (int i = 0; i < typeAttr.cFuncs && memberCount < maxMemberNames; i++)
                {
                    IntPtr pFuncDesc = IntPtr.Zero;
                    typeInfo.GetFuncDesc(i, out pFuncDesc);
                    if (pFuncDesc == IntPtr.Zero)
                    {
                        continue;
                    }

                    FUNCDESC funcDesc = (FUNCDESC)Marshal.PtrToStructure(pFuncDesc, typeof(FUNCDESC))!;
                    try
                    {
                        string[] rgBstrNames = new string[32];
                        typeInfo.GetNames(funcDesc.memid, rgBstrNames, 32, out int pcNames);
                        for (int n = 0; n < pcNames && memberCount < maxMemberNames; n++)
                        {
                            string name = rgBstrNames[n];
                            if (string.IsNullOrWhiteSpace(name))
                            {
                                continue;
                            }

                            if (seen.Add(name))
                            {
                                memberSb.Append(name).Append(',');
                                memberCount++;
                                if (memberCount >= maxMemberNames)
                                {
                                    break;
                                }
                            }
                        }
                    }
                    finally
                    {
                        typeInfo.ReleaseFuncDesc(pFuncDesc);
                    }
                }

                for (int i = 0; i < typeAttr.cVars && memberCount < maxMemberNames; i++)
                {
                    IntPtr pVarDesc = IntPtr.Zero;
                    typeInfo.GetVarDesc(i, out pVarDesc);
                    if (pVarDesc == IntPtr.Zero)
                    {
                        continue;
                    }

                    VARDESC varDesc = (VARDESC)Marshal.PtrToStructure(pVarDesc, typeof(VARDESC))!;
                    try
                    {
                        string[] rgBstrNames = new string[32];
                        typeInfo.GetNames(varDesc.memid, rgBstrNames, 32, out int pcNames);
                        for (int n = 0; n < pcNames && memberCount < maxMemberNames; n++)
                        {
                            string name = rgBstrNames[n];
                            if (string.IsNullOrWhiteSpace(name))
                            {
                                continue;
                            }

                            if (seen.Add(name))
                            {
                                memberSb.Append(name).Append(',');
                                memberCount++;
                                if (memberCount >= maxMemberNames)
                                {
                                    break;
                                }
                            }
                        }
                    }
                    finally
                    {
                        typeInfo.ReleaseVarDesc(pVarDesc);
                    }
                }
            }
            finally
            {
                typeInfo.ReleaseTypeAttr(pTypeAttr);
            }

            string members = memberSb.Length > 0 ? memberSb.ToString() : "(none)";
            _logger.LogInformation(
                "KTDRecord IDispatch member names - DBID: {DBID}, Index: {Index}, Members: {Members}",
                dbid,
                index,
                ToPreview(members, 2200));
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "KTDRecord IDispatch 멤버 열거 중 오류 - DBID: {DBID}, Index: {Index}", dbid, index);
        }
    }

    private string ToValuePreview(object? value, int maxLength)
    {
        if (value == null)
        {
            return "null";
        }

        if (value is string s)
        {
            return ToPreview(s, maxLength);
        }

        string str;
        try
        {
            str = value.ToString() ?? string.Empty;
        }
        catch
        {
            str = "{toString_failed}";
        }

        return ToPreview(str, maxLength);
    }

    private string MaskPhone(object? value)
    {
        if (value == null)
        {
            return "null";
        }

        string s = value.ToString() ?? string.Empty;
        if (string.IsNullOrWhiteSpace(s))
        {
            return string.Empty;
        }

        // 숫자만 추출해 뒤 4자만 남긴다. (민감정보: ANI/DNIS 마스킹)
        char[] digits = new char[s.Length];
        int count = 0;
        for (int i = 0; i < s.Length; i++)
        {
            char c = s[i];
            if (c >= '0' && c <= '9')
            {
                digits[count++] = c;
            }
        }

        if (count == 0)
        {
            return ToPreview(s, 20);
        }

        if (count <= 4)
        {
            return new string('*', count);
        }

        return new string('*', count - 4) + new string(digits, count - 4, 4);
    }

    private string ToPreview(string? value, int maxLength)
    {
        if (string.IsNullOrEmpty(value))
        {
            return string.Empty;
        }

        return value.Length <= maxLength ? value : value[..maxLength] + "...";
    }
}
