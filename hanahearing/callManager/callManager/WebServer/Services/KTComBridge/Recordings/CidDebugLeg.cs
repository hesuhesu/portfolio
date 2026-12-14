namespace callManager.WebServer.Services;

/// <summary>디버그 CID 팬아웃 한 leg (실 EventV2CID sResult/callee와 동일 의미).</summary>
public sealed class CidDebugLeg
{
    public string SResult { get; set; } = string.Empty;
    public string? Callee { get; set; }
}
