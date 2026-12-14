using callManager.WebServer.Services;
using Xunit;

namespace callManager.Tests;

/// <summary>동일 DBID CID 팬아웃 sticky-200 규칙 검증.</summary>
public class CidAnswerTrackerTests
{
    [Fact]
    public void Remember_200_then_407_keeps_answered_and_callee()
    {
        var tracker = new CidAnswerTracker();
        const string dbid = "same-dbid";

        tracker.Remember(dbid, "200", "0232889305");
        tracker.Remember(dbid, "407", "07042889307");
        tracker.Remember(dbid, "407", "07042889306");

        Assert.True(tracker.IsAnswered(dbid));
        Assert.True(tracker.TryGetAnsweredCallee(dbid, out string? callee));
        Assert.Equal("0232889305", callee);
        Assert.True(tracker.TryGetSnapshot(dbid, out CidAnswerSnapshot snap));
        Assert.True(snap.Answered);
        Assert.Equal("0232889305", snap.AnsweredCallee);
    }

    [Fact]
    public void Remember_only_407_is_not_answered()
    {
        var tracker = new CidAnswerTracker();
        const string dbid = "miss-only";

        tracker.Remember(dbid, "407", "07042889307");
        tracker.Remember(dbid, "407", "07042889306");

        Assert.True(tracker.HasHistory(dbid));
        Assert.False(tracker.IsAnswered(dbid));
        Assert.False(tracker.TryGetAnsweredCallee(dbid, out _));
        Assert.True(tracker.TryGetLastNonAnsweredResult(dbid, out string? last));
        Assert.Equal("407", last);
    }

    [Fact]
    public void Remember_407_then_200_upgrades_to_answered()
    {
        var tracker = new CidAnswerTracker();
        const string dbid = "late-answer";

        tracker.Remember(dbid, "407", "07042889307");
        tracker.Remember(dbid, "200", "0232889305");

        Assert.True(tracker.IsAnswered(dbid));
        Assert.True(tracker.TryGetAnsweredCallee(dbid, out string? callee));
        Assert.Equal("0232889305", callee);
        Assert.True(tracker.TryGetLastNonAnsweredResult(dbid, out string? last));
        Assert.Equal("407", last);
    }

    [Fact]
    public void HasHistory_false_when_never_remembered()
    {
        var tracker = new CidAnswerTracker();
        Assert.False(tracker.HasHistory("unknown"));
        Assert.False(tracker.IsAnswered("unknown"));
    }

    [Fact]
    public void Clear_removes_history()
    {
        var tracker = new CidAnswerTracker();
        tracker.Remember("db", "200", "010");
        tracker.Clear("db");
        Assert.False(tracker.HasHistory("db"));
    }

    [Fact]
    public async Task Remember_parallel_with_200_stays_answered()
    {
        var tracker = new CidAnswerTracker();
        const string dbid = "parallel";

        Task[] tasks =
        {
            Task.Run(() => tracker.Remember(dbid, "200", "0232889305")),
            Task.Run(() => tracker.Remember(dbid, "407", "07042889307")),
            Task.Run(() => tracker.Remember(dbid, "407", "07042889306")),
            Task.Run(() => tracker.Remember(dbid, "404", "07042889308")),
        };

        await Task.WhenAll(tasks);

        Assert.True(tracker.IsAnswered(dbid));
        Assert.True(tracker.TryGetAnsweredCallee(dbid, out string? callee));
        Assert.Equal("0232889305", callee);
    }
}
