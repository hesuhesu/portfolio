using System.Security.Cryptography;
using System.Text;
using AxKTPCBizLib;
using Microsoft.Extensions.Configuration;
using callManager.WebServer.Services;
using callManager.WebServer.Services.Interfaces;
using Microsoft.Extensions.Logging;
using callManager.WebServer.Models;

namespace callManager
{
    public partial class LoginForm : Form
    {
        private NotifyIcon trayIcon = null!;
        private ContextMenuStrip contextMenu = null!;
        private bool isLoggedIn = false;
        private string currentUserId = string.Empty;
        private callManager.WebServer.Services.KTComBridge ktComBridge = null!;
        private IConfiguration _configuration = null!;
        private volatile bool _isProcessingLoginStatus = false;
        private volatile bool _userRequestedLogout = false;
        private Panel hiddenPanel = null!; // boot-lifecycle: 생성자 인자 전달 유지(실제 COM 호스트는 전용 STA)

        public LoginForm()
        {
            InitializeComponent();
            InitializeTrayIcon();

            // BeginInvoke/InvokeRequired용 핸들 선생성
            _ = Handle;

            hiddenPanel = new Panel();
            hiddenPanel.Visible = false;
            hiddenPanel.Size = new Size(1, 1);
            hiddenPanel.Location = new Point(-10, -10);
            this.Controls.Add(hiddenPanel);

            // Configuration: EXE appsettings → env → AppData user-settings.json(마지막 병합)
            var basePath = Path.GetDirectoryName(Application.ExecutablePath) ?? Directory.GetCurrentDirectory();
            var environment = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") ?? "Product";
            CallManagerUserStore.MigrateFromAppSettingsIfNeeded(
                new ConfigurationBuilder()
                    .SetBasePath(basePath)
                    .AddJsonFile("appsettings.json", optional: false, reloadOnChange: false)
                    .AddJsonFile($"appsettings.{environment}.json", optional: true, reloadOnChange: false)
                    .Build());
            _configuration = new ConfigurationBuilder()
                .AddCallManagerJsonFiles(basePath, environment)
                .Build();

            // EventManager와 Logger 생성 (간단한 구현)
            // 🔧 FIX: 정적 인스턴스로 생성하여 DI와 공유
            var eventManager = LoginFormServices.GetOrCreateEventManager();
            var logger = CallManagerLogging.GetLoggerFactory(_configuration).CreateLogger<KTComBridge>();

            // 녹음 manifest service 생성 (DI와 공유)
            var manifestService = LoginFormServices.GetOrCreateManifestService(_configuration);

            // boot-lifecycle: hiddenPanel 전달 경로 유지(COM 컨테이너로는 미사용)
            ktComBridge = new KTComBridge(eventManager, logger, _configuration, hiddenPanel, manifestService);

            // 🔧 공유 KTComBridge 인스턴스 등록 (DI에서도 사용할 수 있도록)
            LoginFormServices.SetSharedKTComBridge(ktComBridge);

            // 로그인 상태 변경 이벤트 구독 (초기화 전에 먼저 연결)
            ktComBridge.LoginStatusChanged += OnLoginStatusChanged;
            
            // 저장된 자격증명 로드
            LoadSavedCredentials();
            
            // KTComBridge 초기화 후 자동 로그인 (동기적으로 처리)
            _ = InitializeAndAutoLogin();
        }

