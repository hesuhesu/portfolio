using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using callManager.WebServer.Models;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace callManager.WebServer.Services;

/// <summary>
/// 녹음 업로드에 필요한 직렬화, 로컬 저장, HTTP 전송을 담당한다.
/// </summary>
internal sealed class KTRecordingUploadService
{
    private const int TranscriptReady = 200;
    private const int TranscriptPreparing = 201;

    private readonly ILogger _logger;
    private readonly IConfiguration _configuration;
    private readonly RecordingManifestService? _manifestService;

    public KTRecordingUploadService(
        ILogger logger,
        IConfiguration configuration,
        RecordingManifestService? manifestService = null)
    {
        _logger = logger;
        _configuration = configuration;
        _manifestService = manifestService;
    }

    /// <summary>
    /// COM 전사 배열을 안전한 C# 모델로 변환한다.
    /// </summary>
    public List<CallTranscriptSegment> ParseTranscriptSegments(object? transcriptResult)
    {
        List<CallTranscriptSegment> segments = new();
        if (transcriptResult is not Array transcriptArray)
        {
            _logger.LogWarning("전사 파싱 입력이 배열이 아님 - RawType: {RawType}", transcriptResult?.GetType().FullName ?? "null");
            return segments;
        }

        _logger.LogInformation("전사 파싱 시작 - RawType: {RawType}, RawCount: {RawCount}",
            transcriptResult.GetType().FullName, transcriptArray.Length);

        for (int index = 0; index < transcriptArray.Length; index++)
        {
            object? item = transcriptArray.GetValue(index);
            if (item == null)
            {
                _logger.LogWarning("전사 항목 null - Index: {Index}", index);
                continue;
            }

            try
            {
                dynamic script = item;
                int recType = Convert.ToInt32((object?)script.RecType ?? 0);
                long startTime = Convert.ToInt64((object?)script.StartTime ?? 0);
                long endTime = Convert.ToInt64((object?)script.EndTime ?? 0);
                string confidence = ((object?)script.Confidence)?.ToString() ?? string.Empty;
                string status = ((object?)script.Status)?.ToString() ?? string.Empty;
                string transcript = ((object?)script.Transcript)?.ToString() ?? string.Empty;
                if (string.IsNullOrWhiteSpace(transcript))
                {
                    _logger.LogInformation("전사 항목 스킵(본문 없음) - Index: {Index}, RecType: {RecType}, Start: {Start}, End: {End}",
                        index,
                        recType,
                        startTime,
                        endTime);
                    continue;
                }

                CallTranscriptSegment segment = new()
                {
                    RecType = recType,
                    StartTime = startTime,
                    EndTime = endTime,
                    Transcript = transcript,
                    Confidence = confidence,
                    Status = status
                };
                segments.Add(segment);

                _logger.LogInformation(
                    "전사 항목 파싱 완료 - Index: {Index}, RecType: {RecType}, Start: {Start}, End: {End}, Confidence: {Confidence}, Status: {Status}, TranscriptLength: {TranscriptLength}, TranscriptPreview: {TranscriptPreview}",
                    index,
                    segment.RecType,
                    segment.StartTime,
                    segment.EndTime,
                    segment.Confidence,
                    segment.Status,
                    segment.Transcript.Length,
                    ToPreview(segment.Transcript, 120));
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "전사 세그먼트 파싱 실패 - Index: {Index}, ItemType: {ItemType}", index, item.GetType().FullName);
            }
        }

