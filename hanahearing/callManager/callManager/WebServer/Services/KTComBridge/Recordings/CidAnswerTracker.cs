using System.Collections.Concurrent;

namespace callManager.WebServer.Services;

/// <summary>
/// 동일 DBID 다회선 CID 팬아웃에서 응답(200) sticky 상태를 보관한다.
/// 한 번 200이면 이후 407 등으로 강등하지 않는다.
/// </summary>
public sealed class CidAnswerTracker
{
    private readonly ConcurrentDictionary<string, CidAnswerState> _byDbid =
        new(StringComparer.Ordinal);

    /// <summary>CID sResult를 DBID별로 반영한다. 이미 응답이면 non-200은 무시.</summary>
    public void Remember(string dbid, string? sResult, string? callee = null)
    {
        if (string.IsNullOrWhiteSpace(dbid) || string.IsNullOrWhiteSpace(sResult))
        {
            return;
        }

        string normalizedResult = sResult.Trim();
        string? normalizedCallee = string.IsNullOrWhiteSpace(callee) ? null : callee.Trim();
        bool isAnswered = string.Equals(normalizedResult, "200", StringComparison.Ordinal);

        _byDbid.AddOrUpdate(
            dbid,
            _ => CreateState(isAnswered, normalizedResult, normalizedCallee),
            (_, existing) => MergeState(existing, isAnswered, normalizedResult, normalizedCallee));
    }

    /// <summary>해당 DBID에 응답(200) 이력이 있으면 true. 이력 자체가 없으면 false(호출측에서 발신 등으로 허용 판단).</summary>
    public bool IsAnswered(string dbid)
    {
        if (string.IsNullOrWhiteSpace(dbid))
        {
            return false;
        }

        return _byDbid.TryGetValue(dbid, out CidAnswerState? state) && state.Answered;
    }

    /// <summary>CID 이력이 있는지 (없으면 업로드 가드에서 발신 등으로 허용).</summary>
    public bool HasHistory(string dbid)
    {
        if (string.IsNullOrWhiteSpace(dbid))
        {
            return false;
        }

        return _byDbid.ContainsKey(dbid);
    }

    /// <summary>응답(200) leg의 callee. 없으면 false.</summary>
    public bool TryGetAnsweredCallee(string dbid, out string? callee)
    {
        callee = null;
        if (string.IsNullOrWhiteSpace(dbid))
        {
            return false;
        }

        if (!_byDbid.TryGetValue(dbid, out CidAnswerState? state) || !state.Answered)
        {
            return false;
        }

        if (string.IsNullOrWhiteSpace(state.AnsweredCallee))
        {
            return false;
        }

        callee = state.AnsweredCallee;
        return true;
    }

    /// <summary>스킵 사유 로그용 최신 non-200 코드.</summary>
    public bool TryGetLastNonAnsweredResult(string dbid, out string? sResult)
    {
        sResult = null;
        if (string.IsNullOrWhiteSpace(dbid))
        {
            return false;
        }

        if (!_byDbid.TryGetValue(dbid, out CidAnswerState? state))
        {
            return false;
        }

        if (string.IsNullOrWhiteSpace(state.LastNonAnsweredResult))
        {
            return false;
        }

        sResult = state.LastNonAnsweredResult;
        return true;
    }

    /// <summary>디버그/조회용 스냅샷.</summary>
    public bool TryGetSnapshot(string dbid, out CidAnswerSnapshot snapshot)
    {
        snapshot = default;
        if (string.IsNullOrWhiteSpace(dbid) || !_byDbid.TryGetValue(dbid, out CidAnswerState? state))
        {
            return false;
        }

        snapshot = new CidAnswerSnapshot(
            state.Answered,
            state.AnsweredCallee,
            state.LastNonAnsweredResult);
        return true;
    }

    /// <summary>업로드 시도 종료 후 DBID 상태 제거.</summary>
    public void Clear(string dbid)
    {
        if (string.IsNullOrWhiteSpace(dbid))
        {
            return;
        }

        _byDbid.TryRemove(dbid, out _);
    }

    private static CidAnswerState CreateState(bool isAnswered, string result, string? callee)
    {
        if (isAnswered)
        {
            return new CidAnswerState(true, callee, null);
        }

        return new CidAnswerState(false, null, result);
    }

    private static CidAnswerState MergeState(
        CidAnswerState existing,
        bool isAnswered,
        string result,
        string? callee)
    {
        // sticky-200: 이미 응답이면 이후 407 등으로 덮지 않음
        if (existing.Answered)
        {
            return existing;
        }

        if (isAnswered)
        {
            return new CidAnswerState(true, callee, existing.LastNonAnsweredResult);
        }

        return new CidAnswerState(false, null, result);
    }

    private sealed class CidAnswerState
    {
        public CidAnswerState(bool answered, string? answeredCallee, string? lastNonAnsweredResult)
        {
            Answered = answered;
            AnsweredCallee = answeredCallee;
            LastNonAnsweredResult = lastNonAnsweredResult;
        }

        public bool Answered { get; }
        public string? AnsweredCallee { get; }
        public string? LastNonAnsweredResult { get; }
    }
}

/// <summary>CID sticky 상태 조회용 스냅샷.</summary>
public readonly record struct CidAnswerSnapshot(
    bool Answered,
    string? AnsweredCallee,
    string? LastNonAnsweredResult);
