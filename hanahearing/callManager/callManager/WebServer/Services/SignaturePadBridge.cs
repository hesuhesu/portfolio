using System.Runtime.InteropServices;
using System.Text;
using System.Windows.Forms;
using callManager.WebServer.Services.Interfaces;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Configuration;

namespace callManager.WebServer.Services
{
    /// <summary>
    /// Simple bridge to NICEPOS signature pad - FIXED VERSION
    /// </summary>
    public class SignaturePadBridge : ISignaturePadBridge
    {
        #region DLL Imports

        [DllImport("NICEPOSICV105.dll", CharSet = CharSet.Unicode)]
        private static extern int OpenPort(int iPort, int iBaud);

        [DllImport("NICEPOSICV105.dll", CharSet = CharSet.Unicode)]
        private static extern int ClosePort();

        [DllImport("NICEPOSICV105.dll", CharSet = CharSet.Unicode)]
        private static extern int NicePosSign(int fcode, byte[] SeBuf, byte[] ReBuf, byte[] HexString, byte[] errcode);

        [DllImport("NICEPOSICV105.dll", CharSet = CharSet.Unicode)]
        private static extern int SetBmpFile(byte[] bSignData, int iSignLen, byte[] bDir);

        #endregion

        private readonly ILogger<SignaturePadBridge> _logger;
        private readonly IConfiguration _configuration;
        private int _port;
        private int _baudRate;

        public SignaturePadBridge(ILogger<SignaturePadBridge> logger, IConfiguration configuration)
        {
            // Register encoding provider for EUC-KR support
            Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);
            
            _logger = logger;
            _configuration = configuration;
            
            // Initialize with default values from configuration (AppData user-settings 병합 포함)
            var signatureConfig = _configuration.GetSection("Signature");
            _port = signatureConfig.GetValue("ComPort", CallManagerUserStore.DefaultComPort);
            _baudRate = signatureConfig.GetValue("BaudRate", CallManagerUserStore.DefaultBaudRate);
        }

        public bool Initialize(int port, int baudRate)
        {
            try
            {
                _port = port;
                _baudRate = baudRate;
                _logger.LogInformation($"SignaturePadBridge initialized with COM{port} at {baudRate} bps");
                return true;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to initialize signature pad bridge");
                return false;
            }
        }

        public bool Reinitialize()
        {
            try
            {
                // EXE appsettings → env → AppData user-settings.json 재로드
                var basePath = Path.GetDirectoryName(Application.ExecutablePath) ?? Directory.GetCurrentDirectory();
                var environment = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") ?? "Product";
                var freshConfiguration = new ConfigurationBuilder()
                    .AddCallManagerJsonFiles(basePath, environment)
                    .Build();
                
                var signatureConfig = freshConfiguration.GetSection("Signature");
                _port = signatureConfig.GetValue("ComPort", CallManagerUserStore.DefaultComPort);
                _baudRate = signatureConfig.GetValue("BaudRate", CallManagerUserStore.DefaultBaudRate);
                
                _logger.LogInformation($"SignaturePadBridge reinitialized with COM{_port} at {_baudRate} bps");
                return true;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to reinitialize signature pad bridge");
                return false;
            }
        }

        /// <summary>
        /// Collect signature - exactly like the sample code
        /// </summary>
        public async Task<SignatureResult> CollectSignatureAsync(string message)
        {
            return await Task.Run(() => CollectSignatureInternal());
        }

        private SignatureResult CollectSignatureInternal()
        {
            try
            {
                _logger.LogInformation($"Opening port {_port} at {_baudRate} baud");

                // Open port (exactly like sample)
                if (OpenPort(_port, _baudRate) != 1)
                {
                    _logger.LogError("Failed to open port");
                    return new SignatureResult
                    {
                        Success = false,
                        ErrorMessage = "포트오픈실패!"
                    };
                }

                try
                {
                    // Prepare buffers
                    byte[] sendBuffer = Encoding.GetEncoding(51949).GetBytes("                                서명해주세요");
                    byte[] recvBuffer = new byte[5120];
                    byte[] hexBuffer = new byte[5120];
                    byte[] errorBuffer = new byte[512];

                    _logger.LogInformation("Requesting signature from device");

                    // Request signature (0x42 = signature request function code)
                    int result = NicePosSign(0x42, sendBuffer, recvBuffer, hexBuffer, errorBuffer);
                    
                    if (result > 0)
                    {
                        // Extract signature data (only up to first null byte)
                        int dataLength = Array.IndexOf(recvBuffer, (byte)0);
                        if (dataLength == -1) dataLength = recvBuffer.Length;
                        
                        string signatureData = Encoding.Default.GetString(recvBuffer, 0, dataLength);

                        
                        _logger.LogInformation($"Signature collected successfully. Data length: {signatureData.Length}");

                        // Save as BMP if configured
                        string? bmpPath = null;
                        if (_configuration.GetValue<bool>("Signature:EnableFileSave", true) && !string.IsNullOrEmpty(signatureData))
                        {
                            bmpPath = SaveAsBitmap(signatureData);
                        }

                        return new SignatureResult
                        {
                            Success = true,
                            SignatureHex = signatureData,
                            BmpFilePath = bmpPath,
                            Timestamp = DateTime.UtcNow
                        };
                    }
                    else
                    {
                        _logger.LogError("NicePosSign call failed");
                        return new SignatureResult
                        {
                            Success = false,
                            ErrorMessage = "NicePosSign 호출실패!"
                        };
                    }
                }
                finally
                {
                    // Always close port
                    ClosePort();
                    _logger.LogInformation("Port closed");
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error collecting signature");
                return new SignatureResult
                {
                    Success = false,
                    ErrorMessage = ex.Message
                };
            }
        }

        private string? SaveAsBitmap(string signatureData)
        {
            try
            {
                // Fixed path for BMP file
                string fullPath = @"C:\NICEVCAT\SignData_File.bmp";
                string? directory = Path.GetDirectoryName(fullPath);
                
                if (directory != null && !Directory.Exists(directory))
                {
                    Directory.CreateDirectory(directory);
                }
                
                // Delete existing file if it exists
                if (File.Exists(fullPath))
                {
                    File.Delete(fullPath);
                }
                
                // Use ASCII for hex data, EUC-KR for file path
                byte[] signDataBytes = Encoding.ASCII.GetBytes(signatureData);
                byte[] pathBytes = Encoding.GetEncoding(51949).GetBytes(fullPath);
                
                int result = SetBmpFile(signDataBytes, signDataBytes.Length, pathBytes);
                
                if (result == 1)
                {
                    _logger.LogInformation($"BMP file saved successfully to {fullPath}");
                    return fullPath;
                }
                else
                {
                    _logger.LogWarning($"SetBmpFile failed with result: {result}");
                    return null;
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error in SaveAsBitmap");
                return null;
            }
        }

        public async Task<string?> GetDeviceInfoAsync()
        {
            return await Task.FromResult("NICEPOS Signature Pad");
        }

        public void Dispose()
        {
            // Nothing to dispose - we open/close port per request
        }
    }

    /// <summary>
    /// Simple signature result model
    /// </summary>
    public class SignatureResult
    {
        public bool Success { get; set; }
        public string? SignatureHex { get; set; }
        public string? BmpFilePath { get; set; }
        public string? ErrorMessage { get; set; }
        public DateTime Timestamp { get; set; }
    }
}