        private async Task InitializeAndAutoLogin()
        {
            try
            {
                // 먼저 KTComBridge 초기화를 완료
                await ktComBridge.InitializeAsync();

                // 초기화 완료 후 약간 대기 (이벤트 핸들러 등록 완료 보장)
                await Task.Delay(1000);

                // 자동 로그인 시도
                await AttemptAutoLogin();

                // 웹서버는 Program.cs에서 독립적으로 시작됨 (로그인과 무관)
            }
            catch (Exception ex)
            {
                MessageBox.Show($"초기화 중 오류 발생: {ex.Message}", "초기화 오류",
                               MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void InitializeTrayIcon()
        {
            trayIcon = new NotifyIcon
            {
                Text = "CallManager - 연결 대기",
                Visible = true
            };
            
            // 아이콘 설정 (임시 아이콘)
            try
            {
                trayIcon.Icon = SystemIcons.Application;
            }
            catch
            {
                // 아이콘 로드 실패 시 기본 아이콘 사용
                trayIcon.Icon = SystemIcons.Information;
            }
            
            // 컨텍스트 메뉴 생성
            contextMenu = new ContextMenuStrip();
            trayIcon.ContextMenuStrip = contextMenu;
            
            // 초기 메뉴는 로그아웃 상태로 설정
            UpdateTrayMenu(false);
            trayIcon.DoubleClick += ShowLoginForm;
        }

        private async Task AttemptAutoLogin()
        {
            var (userId, password, apiKey) = LoadCredentials();
            
            if (!string.IsNullOrEmpty(userId) && !string.IsNullOrEmpty(password) && !string.IsNullOrEmpty(apiKey))
            {
                try
                {
                    var result = await ktComBridge.LoginAsync(apiKey, userId, password);
                    
                    if (result)
                    {
                        // Login() 200만으로는 EventLogin 전 — 트레이가 "연결 대기"에 고착되지 않게 중간 표시
                        trayIcon.Text = "CallManager - 로그인 확인 중...";
                        await Task.Delay(500);
                    }
                }
                catch (Exception ex)
                {
                    // 자동 로그인 실패는 조용히 처리 (사용자가 수동으로 다시 시도할 수 있음)
                    System.Diagnostics.Debug.WriteLine($"Auto-login failed: {ex.Message}");
                }
            }
        }


        private void textPassword_KeyPress(object sender, KeyPressEventArgs e)
        {
            if (e.KeyChar == (char)Keys.Enter)
            {
                BtnLogin_Click(btnLogin, EventArgs.Empty);
            }
        }

        private void btnCancel_Click(object sender, EventArgs e)
        {
            this.HideToTray();
        }

        private async void BtnLogin_Click(object sender, EventArgs e)
        {
            if (string.IsNullOrWhiteSpace(textUserId.Text) || 
                string.IsNullOrWhiteSpace(textPassword.Text) ||
                string.IsNullOrWhiteSpace(textApiKey.Text))
            {
                MessageBox.Show("사용자 ID, 비밀번호, API Key를 모두 입력하세요.", "입력 오류", 
                               MessageBoxButtons.OK, MessageBoxIcon.Warning);
                return;
            }
            
            // 수동 로그인 시 플래그 리셋
            _userRequestedLogout = false;
            
            btnLogin.Enabled = false;
            btnLogin.Text = "로그인 중...";
            
            try
            {
                var result = await ktComBridge.LoginAsync(textApiKey.Text, textUserId.Text, textPassword.Text);
                
                if (result)
                {
                    if (chkRememberCredentials.Checked)
                    {
                        SaveCredentials(textUserId.Text, textPassword.Text, textApiKey.Text);
                    }

                    // Login() 200 — EventLogin 전까지 트레이가 "연결 대기"로 남지 않게
                    trayIcon.Text = "CallManager - 로그인 확인 중...";
                    this.HideToTray();
                }
                else
                {
                    MessageBox.Show("로그인 실패", "로그인 실패", 
                                  MessageBoxButtons.OK, MessageBoxIcon.Error);
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"로그인 중 오류가 발생했습니다: {ex.Message}", "오류", 
                              MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
            finally
            {
                btnLogin.Enabled = true;
                btnLogin.Text = "로그인";
            }
        }

        /// <summary>
        /// KT API 로그인 상태 변경 — COM/ThreadPool에서 오므로 BeginInvoke로만 UI 갱신(동기 Invoke 교착 금지).
        /// </summary>
        private void OnLoginStatusChanged(object? sender, LoginStatusChangedEventArgs e)
        {
            if (IsDisposed)
            {
                return;
            }

            void Apply()
            {
                if (_isProcessingLoginStatus)
                {
                    return;
                }

                _isProcessingLoginStatus = true;
                try
                {
                    HandleLoginStatusChangedSync(e);
                }
                finally
                {
                    _isProcessingLoginStatus = false;
                }
            }

            if (InvokeRequired)
            {
                BeginInvoke(new Action(Apply));
                return;
            }

            Apply();
        }
        
        /// <summary>로그인 상태 변경 시 트레이·메뉴 반영.</summary>
        private void HandleLoginStatusChangedSync(LoginStatusChangedEventArgs e)
        {
            
            // 사용자가 로그아웃한 후 자동 재로그인 차단
            if (_userRequestedLogout && e.IsLoggedIn)
            {
                
                // KT API가 자동으로 로그인했다면 다시 로그아웃 시도
                Task.Run(async () =>
                {
                    await Task.Delay(1000);  // 1초 대기
                    await ktComBridge.LogoutAsync();
                });
                
                return;
            }
            
            // 상태가 실제로 변경되었는지 확인
            if (isLoggedIn == e.IsLoggedIn && currentUserId == e.UserId)
            {
                return;
            }
            
            isLoggedIn = e.IsLoggedIn;
            currentUserId = e.UserId;
            
            UpdateTrayIconStatus(e.IsLoggedIn, e.UserId);
            UpdateTrayMenu(e.IsLoggedIn);
            
            if (e.IsLoggedIn)
            {
                // 로그인 성공 시 플래그 리셋
                _userRequestedLogout = false;

                // 로그인 성공 알림 (웹서버는 이미 실행 중)
                trayIcon.BalloonTipTitle = "CallManager";
                trayIcon.BalloonTipText = $"로그인 성공! ({e.UserId})";
                trayIcon.BalloonTipIcon = ToolTipIcon.Info;
                trayIcon.ShowBalloonTip(3000);
            }
            else
            {
                // 로그아웃 - 웹서버는 계속 실행
                
                // 로그아웃 알림
                trayIcon.BalloonTipTitle = "CallManager";
                trayIcon.BalloonTipText = $"로그아웃되었습니다. ({e.Message})";
                trayIcon.BalloonTipIcon = ToolTipIcon.Info;
                trayIcon.ShowBalloonTip(3000);
                
            }
        }




        private void UpdateTrayIconStatus(bool isConnected, string userName = "")
        {
            if (isConnected)
            {
                trayIcon.Text = $"CallManager - 연결됨 ({userName})";
                // 연결됨 아이콘으로 변경
            }
            else
            {
                trayIcon.Text = "CallManager - 연결 끊김";
                // 연결 끊김 아이콘으로 변경
            }
        }

        private async void OnLogout()
        {
            // 사용자가 의도적으로 로그아웃했음을 표시
            _userRequestedLogout = true;
            
            try
            {
                // KT API 로그아웃 요청 (실제 로그아웃은 EventLogin에서 처리됨)
                await ktComBridge.LogoutAsync();
            }
            catch (Exception ex)
            {
                MessageBox.Show($"로그아웃 중 오류 발생: {ex.Message}", "오류", 
                               MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void UpdateTrayMenu(bool isLoggedIn)
        {
            contextMenu.Items.Clear();

            var aiUploadMenuItem = new ToolStripMenuItem("AI 녹음 업로드")
            {
                CheckOnClick = true,
                Checked = CallManagerUserStore.GetEnableAiRecordingUpload(_configuration)
            };
            aiUploadMenuItem.Click += OnToggleAiRecordingUpload;
            
            if (isLoggedIn)
            {
                // 로그인 상태 메뉴
                var logoutMenuItem = new ToolStripMenuItem("로그아웃", null, (s, e) => OnLogout());
                var statusMenuItem = new ToolStripMenuItem("상태 확인", null, CheckStatus);
                var phoneConfigMenuItem = new ToolStripMenuItem("전화 환경설정", null, ShowPhoneConfig);
                var lineJoinMenuItem = new ToolStripMenuItem("회선청약", null, ShowLineJoin);
                var settingsMenuItem = new ToolStripMenuItem("설정", null, ShowSettings);
                var helpMenuItem = new ToolStripMenuItem("도움말", null, ShowHelp);
                var separatorMenuItem = new ToolStripSeparator();
                var exitMenuItem = new ToolStripMenuItem("종료", null, ExitApplication);
                
                contextMenu.Items.AddRange(new ToolStripItem[]
                {
                    logoutMenuItem,
                    statusMenuItem,
                    phoneConfigMenuItem,
                    lineJoinMenuItem,
                    aiUploadMenuItem,
                    settingsMenuItem,
                    helpMenuItem,
                    separatorMenuItem,
                    exitMenuItem
                });
            }
            else
            {
                // 로그아웃 상태 메뉴
                var loginMenuItem = new ToolStripMenuItem("로그인", null, ShowLoginForm);
                var statusMenuItem = new ToolStripMenuItem("상태 확인", null, CheckStatus);
                var settingsMenuItem = new ToolStripMenuItem("설정", null, ShowSettings);
                var helpMenuItem = new ToolStripMenuItem("도움말", null, ShowHelp);
                var separatorMenuItem = new ToolStripSeparator();
                var exitMenuItem = new ToolStripMenuItem("종료", null, ExitApplication);
                
                contextMenu.Items.AddRange(new ToolStripItem[]
                {
                    loginMenuItem,
                    statusMenuItem,
                    aiUploadMenuItem,
                    settingsMenuItem,
                    helpMenuItem,
                    separatorMenuItem,
                    exitMenuItem
                });
            }
        }

        /// <summary>트레이에서 AI 녹음 업로드 on/off — AppData에 즉시 저장.</summary>
        private void OnToggleAiRecordingUpload(object? sender, EventArgs e)
        {
            if (sender is not ToolStripMenuItem item)
            {
                return;
            }

            try
            {
                CallManagerUserStore.SetEnableAiRecordingUpload(item.Checked);
                trayIcon.BalloonTipTitle = "CallManager";
                trayIcon.BalloonTipText = item.Checked
                    ? "AI 녹음 업로드를 켰습니다."
                    : "AI 녹음 업로드를 껐습니다.";
                trayIcon.BalloonTipIcon = ToolTipIcon.Info;
                trayIcon.ShowBalloonTip(2000);
            }
            catch (Exception ex)
            {
                item.Checked = !item.Checked;
                MessageBox.Show(
                    $"AI 녹음 업로드 설정 저장 실패:\n{ex.Message}",
                    "오류",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error);
            }
        }

        private void ShowLoginForm(object? sender, EventArgs e)
        {
            this.ShowInTaskbar = true;
            this.Show();
            this.WindowState = FormWindowState.Normal;
            this.BringToFront();
            this.Activate();
            this.Focus();
        }

        private void HideToTray()
        {
            this.Hide();
            this.WindowState = FormWindowState.Minimized;
            this.ShowInTaskbar = false;
        }

        private void CheckStatus(object? sender, EventArgs e)
        {
            var status = isLoggedIn ? "연결됨" : "연결 끊김";
            var user = isLoggedIn ? currentUserId : "없음";
            var webServer = Program.IsWebServerRunning ? "실행 중" : "중지됨";
            
            MessageBox.Show(
                $"로그인 상태: {status}\n" +
                $"사용자: {user}\n" +
                $"웹서버: {webServer}\n" +
                $"API 주소: http://localhost:25000",
                "CallManager 상태",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information);
        }

        private void ShowSettings(object? sender, EventArgs e)
        {
            try
            {
                // SignaturePadBridge 참조 가져오기 (즉시 적용을 위해)
                var signaturePadBridge = LoginFormServices.GetOrCreateSignaturePadBridge();
                using (var settingsForm = new SettingsForm(_configuration, signaturePadBridge))
                {
                    if (settingsForm.ShowDialog() == DialogResult.OK)
                    {
                        // 설정 저장 후 트레이 체크 상태 동기화
                        UpdateTrayMenu(isLoggedIn);
                    }
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"설정 창을 열 수 없습니다:\n{ex.Message}", 
                               "오류", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private async void ShowPhoneConfig(object? sender, EventArgs e)
        {
            try
            {
                // 로그인 상태 확인
                if (!isLoggedIn)
                {
                    MessageBox.Show(
                        "전화 환경설정은 로그인 후에 사용할 수 있습니다.\n먼저 로그인해 주세요.",
                        "로그인 필요",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Information);
                    return;
                }

                // KT API ShowConfig 호출 (0x9021: 통화설정 > 통화상태설정)
                var result = await ktComBridge.ShowConfigAsync(0x9021, 0);
                
                // 결과 처리 (필요시)
                if (result == 0)
                {
                    // 권한 없음 또는 오류
                    // ShowConfig는 자체적으로 창을 띄우므로 추가 메시지 불필요
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"전화 환경설정을 열 수 없습니다:\n{ex.Message}", 
                               "오류", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private async void ShowLineJoin(object? sender, EventArgs e)
        {
            try
            {
                // 로그인 상태 확인
                if (!isLoggedIn)
                {
                    MessageBox.Show(
                        "회선청약은 로그인 후에 사용할 수 있습니다.\n먼저 로그인해 주세요.",
                        "로그인 필요",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Information);
                    return;
                }

                // 저장된 credentials에서 AuthKey 가져오기 (로그인과 동일한 방식)
                var (userId, password, apiKey) = LoadCredentials();
                
                if (string.IsNullOrWhiteSpace(apiKey))
                {
                    MessageBox.Show(
                        "API Key 정보를 찾을 수 없습니다.\n로그인을 다시 시도해 주세요.",
                        "설정 오류",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Warning);
                    return;
                }

                // KT API LineJoin 호출
                var result = await ktComBridge.LineJoinAsync(apiKey);
                
                // 결과 처리
                if (result > 0)
                {
                    // 성공적으로 완료
                    // LineJoin은 자체적으로 창을 띄우므로 추가 메시지 불필요
                }
                else if (result == 0)
                {
                    // 사용자가 취소했거나 오류 발생
                    // 로그에 이미 기록되므로 추가 메시지 불필요
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"회선청약을 열 수 없습니다:\n{ex.Message}", 
                               "오류", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private async void ShowHelp(object? sender, EventArgs e)
        {
            try
            {
                await ktComBridge.ShowHelpAsync();
            }
            catch (Exception ex)
            {
                MessageBox.Show($"도움말을 열 수 없습니다:\n{ex.Message}", 
                               "오류", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }


        private async void btnFindPassword_Click(object? sender, EventArgs e)
        {
            try
            {
                await ktComBridge.FindPasswdExAsync();
            }
            catch (Exception ex)
            {
                MessageBox.Show($"비밀번호 찾기를 열 수 없습니다:\n{ex.Message}", 
                               "오류", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void ExitApplication(object? sender, EventArgs e)
        {
            if (MessageBox.Show("CallManager를 종료하시겠습니까?", "종료 확인", 
                              MessageBoxButtons.YesNo, MessageBoxIcon.Question) == DialogResult.Yes)
            {
                // 트레이 아이콘 제거
                trayIcon.Visible = false;
                trayIcon.Dispose();
                
                // 애플리케이션 종료 (웹서버는 Program.cs에서 자동 정리)
                Application.Exit();
            }
        }

        private void LoginForm_FormClosing(object sender, FormClosingEventArgs e)
        {
            if (e.CloseReason == CloseReason.UserClosing)
            {
                e.Cancel = true;
                HideToTray();
            }
        }

        protected override void OnLoad(EventArgs e)
        {
            // 첫 시작 시 트레이로 숨김
            base.OnLoad(e);
            this.Hide();
            this.WindowState = FormWindowState.Minimized;
            this.ShowInTaskbar = false;
        }

        #region Credential Management

        private void SaveCredentials(string userId, string password, string apiKey)
        {
            try
            {
                CredentialProtector.Save(userId, password, apiKey);
            }
            catch (Exception ex)
            {
                MessageBox.Show($"자격증명 저장 실패: {ex.Message}", "경고",
                              MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }

        private (string userId, string password, string apiKey) LoadCredentials()
        {
            try
            {
                return CredentialProtector.Load();
            }
            catch
            {
                return (string.Empty, string.Empty, string.Empty);
            }
        }

        private void LoadSavedCredentials()
        {
            var (userId, password, apiKey) = LoadCredentials();
            
            if (!string.IsNullOrEmpty(userId))
            {
                textUserId.Text = userId;
                textPassword.Text = password;
                textApiKey.Text = apiKey;
                chkRememberCredentials.Checked = true;
            }
        }

        #endregion

        #region Nested Classes

        /// <summary>
        /// 자격증명 암호화/복호화 유틸리티 (Windows ProtectedData 사용)
        /// </summary>
        private static class CredentialProtector
        {
            private static readonly string ConfigPath = CallManagerUserStore.CredentialsPath;

            /// <summary>
            /// 자격증명 저장 (암호화)
            /// </summary>
            public static void Save(string userId, string password, string apiKey)
            {
                var directoryPath = Path.GetDirectoryName(ConfigPath);
                if (directoryPath != null)
                {
                    Directory.CreateDirectory(directoryPath);
                }

                var encryptedUserId = Convert.ToBase64String(
                    ProtectedData.Protect(
                        Encoding.UTF8.GetBytes(userId),
                        null,
                        DataProtectionScope.CurrentUser));

                var encryptedPassword = Convert.ToBase64String(
                    ProtectedData.Protect(
                        Encoding.UTF8.GetBytes(password),
                        null,
                        DataProtectionScope.CurrentUser));

                var encryptedApiKey = Convert.ToBase64String(
                    ProtectedData.Protect(
                        Encoding.UTF8.GetBytes(apiKey),
                        null,
                        DataProtectionScope.CurrentUser));

                File.WriteAllLines(ConfigPath, new[] { encryptedUserId, encryptedPassword, encryptedApiKey });
            }

            /// <summary>
            /// 자격증명 로드 (복호화)
            /// </summary>
            public static (string userId, string password, string apiKey) Load()
            {
                if (!File.Exists(ConfigPath))
                {
                    // 이전 JSON 파일이 있으면 삭제 (마이그레이션)
                    var oldJsonPath = Path.Combine(
                        Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),
                        "CallManager",
                        "credentials.json");
                    if (File.Exists(oldJsonPath))
                    {
                        try { File.Delete(oldJsonPath); } catch { }
                    }

                    return (string.Empty, string.Empty, string.Empty);
                }

                var lines = File.ReadAllLines(ConfigPath);
                if (lines.Length < 3)
                {
                    return (string.Empty, string.Empty, string.Empty);
                }

                var userId = Encoding.UTF8.GetString(
                    ProtectedData.Unprotect(
                        Convert.FromBase64String(lines[0]),
                        null,
                        DataProtectionScope.CurrentUser));

                var password = Encoding.UTF8.GetString(
                    ProtectedData.Unprotect(
                        Convert.FromBase64String(lines[1]),
                        null,
                        DataProtectionScope.CurrentUser));

                var apiKey = lines.Length >= 3
                    ? Encoding.UTF8.GetString(
                        ProtectedData.Unprotect(
                            Convert.FromBase64String(lines[2]),
                            null,
                            DataProtectionScope.CurrentUser))
                    : string.Empty;

                return (userId, password, apiKey);
            }
        }

        #endregion

        #region Cleanup

        /// <summary>
        /// 프로그램 종료 시 정리 작업 (KTComBridge 로그아웃 포함)
        /// </summary>
        public void CleanupOnExit()
        {
            try
            {
                // KTComBridge Dispose 호출 (로그인 상태면 자동 로그아웃)
                if (ktComBridge != null)
                {
                    ktComBridge.Dispose();
                }
            }
            catch (Exception ex)
            {
                // 오류 무시 (종료 시점이므로)
                System.Diagnostics.Debug.WriteLine($"CleanupOnExit 중 오류: {ex.Message}");
            }
        }

        #endregion

    }
}
