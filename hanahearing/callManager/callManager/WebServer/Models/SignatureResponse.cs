namespace callManager.WebServer.Models
{
    /// <summary>
    /// Response model for signature operations
    /// </summary>
    public class SignatureResponse
    {
        public string RequestId { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty; // pending | collecting | completed | failed
        public bool HasData { get; set; }
        public SignatureData? Data { get; set; }
        public string? Message { get; set; }
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
    }

    /// <summary>
    /// Signature data with multiple formats
    /// </summary>
    public class SignatureData
    {
        public SignatureFormats Formats { get; set; } = new();
        public SignatureMetadata Metadata { get; set; } = new();
    }

    /// <summary>
    /// Multiple format options for signature data
    /// </summary>
    public class SignatureFormats
    {
        public string? PngBase64 { get; set; }    // Transparent background PNG (recommended)
        public string? SvgData { get; set; }      // SVG vector data
        public string? BmpBase64 { get; set; }    // Original BMP (compatibility)
        public string? RawHex { get; set; }       // NICEPOS raw HEX data
    }

    /// <summary>
    /// Metadata about the signature
    /// </summary>
    public class SignatureMetadata
    {
        public int Width { get; set; }
        public int Height { get; set; }
        public int SignaturePoints { get; set; }
        public DateTime CaptureTime { get; set; }
        public int AcknowledgmentCount { get; set; }
        public List<string> SessionAcknowledgments { get; set; } = new();
    }

    /// <summary>
    /// Performance metrics for signature operations
    /// </summary>
    public class SignatureMetrics
    {
        public int TotalRequests { get; set; }
        public int CompletedRequests { get; set; }
        public int FailedRequests { get; set; }
        public int ActiveRequests { get; set; }
        public int CachedResponses { get; set; }
        public DateTime LastCleanup { get; set; }
    }
}