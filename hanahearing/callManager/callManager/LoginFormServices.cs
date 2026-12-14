using callManager.WebServer.Services;
using callManager.WebServer.Services.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using System.Windows.Forms;

namespace callManager
{
    /// <summary>
    /// LoginForm과 DI 컨테이너 간 서비스 공유를 위한 정적 클래스
    /// </summary>
    public static class LoginFormServices
    {
        private static IEventManager? _sharedEventManager;
        private static ISignaturePadBridge? _sharedSignaturePadBridge;
        private static RecordingManifestService? _sharedManifestService;
        private static readonly object _lock = new object();

        /// <summary>
        /// EventManager 인스턴스 공유 (LoginForm과 DI 컨테이너에서 동일 인스턴스 사용)
        /// </summary>
        public static IEventManager GetOrCreateEventManager()
        {
            if (_sharedEventManager == null)
            {
                lock (_lock)
                {
                    if (_sharedEventManager == null)
                    {
                        // EventManager 기본 생성자 사용
                        _sharedEventManager = new EventManager();
                        
                        Console.WriteLine("🔧 LoginFormServices: 공유 EventManager 인스턴스 생성됨");
                    }
                }
            }
            
            return _sharedEventManager;
        }

        /// <summary>
        /// DI 컨테이너에서 공유 EventManager 등록
        /// </summary>
        public static IEventManager GetSharedEventManager()
        {
            return GetOrCreateEventManager();
        }

        /// <summary>
        /// SignaturePadBridge 인스턴스 공유 (STA 스레드 요구사항으로 인한 공유)
        /// </summary>
        public static ISignaturePadBridge GetOrCreateSignaturePadBridge()
        {
            if (_sharedSignaturePadBridge == null)
            {
                lock (_lock)
                {
                    if (_sharedSignaturePadBridge == null)
                    {
                        // Configuration과 Logger는 나중에 주입받을 수 있도록 null 허용
                        var loggerFactory = LoggerFactory.Create(builder => builder.AddConsole());
                        var logger = loggerFactory.CreateLogger<SignaturePadBridge>();
                        
                        var basePath = Path.GetDirectoryName(Application.ExecutablePath) ?? Directory.GetCurrentDirectory();
                        var environment = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") ?? "Product";
                        var configuration = new ConfigurationBuilder()
                            .AddCallManagerJsonFiles(basePath, environment)
                            .Build();
                        
                        _sharedSignaturePadBridge = new SignaturePadBridge(logger, configuration);
                        
                        // 서명패드 초기화 (AppData user-settings 병합값)
                        var signatureConfig = configuration.GetSection("Signature");
                        int port = signatureConfig.GetValue("ComPort", CallManagerUserStore.DefaultComPort);
                        int baudRate = signatureConfig.GetValue("BaudRate", CallManagerUserStore.DefaultBaudRate);
                        
                        if (_sharedSignaturePadBridge.Initialize(port, baudRate))
                        {
                            Console.WriteLine($"🖊️ LoginFormServices: 서명패드 초기화 성공 (COM{port}, {baudRate} bps)");
                        }
                        else
                        {
                            Console.WriteLine($"⚠️ LoginFormServices: 서명패드 초기화 실패 (COM{port})");
                        }
                    }
                }
            }
            
            return _sharedSignaturePadBridge;
        }

        /// <summary>
        /// DI 컨테이너에서 공유 SignaturePadBridge 등록
        /// </summary>
        public static ISignaturePadBridge GetSharedSignaturePadBridge()
        {
            return GetOrCreateSignaturePadBridge();
        }

        /// <summary>
        /// KTComBridge 인스턴스 공유 (LoginForm과 DI 컨테이너에서 동일 인스턴스 사용)
        /// </summary>
        private static IKTComBridge? _sharedKTComBridge;

        /// <summary>
        /// 공유 KTComBridge 인스턴스 설정
        /// </summary>
        public static void SetSharedKTComBridge(IKTComBridge bridge)
        {
            lock (_lock)
            {
                _sharedKTComBridge = bridge;
                Console.WriteLine("🔧 LoginFormServices: 공유 KTComBridge 인스턴스 등록됨");
            }
        }

        /// <summary>
        /// 공유 KTComBridge 인스턴스 조회
        /// </summary>
        public static IKTComBridge GetSharedKTComBridge()
        {
            if (_sharedKTComBridge == null)
            {
                throw new InvalidOperationException("KTComBridge가 아직 초기화되지 않았습니다. LoginForm에서 먼저 SetSharedKTComBridge()를 호출하세요.");
            }
            return _sharedKTComBridge;
        }

        /// <summary>
        /// RecordingManifestService 인스턴스 공유 (LoginForm과 DI 컨테이너에서 동일 인스턴스 사용)
        /// </summary>
        public static RecordingManifestService GetOrCreateManifestService(IConfiguration configuration)
        {
            if (_sharedManifestService == null)
            {
                lock (_lock)
                {
                    if (_sharedManifestService == null)
                    {
                        var logger = CallManagerLogging.GetLoggerFactory(configuration)
                            .CreateLogger<RecordingManifestService>();

                        _sharedManifestService = new RecordingManifestService(logger, configuration);

                        Console.WriteLine("📋 LoginFormServices: 공유 RecordingManifestService 인스턴스 생성됨");
                    }
                }
            }

            return _sharedManifestService;
        }

        /// <summary>
        /// DI 컨테이너에서 공유 RecordingManifestService 등록
        /// </summary>
        public static RecordingManifestService GetSharedManifestService()
        {
            if (_sharedManifestService == null)
            {
                throw new InvalidOperationException(
                    "RecordingManifestService가 아직 초기화되지 않았습니다. LoginForm에서 먼저 GetOrCreateManifestService(configuration)를 호출하세요.");
            }
            return _sharedManifestService;
        }
    }
}
