namespace callManager.WebServer.Services;

/// <summary>최근 N일 녹음 백필 디버그 결과.</summary>
public sealed class RecordingBackfillResult
{
    public int Days { get; init; }
    public int CandidateCount { get; init; }
    public int SkippedLocalExists { get; set; }
    public int Downloaded { get; set; }
    public int Failed { get; set; }
    public List<RecordingBackfillItemResult> Items { get; init; } = new();
}

/// <summary>백필 한 건 결과.</summary>
public sealed class RecordingBackfillItemResult
{
    public string Dbid { get; init; } = string.Empty;
    public string Action { get; init; } = string.Empty;
    public string? Detail { get; init; }
}
