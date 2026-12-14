using callManager.WebServer.Models;
using callManager.WebServer.Utilities;

namespace callManager.WebServer.Services;

/// <summary>
/// KT COM 원시 이벤트를 WebServer용 CallEvent로 정규화한다.
/// </summary>
internal static class KTCallEventFactory
{
    /// <summary>
    /// V2 CID 이벤트를 표준 통화 이벤트로 변환한다.
    /// </summary>
    public static CallEvent CreateIncomingEvent(
        string eventId,
        string dbid,
        string caller,
        string callee,
        string result,
        string source,
        string correlationId,
        int threadId)
    {
        return new CallEvent
        {
            EventId = eventId,
            EventType = CallStatusMapper.ToEventType(result),
            CallId = $"call_{dbid}",
            Caller = caller,
            Callee = callee,
            Status = CallStatusMapper.ToIncomingStatus(result),
            Timestamp = DateTime.UtcNow,
            AdditionalData = CreateCommonData(dbid, source, correlationId, threadId)
        };
    }

    /// <summary>
    /// 발신 CTC 이벤트를 표준 통화 이벤트로 변환한다.
    /// </summary>
    public static CallEvent CreateCtcEvent(
        string eventId,
        string miSeqno,
        string caller,
        string callee,
        string result,
        string? eventData,
        string correlationId,
        int threadId)
    {
        return new CallEvent
        {
            EventId = eventId,
            EventType = result switch
            {
                "200" => "CallConnected",
                "407" => "CallFailed",
                _ => "CallOutgoing"
            },
            CallId = $"call_out_{miSeqno}",
            Caller = caller,
            Callee = callee,
            Status = CallStatusMapper.ToOutgoingStatus(result),
            Timestamp = DateTime.UtcNow,
            AdditionalData = new Dictionary<string, object>
            {
                ["miSeqno"] = miSeqno,
                ["eventData"] = eventData ?? string.Empty,
                ["source"] = "EventCTC",
                ["correlation_id"] = correlationId,
                ["thread_id"] = threadId
            }
        };
    }

    /// <summary>
    /// DTC 이벤트를 표준 통화 이벤트로 변환한다.
    /// </summary>
    public static CallEvent CreateDtcEvent(
        string eventId,
        string dbid,
        string caller,
        string callee,
        int result,
        Dictionary<string, object> additionalData,
        string correlationId,
        int threadId)
    {
        additionalData["source"] = "EventDTC";
        additionalData["correlation_id"] = correlationId;
        additionalData["thread_id"] = threadId;
        additionalData["dbid"] = dbid;

        return new CallEvent
        {
            EventId = eventId,
            EventType = CallStatusMapper.ToEventType(result),
            CallId = $"call_{dbid}",
            Caller = caller,
            Callee = callee,
            Status = "outgoing-dialing",
            Timestamp = DateTime.UtcNow,
            AdditionalData = additionalData
        };
    }

    /// <summary>
    /// SMS 이벤트를 표준 이벤트로 변환한다.
    /// </summary>
    public static CallEvent CreateSmsEvent(
        string eventId,
        string slSeqno,
        string caller,
        string callee,
        string message,
        string correlationId,
        int threadId)
    {
        return new CallEvent
        {
            EventId = eventId,
            EventType = "SMSReceived",
            CallId = $"sms_{slSeqno}",
            Caller = caller,
            Callee = callee,
            Status = "Received",
            Timestamp = DateTime.UtcNow,
            AdditionalData = new Dictionary<string, object>
            {
                ["message"] = message,
                ["message_length"] = message.Length,
                ["slSeqno"] = slSeqno,
                ["source"] = "EventSMS",
                ["correlation_id"] = correlationId,
                ["thread_id"] = threadId
            }
        };
    }

    /// <summary>
    /// KT 레코딩 등록/종료 이벤트 등에서 AI 업로드 파이프라인을 돌릴 때 사용하는 CallEvent를 만든다 (EventManager에 넣지 않음).
    /// </summary>
    public static CallEvent CreateRecordingUploadTriggerEvent(
        string eventId,
        string dbid,
        string caller,
        string callee,
        string ktEventSource,
        int durationSeconds,
        string correlationId,
        int threadId,
        IReadOnlyDictionary<string, object>? triggerDetails = null)
    {
        var additional = new Dictionary<string, object>
        {
            ["dbid"] = dbid,
            ["source"] = ktEventSource,
            ["correlation_id"] = correlationId,
            ["thread_id"] = threadId,
            ["duration"] = durationSeconds
        };

        if (triggerDetails != null)
        {
            foreach (KeyValuePair<string, object> kv in triggerDetails)
            {
                additional[kv.Key] = kv.Value;
            }
        }

        return new CallEvent
        {
            EventId = eventId,
            EventType = "RecordingUploadTrigger",
            CallId = $"call_{dbid}",
            Caller = caller,
            Callee = callee,
            Status = "ended",
            Timestamp = DateTime.UtcNow,
            Duration = durationSeconds,
            AdditionalData = additional
        };
    }

    /// <summary>
    /// 종료 이벤트를 표준 통화 종료 이벤트로 변환한다.
    /// </summary>
    public static CallEvent CreateTerminatedEvent(
        string eventId,
        string dbid,
        string caller,
        string callee,
        int duration,
        int mode,
        string modeDescription,
        string correlationId,
        int threadId,
        string eventSource = "EventCallTerminate")
    {
        return new CallEvent
        {
            EventId = eventId,
            EventType = "CallEnded",
            CallId = $"call_{dbid}",
            Caller = caller,
            Callee = callee,
            Status = "ended",
            Timestamp = DateTime.UtcNow,
            Duration = duration,
            AdditionalData = new Dictionary<string, object>
            {
                ["mode"] = mode,
                ["mode_description"] = modeDescription,
                ["duration"] = duration,
                ["dbid"] = dbid,
                ["source"] = eventSource,
                ["correlation_id"] = correlationId,
                ["thread_id"] = threadId
            }
        };
    }

    private static Dictionary<string, object> CreateCommonData(
        string dbid,
        string source,
        string correlationId,
        int threadId)
    {
        return new Dictionary<string, object>
        {
            ["dbid"] = dbid,
            ["source"] = source,
            ["correlation_id"] = correlationId,
            ["thread_id"] = threadId
        };
    }
}