        _logger.LogInformation("전사 파싱 종료 - ParsedCount: {ParsedCount}", segments.Count);
        return segments;
    }

    /// <summary>
    /// 수집된 데이터로 업로드 DTO를 조립한다.
    /// </summary>
    public CallRecordingUploadData BuildUploadData(
        CallEvent callEvent,
        string dbid,
        int recordId,
        byte[] audioBytes,
        List<CallTranscriptSegment> transcriptSegments,
        string callStartedAt,
        string callEndedAt)
    {
        string safeDbid = BuildSafeFileToken(dbid);
        string audioFileName = $"{safeDbid}_{recordId}.mp3";
        string transcriptFileName = $"{safeDbid}_{recordId}_ai-transcript.txt";

        CallRecordingUploadData uploadData = new()
        {
            Dbid = dbid,
            CallId = callEvent.CallId ?? $"call_{dbid}",
            Caller = callEvent.Caller ?? string.Empty,
            Callee = callEvent.Callee ?? string.Empty,
            CallStartedAt = callStartedAt,
            CallEndedAt = callEndedAt,
            DurationSeconds = callEvent.Duration,
            RecordId = recordId,
            AudioFileName = audioFileName,
            AudioBytes = audioBytes,
            TranscriptFileName = transcriptFileName,
            TranscriptBytes = BuildTranscriptTextBytes(dbid, recordId, transcriptSegments)
        };

        string transcriptPreview = ToPreview(Encoding.UTF8.GetString(uploadData.TranscriptBytes), 400);
        _logger.LogInformation(
            "AI레코딩 파일 변환 완료 - DBID: {DBID}, CallId: {CallId}, RecordId: {RecordId}, Caller: {Caller}, Callee: {Callee}, DurationSeconds: {DurationSeconds}, CallStartedAt: {CallStartedAt}, CallEndedAt: {CallEndedAt}, AudioFile: {AudioFile}, AudioBytes: {AudioBytes}, TranscriptFile: {TranscriptFile}, TranscriptBytes: {TranscriptBytes}, SegmentCount: {SegmentCount}, TranscriptPreview: {TranscriptPreview}",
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
            transcriptSegments.Count,
            transcriptPreview);

        return uploadData;
    }

    /// <summary>
    /// 전사 준비 상태인지 판별한다.
    /// </summary>
    public bool IsTranscriptReady(int lastResult)
    {
        return lastResult == TranscriptReady;
    }

    /// <summary>
    /// 전사 생성 중 상태인지 판별한다.
    /// </summary>
    public bool IsTranscriptPreparing(int lastResult)
    {
        return lastResult == TranscriptPreparing;
    }

    /// <summary>
    /// 전사 폴링 간격(초). 횟수 상한 없이 201일 때만 재시도한다.
    /// </summary>
    public int GetTranscriptPollingDelaySeconds()
    {
        int delaySeconds = _configuration.GetValue("HanaHearingBackend:TranscriptPollingDelaySeconds", 3);
        _logger.LogDebug("전사 폴링 지연 설정 - Seconds: {Seconds}", delaySeconds);
        return delaySeconds;
    }

    /// <summary>
    /// 로컬에도 mp3/txt를 남겨 운영 추적이 가능하도록 저장한다.
    /// </summary>
    public void SaveLocalRecordingFiles(CallRecordingUploadData uploadData)
    {
        string saveDirectory = _configuration["HanaHearingBackend:LocalSaveDirectory"]
            ?? Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.CommonApplicationData),
                "HanaHearing",
                "CallUploads");
        Directory.CreateDirectory(saveDirectory);

        string audioPath = Path.Combine(saveDirectory, uploadData.AudioFileName);
        string transcriptPath = Path.Combine(saveDirectory, uploadData.TranscriptFileName);
        File.WriteAllBytes(audioPath, uploadData.AudioBytes);
        File.WriteAllBytes(transcriptPath, uploadData.TranscriptBytes);
        _logger.LogInformation(
            "로컬 파일 저장 완료 - SaveDirectory: {SaveDirectory}, AudioPath: {AudioPath}, AudioBytes: {AudioBytes}, TranscriptPath: {TranscriptPath}, TranscriptBytes: {TranscriptBytes}",
            saveDirectory,
            audioPath,
            uploadData.AudioBytes.Length,
            transcriptPath,
            uploadData.TranscriptBytes.Length);
    }

    /// <summary>
    /// 하나히어링 백엔드 audio/transcript 업로드 엔드포인트를 순차 호출한다.
    /// </summary>
    public async Task UploadRecordingBundleAsync(CallRecordingUploadData uploadData)
    {
        string? baseUrl = _configuration["HanaHearingBackend:BaseUrl"];

        if (string.IsNullOrWhiteSpace(baseUrl))
        {
            throw new InvalidOperationException("하나히어링 백엔드 업로드 설정이 부족합니다. (HanaHearingBackend:BaseUrl)");
        }

        int timeoutSeconds = _configuration.GetValue("HanaHearingBackend:RequestTimeoutSeconds", 30);
        _logger.LogInformation(
            "백엔드 업로드 시작 - BaseUrl: {BaseUrl}, TimeoutSeconds: {TimeoutSeconds}, DBID: {DBID}, RecordId: {RecordId}",
            baseUrl,
            timeoutSeconds,
            uploadData.Dbid,
            uploadData.RecordId);
        using HttpClient client = new()
        {
            BaseAddress = new Uri(AppendTrailingSlash(baseUrl)),
            Timeout = TimeSpan.FromSeconds(timeoutSeconds)
        };

        CallRecordingUploadResult? audioResult = await UploadSingleFileAsync(
            client,
            "api/callmanager/recordings/audio",
            "audio",
            uploadData,
            uploadData.AudioFileName,
            uploadData.AudioBytes,
            "audio/mpeg");

        CallRecordingUploadResult? transcriptResult = await UploadSingleFileAsync(
            client,
            "api/callmanager/recordings/transcript",
            "transcript",
            uploadData,
            uploadData.TranscriptFileName,
            uploadData.TranscriptBytes,
            "text/plain");

        _manifestService?.MarkUploaded(uploadData.Dbid);
        _logger.LogInformation(
            "AI레코딩 백엔드 업로드 묶음 완료 - DBID: {DBID}, RecordId: {RecordId}, AudioRequestId: {AudioRequestId}, AudioGptStatus: {AudioGptStatus}, AudioReviewStatus: {AudioReviewStatus}, TranscriptRequestId: {TranscriptRequestId}, TranscriptGptStatus: {TranscriptGptStatus}, TranscriptReviewStatus: {TranscriptReviewStatus}, TranscriptCustomerResolutionStatus: {TranscriptCustomerResolutionStatus}",
            uploadData.Dbid,
            uploadData.RecordId,
            audioResult?.RequestId,
            audioResult?.GptStatus,
            audioResult?.ReviewStatus,
            transcriptResult?.RequestId,
            transcriptResult?.GptStatus,
            transcriptResult?.ReviewStatus,
            transcriptResult?.CustomerResolutionStatus);
    }

    /// <summary>
    /// 전사문을 사람이 읽기 쉬운 txt로 직렬화한다.
    /// </summary>
    public byte[] BuildTranscriptTextBytes(string dbid, int recordId, List<CallTranscriptSegment> segments)
    {
        StringBuilder builder = new();
        builder.AppendLine($"DBID: {dbid}");
        builder.AppendLine($"RecordId: {recordId}");
        builder.AppendLine($"GeneratedAt: {DateTime.Now:yyyy-MM-dd HH:mm:ss}");
        builder.AppendLine();

        foreach (CallTranscriptSegment segment in segments.OrderBy(item => item.StartTime))
        {
            builder.Append('[')
                .Append(segment.StartTime)
                .Append('~')
                .Append(segment.EndTime)
                .Append(']')
                .Append('[')
                .Append(MapRecType(segment.RecType))
                .Append("] ")
                .AppendLine(segment.Transcript.Trim());
        }

        string transcriptText = builder.ToString();
        _logger.LogInformation(
            "전사 TXT 직렬화 완료 - DBID: {DBID}, RecordId: {RecordId}, SegmentCount: {SegmentCount}, TextLength: {TextLength}, TextPreview: {TextPreview}",
            dbid,
            recordId,
            segments.Count,
            transcriptText.Length,
            ToPreview(transcriptText, 200));
        return Encoding.UTF8.GetBytes(transcriptText);
    }

    private async Task<CallRecordingUploadResult?> UploadSingleFileAsync(
        HttpClient client,
        string requestPath,
        string kind,
        CallRecordingUploadData uploadData,
        string fileName,
        byte[] fileBytes,
        string contentType)
    {
        string fullUrl = new Uri(client.BaseAddress!, requestPath).ToString();
        string requestPayloadJson = JsonSerializer.Serialize(new
        {
            kind,
            dbid = uploadData.Dbid,
            callId = uploadData.CallId,
            recordId = uploadData.RecordId,
            caller = uploadData.Caller,
            callee = uploadData.Callee,
            callStartedAt = uploadData.CallStartedAt,
            callEndedAt = uploadData.CallEndedAt,
            fileName,
            contentType,
            fileBytes = fileBytes.Length
        });

        using MultipartFormDataContent form = new();
        form.Add(new StringContent(uploadData.Dbid), "dbid");
        form.Add(new StringContent(uploadData.CallId), "callId");
        form.Add(new StringContent(uploadData.RecordId.ToString()), "recordId");
        form.Add(new StringContent(uploadData.Caller ?? string.Empty), "caller");
        form.Add(new StringContent(uploadData.Callee ?? string.Empty), "callee");
        form.Add(new StringContent(uploadData.CallStartedAt ?? string.Empty), "callStartedAt");
        form.Add(new StringContent(uploadData.CallEndedAt ?? string.Empty), "callEndedAt");

        ByteArrayContent fileContent = new(fileBytes);
        fileContent.Headers.ContentType = new MediaTypeHeaderValue(contentType);
        form.Add(fileContent, "file", fileName);

        string pipelineStep = kind == "audio" ? "[05-1/06]" : "[05-2/06]";
        _logger.LogInformation(
            "AI레코딩 파이프라인 {PipelineStep} {Kind} 업로드 요청 - FullUrl: {FullUrl}, RequestPayload: {RequestPayload}",
            pipelineStep,
            kind,
            fullUrl,
            requestPayloadJson);

        using HttpResponseMessage response = await client.PostAsync(requestPath, form);
        string responseBody = await response.Content.ReadAsStringAsync();
        int statusCode = (int)response.StatusCode;

        if (!response.IsSuccessStatusCode)
        {
            _logger.LogError(
                "AI레코딩 {Kind} 업로드 HTTP 실패 - FullUrl: {FullUrl}, StatusCode: {StatusCode}, RequestPayload: {RequestPayload}, ResponseBody: {ResponseBody}",
                kind,
                fullUrl,
                statusCode,
                requestPayloadJson,
                ToPreview(responseBody, 2000));
            throw new InvalidOperationException(
                $"업로드 실패 - Kind: {kind}, Path: {requestPath}, Status: {statusCode}, Body: {responseBody}");
        }

        CallRecordingUploadResponse? uploadResponse = JsonSerializer.Deserialize<CallRecordingUploadResponse>(
            responseBody,
            new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
        CallRecordingUploadResult? result = uploadResponse?.Result;

        _logger.LogInformation(
            "AI레코딩 {Kind} 업로드 응답 - FullUrl: {FullUrl}, StatusCode: {StatusCode}, Code: {Code}, Message: {Message}, RequestId: {RequestId}, CustomerId: {CustomerId}, CustomerResolutionStatus: {CustomerResolutionStatus}, GptStatus: {GptStatus}, ReviewStatus: {ReviewStatus}, ResponseBody: {ResponseBody}",
            kind,
            fullUrl,
            statusCode,
            uploadResponse?.Code,
            uploadResponse?.Message,
            result?.RequestId,
            result?.CustomerId,
            result?.CustomerResolutionStatus,
            result?.GptStatus,
            result?.ReviewStatus,
            ToPreview(responseBody, 2000));

        return result;
    }

    private string MapRecType(int recType)
    {
        return recType switch
        {
            2 => "발신",
            4 => "수신",
            _ => "기타"
        };
    }

    private string BuildSafeFileToken(string rawValue)
    {
        if (string.IsNullOrWhiteSpace(rawValue))
        {
            return DateTime.Now.ToString("yyyyMMddHHmmss");
        }

        string normalized = new(rawValue.Select(ch =>
            char.IsLetterOrDigit(ch) || ch == '-' || ch == '_' ? ch : '_').ToArray());
        return string.IsNullOrWhiteSpace(normalized)
            ? DateTime.Now.ToString("yyyyMMddHHmmss")
            : normalized;
    }

    private string AppendTrailingSlash(string baseUrl)
    {
        return baseUrl.EndsWith("/") ? baseUrl : baseUrl + "/";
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
