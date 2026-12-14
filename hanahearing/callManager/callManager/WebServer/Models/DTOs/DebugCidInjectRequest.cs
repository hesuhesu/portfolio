using System.ComponentModel.DataAnnotations;

namespace callManager.WebServer.Models.DTOs;

/// <summary>디버그 CID 팬아웃 주입 요청.</summary>
public sealed class DebugCidInjectRequest
{
    [Required]
    public string Dbid { get; set; } = string.Empty;

    [Required]
    [MinLength(1)]
    public List<DebugCidLegDto> Legs { get; set; } = new();
}

/// <summary>디버그 CID leg (sResult / callee).</summary>
public sealed class DebugCidLegDto
{
    public string? SResult { get; set; }
    public string? Callee { get; set; }
}
