using Microsoft.AspNetCore.Mvc;
using callManager.WebServer.Models;
using callManager.WebServer.Services.Interfaces;
using callManager.WebServer.Services;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Configuration;
using callManager.WebServer.Services.ImageProcessing;

namespace callManager.WebServer.Controllers
{
    /// <summary>
    /// Simple signature pad API controller
    /// </summary>
    [ApiController]
    [Route("api")]
    public class SignatureController : ControllerBase
    {
        private readonly ILogger<SignatureController> _logger;
        private readonly ISignaturePadBridge _signaturePadBridge;
        private readonly IConfiguration _configuration;

        public SignatureController(
            ILogger<SignatureController> logger,
            ISignaturePadBridge signaturePadBridge,
            IConfiguration configuration)
        {
            _logger = logger;
            _signaturePadBridge = signaturePadBridge;
            _configuration = configuration;
        }

        /// <summary>
        /// Request signature and wait for completion (blocking)
        /// No parameters needed - everything is fixed
        /// </summary>
        [HttpPost("signature")]
        public async Task<ActionResult<SignatureResponse>> ProcessSignature()
        {
            try
            {
                _logger.LogInformation("Signature request started");

                // Call signature pad directly - just like the sample code
                var result = await _signaturePadBridge.CollectSignatureAsync("서명해주세요");

                if (result.Success && !string.IsNullOrEmpty(result.SignatureHex))
                {
                    // Convert BMP to transparent PNG if we have a BMP file
                    string? pngBase64 = null;
                    
                    // First try: Use BMP file if it exists
                    if (!string.IsNullOrEmpty(result.BmpFilePath) && System.IO.File.Exists(result.BmpFilePath))
                    {
                        try
                        {
                            _logger.LogInformation($"Converting BMP file to PNG: {result.BmpFilePath}");
                            var bmpBytes = await System.IO.File.ReadAllBytesAsync(result.BmpFilePath);
                            var imageProcessor = new SignatureImageProcessor(null); // Pass null for logger
                            var pngBytes = await imageProcessor.ConvertToTransparentPngAsync(bmpBytes);
                            
                            if (pngBytes != null)
                            {
                                pngBase64 = $"data:image/png;base64,{Convert.ToBase64String(pngBytes)}";
                                _logger.LogInformation("Successfully converted BMP to PNG");
                            }
                            
                            // Delete the BMP file after conversion
                            try
                            {
                                System.IO.File.Delete(result.BmpFilePath);
                                _logger.LogInformation($"Deleted temporary BMP file: {result.BmpFilePath}");
                            }
                            catch (Exception delEx)
                            {
                                _logger.LogWarning(delEx, $"Failed to delete BMP file: {result.BmpFilePath}");
                            }
                        }
                        catch (Exception ex)
                        {
                            _logger.LogWarning(ex, "Failed to convert BMP to PNG");
                        }
                    }
                    else
                    {
                        _logger.LogWarning($"BMP file not created or not found. BmpFilePath: {result.BmpFilePath}");
                        
                        // Second try: Convert hex data directly to image if possible
                        // For now, we'll just return the raw hex data
                        // Later we can implement direct hex-to-image conversion
                    }

                    return Ok(new SignatureResponse
                    {
                        RequestId = Guid.NewGuid().ToString("N").Substring(0, 8),
                        Status = "completed",
                        HasData = true,
                        Data = new SignatureData
                        {
                            Formats = new SignatureFormats
                            {
                                PngBase64 = pngBase64,
                                RawHex = result.SignatureHex
                            },
                            Metadata = new SignatureMetadata
                            {
                                Width = 300,
                                Height = 150,
                                SignaturePoints = result.SignatureHex?.Length / 2 ?? 0,
                                CaptureTime = result.Timestamp
                            }
                        }
                    });
                }
                else
                {
                    return Ok(new SignatureResponse
                    {
                        RequestId = Guid.NewGuid().ToString("N").Substring(0, 8),
                        Status = "failed",
                        Message = result.ErrorMessage ?? "서명 수집 실패",
                        HasData = false
                    });
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error processing signature request");
                return StatusCode(500, new SignatureResponse
                {
                    RequestId = string.Empty,
                    Status = "failed",
                    Message = "Internal server error",
                    HasData = false
                });
            }
        }
    }
}