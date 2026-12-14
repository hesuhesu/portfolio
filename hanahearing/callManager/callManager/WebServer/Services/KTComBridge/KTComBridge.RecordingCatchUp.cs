using System.Threading.Channels;
using KTPCBizLib;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace callManager.WebServer.Services;

/// <summary>EventSyncRecord 직렬 캐치업 — lastSuccessAtUtc 커서 + AppData 상태 저장.</summary>
public partial class KTComBridge
{
    private static readonly TimeSpan CatchUpRecentSuppressWindow = TimeSpan.FromMinutes(15);

    /// <summary>SyncRecord dbid를 직렬 캐치업 큐에 넣는다 (CID 유무와 무관).</summary>
    public void EnqueueRecordingCatchUp(string dbid)
    {
        if (string.IsNullOrWhiteSpace(dbid) || _disposed)
        {
            return;
        }

        if (!IsAiRecordingUploadEnabled())
        {
            _logger.LogTrace(
                "녹음 캐치업 스킵 — DBID: {DBID}, Reason: EnableAiRecordingUpload=false",
                dbid);
            return;
        }

        EnsureRecordingCatchUpWorkerStarted();

        string key = dbid.Trim();
        if (!_recordingCatchUpQueued.TryAdd(key, 0))
        {
            _logger.LogTrace("녹음 캐치업 큐 중복 스킵 — DBID: {DBID}", key);
            return;
        }

        ChannelWriter<string>? writer = _recordingCatchUpChannel?.Writer;
        if (writer == null || !writer.TryWrite(key))
        {
            _recordingCatchUpQueued.TryRemove(key, out _);
            _logger.LogWarning(
                "녹음 캐치업 큐 수용 실패(상한 또는 종료) — DBID: {DBID}",
                key);
        }
        else
        {
            _logger.LogDebug("녹음 캐치업 큐 적재 — DBID: {DBID}, QueuedApprox: {Count}",
                key,
                _recordingCatchUpQueued.Count);
        }
    }

    private void EnsureRecordingCatchUpWorkerStarted()
    {
        if (_recordingCatchUpWorker != null)
        {
            return;
        }

        lock (_recordingCatchUpWorkerLock)
        {
            if (_recordingCatchUpWorker != null)
            {
                return;
            }

            int capacity = _configuration.GetValue(
                "CallManager:RecordingCatchUpMaxQueue",
                CallManagerUserStore.CatchUpMaxQueueDefault);
            if (capacity < 1)
            {
                capacity = CallManagerUserStore.CatchUpMaxQueueDefault;
            }

            _recordingCatchUpCts = new CancellationTokenSource();
            _recordingCatchUpChannel = Channel.CreateBounded<string>(new BoundedChannelOptions(capacity)
            {
                FullMode = BoundedChannelFullMode.DropWrite,
                SingleReader = true,
                SingleWriter = false
            });

            CancellationToken token = _recordingCatchUpCts.Token;
            _recordingCatchUpWorker = Task.Run(() => RunRecordingCatchUpWorkerAsync(token), token);
            _logger.LogInformation("녹음 캐치업 워커 시작 — MaxQueue: {MaxQueue}", capacity);
        }
    }

