using System;
using System.Threading;

namespace callManager.WebServer.Utilities;

/// <summary>
/// Correlation ID 생성 유틸리티
/// 중복된 ID 생성 패턴을 통합
/// </summary>
public static class CorrelationIdGenerator
{
    /// <summary>
    /// Correlation ID 생성
    /// </summary>
    /// <param name="prefix">접두사 (예: "login", "evt", "status")</param>
    /// <returns>생성된 Correlation ID (형식: {prefix}_{timestamp})</returns>
    public static string Generate(string prefix)
    {
        var timestamp = DateTime.UtcNow.ToString("yyMMddHHmmssfff");
        return $"{prefix}_{timestamp}";
    }
}
