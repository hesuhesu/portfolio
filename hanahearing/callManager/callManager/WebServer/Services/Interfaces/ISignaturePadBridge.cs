namespace callManager.WebServer.Services.Interfaces
{
    public interface ISignaturePadBridge : IDisposable
    {
        /// <summary>
        /// Initialize the signature pad with port and baud rate
        /// </summary>
        bool Initialize(int port, int baudRate);

        /// <summary>
        /// Reinitialize the signature pad (for hot reload)
        /// </summary>
        bool Reinitialize();

        /// <summary>
        /// Collect a signature from the pad
        /// </summary>
        Task<SignatureResult> CollectSignatureAsync(string message);

        /// <summary>
        /// Get device information
        /// </summary>
        Task<string?> GetDeviceInfoAsync();
    }
}