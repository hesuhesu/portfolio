using System.Text.Json.Serialization;

namespace callManager.WebServer.Models;

// 통화 종료 후 백엔드 업로드에 사용할 녹음/전사 묶음 데이터
public class CallRecordingUploadData
{
    public string Dbid { get; set; } = string.Empty;
    public string CallId { get; set; } = string.Empty;
    public string Caller { get; set; } = string.Empty;
    public string Callee { get; set; } = string.Empty;
    // GetRecord(BeginTime/EndTime) 기반 통화 시작/종료 시각(yyyy-MM-dd HH:mm:ss)
    public string CallStartedAt { get; set; } = string.Empty;
    public string CallEndedAt { get; set; } = string.Empty;
    public int DurationSeconds { get; set; }
    public int RecordId { get; set; }
    public string AudioFileName { get; set; } = string.Empty;
    public byte[] AudioBytes { get; set; } = Array.Empty<byte>();
    public string TranscriptFileName { get; set; } = string.Empty;
    public byte[] TranscriptBytes { get; set; } = Array.Empty<byte>();
}

// KT 전사문을 txt로 정리하기 위한 중간 모델
public class CallTranscriptSegment
{
    public int RecType { get; set; }
    public long StartTime { get; set; }
    public long EndTime { get; set; }
    public string Transcript { get; set; } = string.Empty;
    public string Confidence { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
}

// 업로드 응답(DefaultRes) 전체 필드를 추적하기 위한 모델
public class CallRecordingUploadResponse
{
    [JsonPropertyName("code")]
    public string? Code { get; set; }

    [JsonPropertyName("message")]
    public string? Message { get; set; }

    [JsonPropertyName("result")]
    public CallRecordingUploadResult? Result { get; set; }
}

public class CallRecordingUploadResult
{
    [JsonPropertyName("requestId")]
    public long RequestId { get; set; }

    [JsonPropertyName("customerId")]
    public long? CustomerId { get; set; }

    [JsonPropertyName("customerResolutionStatus")]
    public string? CustomerResolutionStatus { get; set; }

    [JsonPropertyName("gptStatus")]
    public string? GptStatus { get; set; }

    [JsonPropertyName("reviewStatus")]
    public string? ReviewStatus { get; set; }
}