    private void StopRecordingCatchUpWorker(string? correlationId = null)
    {
        try
        {
            _recordingCatchUpChannel?.Writer.TryComplete();
            _recordingCatchUpCts?.Cancel();
            Task? worker = _recordingCatchUpWorker;
            if (worker != null && !worker.Wait(TimeSpan.FromSeconds(5)))
            {
                _logger.LogWarning(
                    "녹음 캐치업 워커 종료 대기 타임아웃 - CorrelationId: {CorrelationId}",
                    correlationId);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(
                ex,
                "녹음 캐치업 워커 종료 중 오류 - CorrelationId: {CorrelationId}",
                correlationId);
        }
        finally
        {
            _recordingCatchUpCts?.Dispose();
            _recordingCatchUpCts = null;
            _recordingCatchUpWorker = null;
            _recordingCatchUpChannel = null;
            _recordingCatchUpQueued.Clear();
        }
    }

    private async Task RunRecordingCatchUpWorkerAsync(CancellationToken cancellationToken)
    {
        ChannelReader<string>? reader = _recordingCatchUpChannel?.Reader;
        if (reader == null)
        {
            return;
        }

        try
        {
            await foreach (string dbid in reader.ReadAllAsync(cancellationToken).ConfigureAwait(false))
            {
                try
                {
                    await ProcessRecordingCatchUpItemAsync(dbid).ConfigureAwait(false);
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "녹음 캐치업 항목 처리 예외 — DBID: {DBID}", dbid);
                    try
                    {
                        CallManagerUserStore.RecordCatchUpAttempt(
                            dbid,
                            "Failed",
                            callAtUtc: null,
                            error: ex.Message,
                            advanceSuccessCursor: false);
                    }
                    catch
                    {
                        // persist 실패는 워커 생존 우선
                    }
                }
                finally
                {
                    _recordingCatchUpQueued.TryRemove(dbid, out _);
                }
            }
        }
        catch (OperationCanceledException)
        {
            // 정상 종료
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "녹음 캐치업 워커 종료");
        }
    }

    /// <summary>커서 필터 → 로컬 스킵 → COM 다운로드·업로드, 건별 상태 persist.</summary>
    private async Task ProcessRecordingCatchUpItemAsync(string dbid)
    {
        var document = CallManagerUserStore.Load();
        int lookback = _configuration.GetValue(
            "CallManager:CatchUpInitialLookbackDays",
            CallManagerUserStore.CatchUpInitialLookbackDays);
        DateTime cursor = CallManagerUserStore.EnsureCatchUpCursor(document, lookback);

        if (CallManagerUserStore.WasRecentlyAttempted(dbid, CatchUpRecentSuppressWindow))
        {
            _logger.LogDebug(
                "녹음 캐치업 단기 재시도 억제 — DBID: {DBID}, WindowMinutes: {Minutes}",
                dbid,
                CatchUpRecentSuppressWindow.TotalMinutes);
            return;
        }

        if (TryFindLocalMp3ForDbid(dbid, out DateTime? localStampUtc))
        {
            DateTime? callAt = localStampUtc;
            bool advance = callAt.HasValue && callAt.Value > cursor;
            CallManagerUserStore.RecordCatchUpAttempt(
                dbid,
                "SkippedLocal",
                callAt,
                error: null,
                advanceSuccessCursor: advance);
            _logger.LogInformation(
                "녹음 캐치업 SkippedLocal — DBID: {DBID}, AdvanceCursor: {Advance}",
                dbid,
                advance);
            return;
        }

        DateTime? beginUtc = await TryGetRecordBeginTimeUtcAsync(dbid).ConfigureAwait(false);
        if (beginUtc.HasValue && beginUtc.Value <= cursor)
        {
            CallManagerUserStore.RecordCatchUpAttempt(
                dbid,
                "SkippedOld",
                beginUtc,
                error: null,
                advanceSuccessCursor: false);
            _logger.LogDebug(
                "녹음 캐치업 SkippedOld — DBID: {DBID}, BeginUtc: {Begin}, Cursor: {Cursor}",
                dbid,
                beginUtc,
                cursor);
            return;
        }

        try
        {
            await UploadRecordingBundleByDbidAsync(dbid).ConfigureAwait(false);
            DateTime callAt = beginUtc ?? DateTime.UtcNow;
            bool advance = callAt > cursor;
            CallManagerUserStore.RecordCatchUpAttempt(
                dbid,
                "Success",
                callAt,
                error: null,
                advanceSuccessCursor: advance);
            _logger.LogInformation(
                "녹음 캐치업 Success — DBID: {DBID}, CallAtUtc: {CallAt}, AdvanceCursor: {Advance}",
                dbid,
                callAt,
                advance);
        }
        catch (Exception ex)
        {
            CallManagerUserStore.RecordCatchUpAttempt(
                dbid,
                "Failed",
                beginUtc,
                error: ex.Message,
                advanceSuccessCursor: false);
            _logger.LogWarning(
                ex,
                "녹음 캐치업 Failed — DBID: {DBID} (워커 계속)",
                dbid);
        }
    }

    private bool TryFindLocalMp3ForDbid(string dbid, out DateTime? stampUtc)
    {
        stampUtc = null;
        string saveDirectory = _recordingManifestService?.LocalSaveDirectory
            ?? _configuration["HanaHearingBackend:LocalSaveDirectory"]
            ?? "C:\\NICEVCAT\\CallUploads";

        if (!Directory.Exists(saveDirectory))
        {
            return false;
        }

        string tokenWanted = dbid.Trim();
        DateTime? newest = null;
        foreach (string path in Directory.EnumerateFiles(saveDirectory, "*.mp3"))
        {
            string name = Path.GetFileNameWithoutExtension(path);
            int sep = name.LastIndexOf('_');
            if (sep <= 0)
            {
                continue;
            }

            string token = name[..sep];
            if (!string.Equals(token, tokenWanted, StringComparison.Ordinal))
            {
                continue;
            }

            DateTime writeUtc = File.GetLastWriteTimeUtc(path);
            if (!newest.HasValue || writeUtc > newest.Value)
            {
                newest = writeUtc;
            }
        }

        if (!newest.HasValue)
        {
            return false;
        }

        stampUtc = newest;
        return true;
    }

    /// <summary>GetRecord 첫 행 BeginTime → UTC (없으면 null). ComGate 경유.</summary>
    private async Task<DateTime?> TryGetRecordBeginTimeUtcAsync(string dbid)
    {
        await _recordingComGate.WaitAsync().ConfigureAwait(false);
        try
        {
            object? recordList = await InvokeOnSTAThread(() => _ktApi?.GetRecord(dbid)).ConfigureAwait(false);
            (recordList, _) = await ComTaskUnwrap.UnwrapTaskLikeAsync(recordList).ConfigureAwait(false);
            if (recordList is not Array recordArray || recordArray.Length == 0)
            {
                return null;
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
                    string startedAt = NormalizeRecordDateTime(record.BeginTime);
                    if (string.IsNullOrWhiteSpace(startedAt))
                    {
                        continue;
                    }

                    if (DateTime.TryParse(startedAt, out DateTime localOrUnspecified))
                    {
                        // KT BeginTime은 로컬 시각으로 취급
                        DateTime utc = localOrUnspecified.Kind == DateTimeKind.Utc
                            ? localOrUnspecified
                            : DateTime.SpecifyKind(localOrUnspecified, DateTimeKind.Local).ToUniversalTime();
                        return utc;
                    }
                }
                catch
                {
                    // 다음 원소
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "캐치업 BeginTime 조회 실패 — DBID: {DBID}", dbid);
        }
        finally
        {
            _recordingComGate.Release();
        }

        return null;
    }

    /// <summary>디버그 백필 성공/실패도 동일 캐치업 상태 파일에 반영.</summary>
    private void PersistCatchUpFromBackfill(string dbid, string status, string? error, bool advance)
    {
        try
        {
            CallManagerUserStore.RecordCatchUpAttempt(
                dbid,
                status,
                callAtUtc: advance ? DateTime.UtcNow : null,
                error,
                advanceSuccessCursor: advance);
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "백필 캐치업 상태 저장 실패 — DBID: {DBID}", dbid);
        }
    }
}
