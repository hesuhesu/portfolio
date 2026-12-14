using System;
using System.Collections.Concurrent;
using System.Diagnostics;
using System.Drawing;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using AxKTPCBizLib;
using callManager.WebServer.Utilities;
using Microsoft.Extensions.Logging;

namespace callManager.WebServer.Services;

/// <summary>
/// KTComBridge 스레딩 — COM 전용 STA 메시지 펌프 및 Invoke 게이트.
/// </summary>
public partial class KTComBridge
{
    // STA 스레드 관련 필드
    private Thread? _staThread;
    private readonly BlockingCollection<Action> _actionQueue = new();
    private TaskCompletionSource<bool>? _initializationTcs;
    private Control? _messageLoopControl;

    /// <summary>
    /// COM 전용 STA: 비가시 Form에 AxHost + Application.Run (UI 스레드와 분리, 흰 창/포커스 방지).
    /// </summary>
    private void STAThreadProc(string correlationId)
    {
        var sw = Stopwatch.StartNew();

        try
        {
            _logger.LogInformation("STA 스레드 프로시저 시작 - ThreadId: {ThreadId}, CorrelationId: {CorrelationId}",
                Thread.CurrentThread.ManagedThreadId, correlationId);

            // 화면·작업표시줄에 안 보이는 호스트 (고아 Control + 기본 가시 AxHost → 흰 창 방지)
            var hostForm = new Form
            {
                Text = "KTComBridge COM Host",
                ShowInTaskbar = false,
                ShowIcon = false,
                FormBorderStyle = FormBorderStyle.FixedToolWindow,
                StartPosition = FormStartPosition.Manual,
                Location = new Point(-32000, -32000),
                Size = new Size(1, 1),
                Opacity = 0,
                ControlBox = false,
                MaximizeBox = false,
                MinimizeBox = false
            };
            _messageLoopControl = hostForm;

            _ktApi = new AxKTPCBizX();
            ((System.ComponentModel.ISupportInitialize)_ktApi).BeginInit();
            hostForm.Controls.Add(_ktApi);
            ((System.ComponentModel.ISupportInitialize)_ktApi).EndInit();
            _ktApi.Visible = false;
            _ktApi.Size = new Size(1, 1);
            _ktApi.Location = new Point(0, 0);
            _logger.LogDebug("AxKTPCBizX BeginInit/Add/EndInit 완료(비가시 호스트) - CorrelationId: {CorrelationId}", correlationId);

            _logger.LogInformation("🔧 SetApiMode 호출 시작 (STA Thread) - CorrelationId: {CorrelationId}", correlationId);
            try
            {
                _ktApi.SetApiMode(ApiModeAllFlags, 1);
                _logger.LogInformation("✅ SetApiMode(0x{ApiMode:X}, 1) 활성화 완료 - 전체 확장 모드 사용 가능, CorrelationId: {CorrelationId}",
                    ApiModeAllFlags, correlationId);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "❌ SetApiMode 실패 (ApiMode: 0x{ApiMode:X}) - CorrelationId: {CorrelationId}",
                    ApiModeAllFlags, correlationId);
            }

            // 이벤트 핸들러 등록 (COM 소유 STA에서만)
            RegisterEventHandlers(correlationId);

            sw.Stop();
            _logger.LogInformation("✅ STA 스레드 COM 초기화 완료 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
            _initializationTcs?.SetResult(true);

            var timer = new System.Windows.Forms.Timer();
            timer.Interval = 10;
            timer.Tick += (s, e) => ProcessActionQueue();
            timer.Start();

            _logger.LogInformation("STA 스레드 메시지 루프 시작 - CorrelationId: {CorrelationId}", correlationId);
            // Opacity=0·화면 밖 Form — Run이 Show 해도 사용자에게 보이지 않음
            Application.Run(hostForm);
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ STA 스레드 프로시저 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
            _initializationTcs?.SetResult(false);
        }
        finally
        {
            _logger.LogInformation("STA 스레드 프로시저 종료 - CorrelationId: {CorrelationId}", correlationId);
        }
    }

    /// <summary>
    /// 액션 큐 처리
    /// </summary>
    private void ProcessActionQueue()
    {
        var processedCount = 0;
        var errorCount = 0;

        while (_actionQueue.TryTake(out var action, TimeSpan.Zero))
        {
            try
            {
                action.Invoke();
                processedCount++;
            }
            catch (Exception ex)
            {
                errorCount++;
                LogErrorWithThrottling("action_queue_processing", "STA 스레드 액션 처리 중 오류", ex, TimeSpan.FromSeconds(30));
            }
        }

        if (processedCount > 0)
        {
            _logger.LogTrace("액션 큐 처리 완료 - 처리: {ProcessedCount}개, 오류: {ErrorCount}개", processedCount, errorCount);
        }
    }

    /// <summary>
    /// COM 소유 STA에서만 실행. UI STA 인라인 금지 — 항상 전용 스레드(또는 그 큐)로 마샬링.
    /// </summary>
    private Task<T> InvokeOnSTAThread<T>(Func<T> func)
    {
        var correlationId = CorrelationIdGenerator.Generate("sta");

        if (_staThread == null || !_staThread.IsAlive)
        {
            return Task.FromException<T>(new InvalidOperationException(
                "KT COM STA 스레드가 초기화되지 않았거나 종료되었습니다."));
        }

        // COM을 만든 스레드에서만 인라인 (ApartmentState.STA 여부로 UI에 붙지 않음)
        if (Thread.CurrentThread.ManagedThreadId == _staThread.ManagedThreadId)
        {
            try
            {
                _logger.LogTrace("STA 직접 실행(COM 소유 스레드) - Thread: {ThreadId}, CorrelationId: {CorrelationId}",
                    Thread.CurrentThread.ManagedThreadId, correlationId);
                return Task.FromResult(func());
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "STA 직접 실행 중 오류 - CorrelationId: {CorrelationId}", correlationId);
                return Task.FromException<T>(ex);
            }
        }

        var tcs = new TaskCompletionSource<T>(TaskCreationOptions.RunContinuationsAsynchronously);

        try
        {
            _actionQueue.Add(() =>
            {
                var sw = Stopwatch.StartNew();
                try
                {
                    _logger.LogTrace("STA 스레드 액션 실행 시작 - ThreadId: {ThreadId}, CorrelationId: {CorrelationId}",
                        Thread.CurrentThread.ManagedThreadId, correlationId);

                    var result = func();
                    sw.Stop();

                    _logger.LogTrace("✅ STA 스레드 액션 실행 완료 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                        sw.ElapsedMilliseconds, correlationId);

                    tcs.SetResult(result);
                }
                catch (Exception ex)
                {
                    sw.Stop();
                    _logger.LogError(ex, "❌ STA 스레드 액션 실행 중 오류 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                        sw.ElapsedMilliseconds, correlationId);
                    tcs.SetException(ex);
                }
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "STA 스레드 액션 큐 추가 실패 - CorrelationId: {CorrelationId}", correlationId);
            tcs.SetException(ex);
        }

        return tcs.Task;
    }
}
