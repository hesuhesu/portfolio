using System;
using System.Windows.Forms;
using Microsoft.Extensions.Configuration;
using callManager.WebServer.Services.Interfaces;

namespace callManager
{
    public partial class SettingsForm : Form
    {
        private readonly IConfiguration _configuration;
        private readonly ISignaturePadBridge? _signaturePadBridge;
        private NumericUpDown numComPort = null!;
        private CheckBox chkAutoLogin = null!;
        private CheckBox chkAutoStartWebServer = null!;
        private CheckBox chkEnableAiRecordingUpload = null!;
        private Button btnSave = null!;
        private Button btnCancel = null!;
        private Label lblComPort = null!;
        private GroupBox grpSignature = null!;
        private GroupBox grpGeneral = null!;

        public SettingsForm(IConfiguration configuration, ISignaturePadBridge? signaturePadBridge = null)
        {
            _configuration = configuration;
            _signaturePadBridge = signaturePadBridge;
            InitializeComponent();
            LoadSettings();
        }

        private void InitializeComponent()
        {
            this.Text = "CallManager 설정";
            this.StartPosition = FormStartPosition.CenterScreen;
            this.FormBorderStyle = FormBorderStyle.FixedDialog;
            this.MaximizeBox = false;
            this.MinimizeBox = false;
            this.Size = new System.Drawing.Size(400, 360);
            this.Icon = SystemIcons.Application;

            grpSignature = new GroupBox
            {
                Text = "서명 패드 설정",
                Location = new System.Drawing.Point(12, 12),
                Size = new System.Drawing.Size(360, 80)
            };
            this.Controls.Add(grpSignature);

            lblComPort = new Label
            {
                Text = "COM 포트:",
                Location = new System.Drawing.Point(20, 35),
                Size = new System.Drawing.Size(70, 23),
                TextAlign = ContentAlignment.MiddleLeft
            };
            grpSignature.Controls.Add(lblComPort);

            numComPort = new NumericUpDown
            {
                Location = new System.Drawing.Point(100, 35),
                Size = new System.Drawing.Size(80, 23),
                Minimum = 1,
                Maximum = 256,
                Value = 1
            };
            grpSignature.Controls.Add(numComPort);

            grpGeneral = new GroupBox
            {
                Text = "일반 설정",
                Location = new System.Drawing.Point(12, 105),
                Size = new System.Drawing.Size(360, 145)
            };
            this.Controls.Add(grpGeneral);

            chkAutoLogin = new CheckBox
            {
                Text = "프로그램 시작 시 자동 로그인",
                Location = new System.Drawing.Point(20, 30),
                Size = new System.Drawing.Size(320, 23),
                TextAlign = ContentAlignment.MiddleLeft
            };
            grpGeneral.Controls.Add(chkAutoLogin);

            chkAutoStartWebServer = new CheckBox
            {
                Text = "프로그램 시작 시 웹서버 자동 시작",
                Location = new System.Drawing.Point(20, 60),
                Size = new System.Drawing.Size(320, 23),
                TextAlign = ContentAlignment.MiddleLeft
            };
            grpGeneral.Controls.Add(chkAutoStartWebServer);

            chkEnableAiRecordingUpload = new CheckBox
            {
                Text = "AI 녹음 업로드 (통화 종료 후 백엔드 전송)",
                Location = new System.Drawing.Point(20, 90),
                Size = new System.Drawing.Size(320, 23),
                TextAlign = ContentAlignment.MiddleLeft
            };
            grpGeneral.Controls.Add(chkEnableAiRecordingUpload);

            btnSave = new Button
            {
                Text = "저장",
                Location = new System.Drawing.Point(210, 270),
                Size = new System.Drawing.Size(75, 30),
                UseVisualStyleBackColor = true
            };
            btnSave.Click += BtnSave_Click;
            this.Controls.Add(btnSave);

            btnCancel = new Button
            {
                Text = "취소",
                Location = new System.Drawing.Point(295, 270),
                Size = new System.Drawing.Size(75, 30),
                UseVisualStyleBackColor = true
            };
            btnCancel.Click += (s, e) => this.Close();
            this.Controls.Add(btnCancel);

            this.AcceptButton = btnSave;
            this.CancelButton = btnCancel;
        }

        private void LoadSettings()
        {
            var comPort = _configuration.GetValue<int>("Signature:ComPort", CallManagerUserStore.DefaultComPort);
            numComPort.Value = Math.Min(Math.Max(comPort, 1), 256);

            chkAutoLogin.Checked = _configuration.GetValue<bool>("CallManager:AutoLogin", false);
            chkAutoStartWebServer.Checked = _configuration.GetValue<bool>("CallManager:AutoStartWebServer", true);
            chkEnableAiRecordingUpload.Checked =
                CallManagerUserStore.GetEnableAiRecordingUpload(_configuration);
        }

        /// <summary>COM/Auto/AI 업로드는 EXE appsettings가 아니라 AppData user-settings.json에만 저장.</summary>
        private void BtnSave_Click(object? sender, EventArgs e)
        {
            try
            {
                var document = CallManagerUserStore.Load();
                document.Signature ??= new SignatureUserSettings();
                document.CallManager ??= new CallManagerUiSettings();

                int baudRate = _configuration.GetValue("Signature:BaudRate", CallManagerUserStore.DefaultBaudRate);
                document.Signature.ComPort = (int)numComPort.Value;
                document.Signature.BaudRate = baudRate;
                document.CallManager.AutoLogin = chkAutoLogin.Checked;
                document.CallManager.AutoStartWebServer = chkAutoStartWebServer.Checked;
                document.CallManager.EnableAiRecordingUpload = chkEnableAiRecordingUpload.Checked;

                CallManagerUserStore.Save(document);

                string resultMessage = $"설정이 저장되었습니다.\n({CallManagerUserStore.UserSettingsPath})";
                if (_signaturePadBridge != null)
                {
                    try
                    {
                        bool reinitResult = _signaturePadBridge.Reinitialize();
                        resultMessage += reinitResult
                            ? "\n서명패드 설정이 즉시 적용되었습니다."
                            : "\n서명패드 재초기화 실패 - 다시 시작하세요.";
                    }
                    catch (Exception ex)
                    {
                        resultMessage += $"\n서명패드 재초기화 중 오류: {ex.Message}";
                    }
                }

                MessageBox.Show(resultMessage, "설정 저장",
                              MessageBoxButtons.OK, MessageBoxIcon.Information);

                this.DialogResult = DialogResult.OK;
                this.Close();
            }
            catch (Exception ex)
            {
                MessageBox.Show($"설정 저장 중 오류가 발생했습니다:\n{ex.Message}", "오류",
                              MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }
    }
}
