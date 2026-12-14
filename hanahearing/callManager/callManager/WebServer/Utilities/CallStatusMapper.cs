namespace callManager.WebServer.Utilities;

/// <summary>
/// KT API 상태 코드를 통합 상태 값으로 변환하는 유틸리티
/// </summary>
public static class CallStatusMapper
{
    /// <summary>
    /// 수신 전화 상태 코드를 통합 상태 값으로 변환
    /// </summary>
    public static string ToIncomingStatus(string? status)
    {
        return status switch
        {
            "201" or "101" or "102" or "111" or "112" => "incoming-ringing",
            "200" => "incoming-connected",
            "404" => "busy",
            "407" or "408" or "202" => "incoming-missed",
            _ => "unknown"
        };
    }

    /// <summary>
    /// 발신 전화 상태 코드를 통합 상태 값으로 변환
    /// </summary>
    public static string ToOutgoingStatus(string? status)
    {
        return status switch
        {
            "200" => "outgoing-connected",
            "407" => "failed",
            _ => "outgoing-dialing"
        };
    }

    /// <summary>
    /// 결과 코드(string)에서 이벤트 타입 결정
    /// </summary>
    public static string ToEventType(string? status)
    {
        return status switch
        {
            "101" or "102" or "111" or "112" => "CallIncoming",
            "200" or "201" => "CallConnected",
            "202" => "CallMissed",
            "404" => "CallBusy",
            "407" => "CallFailed",
            _ => "CallUnknown"
        };
    }

    /// <summary>
    /// 결과 코드(int)에서 이벤트 타입 결정
    /// </summary>
    public static string ToEventType(int result)
    {
        return result switch
        {
            101 or 102 or 111 or 112 => "CallIncoming",
            200 or 201 => "CallConnected",
            202 => "CallMissed",
            404 => "CallBusy",
            407 => "CallFailed",
            _ => "CallUnknown"
        };
    }
}
