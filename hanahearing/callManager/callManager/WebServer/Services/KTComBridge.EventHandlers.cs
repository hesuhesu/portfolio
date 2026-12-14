using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using AxKTPCBizLib;
using callManager.WebServer.Models;
using callManager.WebServer.Utilities;
using Microsoft.Extensions.Logging;

namespace callManager.WebServer.Services;

/// <summary>
/// KT COM API 이벤트 핸들러 구현 - 모든 COM 이벤트 처리
/// </summary>
public partial class KTComBridge
{
    #region Event Handler Registration

    /// <summary>
    /// 이벤트 핸들러 등록
    /// </summary>
    private void RegisterEventHandlers(string correlationId)
    {
        var sw = Stopwatch.StartNew();
        
        try
        {
            if (_ktApi == null)
            {
                _logger.LogError("이벤트 핸들러 등록 실패 - KT API가 null - CorrelationId: {CorrelationId}", correlationId);
                return;
            }
            
            _logger.LogDebug("이벤트 핸들러 등록 시작 - CorrelationId: {CorrelationId}", correlationId);
            
            // 핵심 이벤트 등록
            var handlerCount = 0;
            
            _ktApi.EventConnect += OnEventConnect;
            handlerCount++;
            _logger.LogTrace("EventConnect 핸들러 등록 완료 - CorrelationId: {CorrelationId}", correlationId);
            
            _ktApi.EventLogin += OnEventLogin;
            handlerCount++;
            _logger.LogTrace("EventLogin 핸들러 등록 완료 - CorrelationId: {CorrelationId}", correlationId);

            // v1 EventCID 미사용 — SetApiMode + EventV2CID만 등록 (매뉴얼·kt-com-api-matrix.md 참고)
            _ktApi.EventV2CID += OnEventV2CID;
            handlerCount++;
            _logger.LogInformation("✅ EventV2CID 핸들러 등록 완료 (v2 활성화) - CorrelationId: {CorrelationId}", correlationId);
            
            _ktApi.EventCTC += OnEventCTC;
            handlerCount++;
            _logger.LogTrace("EventCTC 핸들러 등록 완료 - CorrelationId: {CorrelationId}", correlationId);
            
            _ktApi.EventCallTerminate += OnEventCallTerminate;
            handlerCount++;
            _logger.LogTrace("EventCallTerminate 핸들러 등록 완료 - CorrelationId: {CorrelationId}", correlationId);

            // 레코딩 메타 반영 시점(매뉴얼 EventSyncRecord / EventV2Record·EventRecord) — GetRecord 단발 실패 보완
            _ktApi.EventSyncRecord += OnEventSyncRecord;
            handlerCount++;
            _logger.LogTrace("EventSyncRecord 핸들러 등록 완료 - CorrelationId: {CorrelationId}", correlationId);

            _ktApi.EventV2Record += OnEventV2Record;
            handlerCount++;
            _logger.LogTrace("EventV2Record 핸들러 등록 완료 - CorrelationId: {CorrelationId}", correlationId);

            _ktApi.EventRecord += OnEventRecord;
            handlerCount++;
            _logger.LogTrace("EventRecord 핸들러 등록 완료 - CorrelationId: {CorrelationId}", correlationId);
            
            // 선택적 이벤트 등록 (실패해도 치명적이지 않음)
            try
            {
                _ktApi.EventDTC += OnEventDTC;
                handlerCount++;
                _logger.LogTrace("EventDTC 핸들러 등록 완료 - CorrelationId: {CorrelationId}", correlationId);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "EventDTC 핸들러 등록 실패 (선택적 이벤트) - CorrelationId: {CorrelationId}", correlationId);
            }
            
            // SMS 이벤트
            try
            {
                _ktApi.EventSMS += OnEventSMS;
                handlerCount++;
                _logger.LogTrace("EventSMS 핸들러 등록 완료 - CorrelationId: {CorrelationId}", correlationId);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "EventSMS 핸들러 등록 실패 (선택적 이벤트) - CorrelationId: {CorrelationId}", correlationId);
            }
            
            sw.Stop();
            _logger.LogInformation("✅ 이벤트 핸들러 등록 완료 - 등록된 핸들러: {HandlerCount}개, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                handlerCount, sw.ElapsedMilliseconds, correlationId);
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(ex, "❌ 이벤트 핸들러 등록 중 치명적 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
            throw; // 이벤트 핸들러 등록 실패는 치명적
        }
    }

    #endregion

    #region Event Handlers

    /// <summary>
    /// 네트워크 서버 연결 상태 이벤트 (중요!)
    /// </summary>
    private void OnEventConnect(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventConnectEvent e)
    {
        var correlationId = CorrelationIdGenerator.Generate("conn");
        var sw = Stopwatch.StartNew();
        
        try
        {
            UpdatePerformanceCounter("events_received_total");
            _logger.LogInformation("🔌 EventConnect 수신 - Result: {Result}, Thread: {ThreadId}, CorrelationId: {CorrelationId}",
                e.nResult, Thread.CurrentThread.ManagedThreadId, correlationId);
            
            if (e.nResult == 1)
            {
                _logger.LogInformation("✅ 네트워크 서버 연결 성공 - CID, SMS 서비스 활성화됨, CorrelationId: {CorrelationId}", correlationId);
                
                // 네트워크 연결 성공 시 전화번호 서비스 초기화
                Task.Run(async () =>
                {
                    try
                    {
                        await InitializePhoneServices(correlationId);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogError(ex, "네트워크 연결 후 전화번호 서비스 초기화 실패 - CorrelationId: {CorrelationId}", correlationId);
                    }
                });
            }
            else
            {
                _logger.LogWarning("⚠️ 네트워크 서버 연결 실패 - Result: {Result}, CID/SMS 서비스 불가능, CorrelationId: {CorrelationId}",
                    e.nResult, correlationId);
                _logger.LogWarning("서버 재접속이 자동으로 시도될 예정 - CorrelationId: {CorrelationId}", correlationId);
            }

            UpdatePerformanceCounter("events_processed_success");
            sw.Stop();
            _logger.LogDebug("EventConnect 처리 완료 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("events_processed_failed");
            sw.Stop();
            _logger.LogError(ex, "❌ EventConnect 처리 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
    }

    /// <summary>
    /// 로그인 이벤트
    /// </summary>
    private void OnEventLogin(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventLoginEvent e)
    {
        var correlationId = CorrelationIdGenerator.Generate("login_event");
        var sw = Stopwatch.StartNew();
        
        try
        {
            UpdatePerformanceCounter("events_received_total");
            bool wasConnected = _isConnected;
            string message = "";
            
            _logger.LogInformation("🔐 EventLogin 수신 - Result: {Result}, Thread: {ThreadId}, CorrelationId: {CorrelationId}",
                e.nResult, Thread.CurrentThread.ManagedThreadId, correlationId);
            
            switch (e.nResult)
            {
                case 200:
                    _isConnected = true;
                    message = "로그인 성공";
                    _logger.LogInformation("✅ 로그인 최종 확인 - KT API 연결 설정됨, UserId: {UserId}, CorrelationId: {CorrelationId}",
                        _currentUserId, correlationId);

                    // ⚠️ 전화번호 등록은 EventConnect (nResult=1)에서만 수행
                    // KT API 매뉴얼: "EventConnect nResult=1일 때만 CID, SMS 수신 가능"
                    // EventLogin과 EventConnect 모두에서 호출하면 중복 등록 오류 발생
                    break;
                    
                case 300:
                    _isConnected = false;
                    message = "로그아웃";
                    var oldUserId = _currentUserId;
                    _currentUserId = string.Empty;
                    _logger.LogInformation("로그아웃 최종 확인 - OldUserId: {OldUserId}, CorrelationId: {CorrelationId}",
                        oldUserId, correlationId);
                    break;
                    
                case 400:
                    _isConnected = false;
                    message = "다른곳에서 로그인함";
                    var duplicateUserId = _currentUserId;
                    _currentUserId = string.Empty;
                    _logger.LogWarning("⚠️ 중복 로그인으로 연결 해제 - UserId: {UserId}, CorrelationId: {CorrelationId}",
                        duplicateUserId, correlationId);
                    break;
                    
                default:
                    _isConnected = false;
                    message = $"알 수 없는 상태: {e.nResult}";
                    _logger.LogWarning("❓ 알 수 없는 로그인 상태 - Result: {Result}, CorrelationId: {CorrelationId}",
                        e.nResult, correlationId);
                    break;
            }
            
            // 로그인 상태 변경 이벤트 발생
            // COM STA에서 UI.Invoke 동기 대기하지 않도록 ThreadPool로 발행 (Login() await ↔ Invoke 교착 방지)
            if (wasConnected != _isConnected)
            {
                _logger.LogInformation("로그인 상태 변경 - Was: {WasConnected}, Now: {IsConnected}, Message: {Message}, CorrelationId: {CorrelationId}",
                    wasConnected, _isConnected, message, correlationId);

                var statusArgs = new LoginStatusChangedEventArgs(_isConnected, message, _currentUserId);
                var handlers = LoginStatusChanged;
                if (handlers != null)
                {
                    ThreadPool.QueueUserWorkItem(_ =>
                    {
                        try
                        {
                            handlers(this, statusArgs);
                            _logger.LogDebug("LoginStatusChanged 이벤트 발생 완료 - CorrelationId: {CorrelationId}", correlationId);
                        }
                        catch (Exception ex)
                        {
                            _logger.LogError(ex, "LoginStatusChanged 이벤트 발생 중 오류 - CorrelationId: {CorrelationId}", correlationId);
                        }
                    });
                }
            }

            UpdatePerformanceCounter("events_processed_success");
            sw.Stop();
            _logger.LogDebug("EventLogin 처리 완료 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("events_processed_failed");
            sw.Stop();
            _logger.LogError(ex, "❌ EventLogin 처리 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
    }

    /// <summary>
    /// V2 수신 이벤트 처리 (EventV2CID)
    /// </summary>
    private void OnEventV2CID(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventV2CIDEvent e)
    {
        var correlationId = CorrelationIdGenerator.Generate("v2cid");
        var sw = Stopwatch.StartNew();

        try
        {
            UpdatePerformanceCounter("events_received_total");
            _logger.LogInformation("📞 EventV2CID 수신 - Caller: {Caller}, Callee: {Callee}, Status: {Status}, DBID: {DBID}, Thread: {ThreadId}, CorrelationId: {CorrelationId}",
                e.sCaller ?? "null", e.sCallee ?? "null", e.sResult ?? "null", e.sClSeqno ?? "null",
                Thread.CurrentThread.ManagedThreadId, correlationId);

            if (e.sResult == "404")
            {
                _logger.LogWarning(
                    "EventV2CID sResult=404(busy) — 동일 DBID에 101(ringing) 선행 여부는 EventManager activeCalls·recentEvents 순서로 확인. DBID: {DBID}, Caller: {Caller}, CorrelationId: {CorrelationId}",
                    e.sClSeqno, e.sCaller, correlationId);
            }

            if (string.IsNullOrEmpty(e.sClSeqno))
            {
                _logger.LogWarning("⚠️ EventV2CID DBID가 비어있음 - 이벤트 처리 건너뜀, CorrelationId: {CorrelationId}", correlationId);
                return;
            }

            // AI 업로드 가드용: 동일 DBID sticky-200 (응답 callee 보존) — 전 회선 Remember
            RememberCidResult(e.sClSeqno, e.sResult, e.sCallee);

            // 다회선 팬아웃: 메인 외부번호(non-070 TelnumPrt)만 UI/이벤트로 전달
            if (!IsMainExternalFocusCallee(e.sCallee))
            {
                _logger.LogInformation(
                    "EventV2CID 스킵(메인 외부번호 외 회선) — Callee: {Callee}, MainFocus: {MainFocus}, Status: {Status}, DBID: {DBID}, CorrelationId: {CorrelationId}",
                    e.sCallee,
                    _mainExternalPhoneDisplay ?? "(미선정)",
                    e.sResult,
                    e.sClSeqno,
                    correlationId);
                UpdatePerformanceCounter("events_processed_success");
                return;
            }

            var eventId = _eventManager.GenerateNextEventId();
            var callEvent = KTCallEventFactory.CreateIncomingEvent(
                eventId,
                e.sClSeqno,
                e.sCaller ?? string.Empty,
                e.sCallee ?? string.Empty,
                e.sResult ?? string.Empty,
                "EventV2CID",
                correlationId,
                Thread.CurrentThread.ManagedThreadId);

            _logger.LogDebug("이벤트 생성 - EventId: {EventId}, Type: {EventType}, CorrelationId: {CorrelationId}",
                eventId, callEvent.EventType, correlationId);

            _eventManager.AddEvent(callEvent);
            PublishCallEventAsync(callEvent, correlationId, "기본");

            UpdatePerformanceCounter("events_processed_success");
            sw.Stop();
            _logger.LogInformation("✅ EventV2CID 처리 완료 - EventId: {EventId}, Type: {EventType}, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                eventId, callEvent.EventType, sw.ElapsedMilliseconds, correlationId);
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("events_processed_failed");
            sw.Stop();
            _logger.LogError(ex, "❌ EventV2CID 처리 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
    }

    /// <summary>
    /// 발신 이벤트 처리 (CTC - Click To Call)
    /// </summary>
    private void OnEventCTC(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventCTCEvent e)
    {
        var correlationId = CorrelationIdGenerator.Generate("ctc");
        var sw = Stopwatch.StartNew();
        
        try
        {
            UpdatePerformanceCounter("events_received_total");
            _logger.LogInformation("☎️ EventCTC 수신 - Caller: {Caller}, Callee: {Callee}, Result: {Result}, MiSeqno: {MiSeqno}, Thread: {ThreadId}, CorrelationId: {CorrelationId}",
                e.sCaller ?? "null", e.sCallee ?? "null", e.sResult ?? "null", e.sMiSeqno ?? "null",
                Thread.CurrentThread.ManagedThreadId, correlationId);
            
            if (string.IsNullOrEmpty(e.sMiSeqno))
            {
                _logger.LogWarning("⚠️ EventCTC MiSeqno가 비어있음 - 이벤트 처리 건너뜀, CorrelationId: {CorrelationId}", correlationId);
                return;
            }
            
            var eventId = _eventManager.GenerateNextEventId();
            var callEvent = KTCallEventFactory.CreateCtcEvent(
                eventId,
                e.sMiSeqno,
                e.sCaller ?? string.Empty,
                e.sCallee ?? string.Empty,
                e.sResult ?? string.Empty,
                e.sEventData,
                correlationId,
                Thread.CurrentThread.ManagedThreadId);

            _logger.LogDebug("발신 이벤트 생성 - EventId: {EventId}, Type: {EventType}, CorrelationId: {CorrelationId}",
                eventId, callEvent.EventType, correlationId);

            _eventManager.AddEvent(callEvent);
            PublishCallEventAsync(callEvent, correlationId, "발신");
            
            UpdatePerformanceCounter("events_processed_success");
            sw.Stop();
            _logger.LogInformation("✅ EventCTC 처리 완료 - EventId: {EventId}, Type: {EventType}, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                eventId, callEvent.EventType, sw.ElapsedMilliseconds, correlationId);
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("events_processed_failed");
            sw.Stop();
            _logger.LogError(ex, "❌ EventCTC 처리 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
    }

    /// <summary>
    /// 통화 종료 이벤트 처리
    /// </summary>
    private void OnEventCallTerminate(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventCallTerminateEvent e)
    {
        var correlationId = CorrelationIdGenerator.Generate("terminate");
        var sw = Stopwatch.StartNew();
        
        try
        {
            UpdatePerformanceCounter("events_received_total");
            _logger.LogInformation("📴 EventCallTerminate 수신 - DBID: {DBID}, Duration: {Duration}초, Mode: {Mode}, Thread: {ThreadId}, CorrelationId: {CorrelationId}",
                e.sDBID ?? "null", e.nTime, e.nMode, Thread.CurrentThread.ManagedThreadId, correlationId);
            
            if (string.IsNullOrEmpty(e.sDBID))
            {
                _logger.LogWarning("⚠️ EventCallTerminate DBID가 비어있음 - 이벤트 처리 건너뜀, CorrelationId: {CorrelationId}", correlationId);
                return;
            }
            
            var eventId = _eventManager.GenerateNextEventId();
            
            var modeDescription = e.nMode switch
            {
                1 => "발신자 종료",
                2 => "수신자 종료", 
                0 => "기타 종료",
                _ => $"알 수 없는 모드({e.nMode})"
            };
            
            _logger.LogDebug("통화 종료 이벤트 생성 - EventId: {EventId}, Mode: {ModeDescription}, CorrelationId: {CorrelationId}",
                eventId, modeDescription, correlationId);
            
            // 종료 이벤트는 이전 이벤트 이력을 바탕으로 발신/수신 번호를 복원한다.
            var callId = $"call_{e.sDBID}";
            var (caller, callee) = _eventManager.GetCallInfoForTermination(e.sDBID);
            
            if (string.IsNullOrEmpty(caller) && string.IsNullOrEmpty(callee))
            {
                _logger.LogWarning(
                    "통화 종료 시 Caller/Callee 정보를 찾을 수 없음 — 녹음 업로드는 파이프라인에서 스킵될 수 있음 - DBID: {DBID}, CallId: {CallId}, CorrelationId: {CorrelationId}",
                    e.sDBID, callId, correlationId);
            }
            else
            {
                _logger.LogDebug("통화 종료 시 통화 정보 조회 성공 - DBID: {DBID}, Caller: {Caller}, Callee: {Callee}, CorrelationId: {CorrelationId}",
                    e.sDBID, caller, callee, correlationId);
            }
            
            var callEvent = KTCallEventFactory.CreateTerminatedEvent(
                eventId,
                e.sDBID,
                caller,
                callee,
                e.nTime,
                e.nMode,
                modeDescription,
                correlationId,
                Thread.CurrentThread.ManagedThreadId);

            // 종료 시에는 기존 callId 규칙과 업로드 계약을 유지해야 한다.
            callEvent.CallId = callId;

            _eventManager.AddEvent(callEvent);
            PublishCallEventAsync(callEvent, correlationId, "종료");

            // UI(SignalR)는 위에서 이미 전파. AI 업로드만 PC/응답 leg 가드.
            if (!IsAiRecordingUploadEnabled())
            {
                _logger.LogInformation(
                    "AI레코딩 업로드 스킵 — DBID: {DBID}, Trigger: EventCallTerminate, Reason: EnableAiRecordingUpload=false, CorrelationId: {CorrelationId}",
                    e.sDBID,
                    correlationId);
            }
            else if (!IsCidAnsweredForUpload(e.sDBID, out string cidSkipReason))
            {
                _logger.LogInformation(
                    "AI레코딩 업로드 스킵 — DBID: {DBID}, Trigger: EventCallTerminate, Reason: {Reason}, CorrelationId: {CorrelationId}",
                    e.sDBID,
                    cidSkipReason,
                    correlationId);
            }
            else
            {
                _logger.LogInformation(
                    "AI레코딩 파이프라인 [01/06] 종료 이벤트에서 업로드 작업 디스패치 - DBID: {DBID}, EventId: {EventId}, CallId: {CallId}, CorrelationId: {CorrelationId}",
                    e.sDBID,
                    eventId,
                    callId,
                    correlationId);
                _ = Task.Run(() => HandleCallRecordingUploadAsync(callEvent));
            }
            
            UpdatePerformanceCounter("events_processed_success");
            sw.Stop();
            _logger.LogInformation("✅ EventCallTerminate 처리 완료 - EventId: {EventId}, Duration: {CallDuration}초, ProcessingTime: {ProcessingTime}ms, CorrelationId: {CorrelationId}",
                eventId, e.nTime, sw.ElapsedMilliseconds, correlationId);
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("events_processed_failed");
            sw.Stop();
            _logger.LogError(ex, "❌ EventCallTerminate 처리 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
    }

    /// <summary>
    /// EventDTC 센트릭스 전화발신 이벤트 처리
    /// </summary>
    private void OnEventDTC(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventDTCEvent e)
    {
        var correlationId = CorrelationIdGenerator.Generate("dtc");
        var sw = Stopwatch.StartNew();
        
        try
        {
            UpdatePerformanceCounter("events_received_total");
            _logger.LogInformation("📡 EventDTC 수신 - Caller: {Caller}, Callee: {Callee}, Result: {Result}, DBID: {DBID}, Thread: {ThreadId}, CorrelationId: {CorrelationId}",
                e.sCaller ?? "null", e.sCallee ?? "null", e.nResult, e.sDBID ?? "null",
                Thread.CurrentThread.ManagedThreadId, correlationId);
            
            if (string.IsNullOrEmpty(e.sDBID))
            {
                _logger.LogWarning("⚠️ EventDTC DBID가 비어있음 - 이벤트 처리 건너뜀, CorrelationId: {CorrelationId}", correlationId);
                return;
            }
            
            var eventId = _eventManager.GenerateNextEventId();
            var callEvent = KTCallEventFactory.CreateDtcEvent(
                eventId,
                e.sDBID,
                e.sCaller ?? string.Empty,
                e.sCallee ?? string.Empty,
                e.nResult,
                ParseEventData(e.sEventData) ?? new Dictionary<string, object>(),
                correlationId,
                Thread.CurrentThread.ManagedThreadId);

            _logger.LogDebug("DTC 이벤트 생성 - EventId: {EventId}, Type: {EventType}, CorrelationId: {CorrelationId}",
                eventId, callEvent.EventType, correlationId);

            _eventManager.AddEvent(callEvent);
            PublishCallEventAsync(callEvent, correlationId, "DTC");
            
            UpdatePerformanceCounter("events_processed_success");
            sw.Stop();
            _logger.LogInformation("✅ EventDTC 처리 완료 - EventId: {EventId}, Type: {EventType}, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                eventId, callEvent.EventType, sw.ElapsedMilliseconds, correlationId);
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("events_processed_failed");
            sw.Stop();
            _logger.LogError(ex, "❌ EventDTC 처리 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
    }

    /// <summary>
    /// SMS 수신 이벤트 처리
    /// </summary>
    private void OnEventSMS(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventSMSEvent e)
    {
        var correlationId = CorrelationIdGenerator.Generate("sms");
        var sw = Stopwatch.StartNew();
        
        try
        {
            UpdatePerformanceCounter("events_received_total");
            var messagePreview = e.sMessage?.Length > 20 ? e.sMessage[..20] + "..." : e.sMessage ?? "";
            _logger.LogInformation("💬 EventSMS 수신 - Caller: {Caller}, Callee: {Callee}, Message: {MessagePreview}, SlSeqno: {SlSeqno}, Thread: {ThreadId}, CorrelationId: {CorrelationId}",
                e.sCaller ?? "null", e.sCallee ?? "null", messagePreview, e.sSlSeqno ?? "null",
                Thread.CurrentThread.ManagedThreadId, correlationId);
            
            if (string.IsNullOrEmpty(e.sSlSeqno))
            {
                _logger.LogWarning("⚠️ EventSMS SlSeqno가 비어있음 - 이벤트 처리 건너뜀, CorrelationId: {CorrelationId}", correlationId);
                return;
            }
            
            var eventId = _eventManager.GenerateNextEventId();
            var smsEvent = KTCallEventFactory.CreateSmsEvent(
                eventId,
                e.sSlSeqno,
                e.sCaller ?? string.Empty,
                e.sCallee ?? string.Empty,
                e.sMessage ?? string.Empty,
                correlationId,
                Thread.CurrentThread.ManagedThreadId);

            _logger.LogDebug("SMS 이벤트 생성 - EventId: {EventId}, MessageLength: {MessageLength}, CorrelationId: {CorrelationId}",
                eventId, e.sMessage?.Length ?? 0, correlationId);

            _eventManager.AddEvent(smsEvent);
            PublishCallEventAsync(smsEvent, correlationId, "SMS");
            
            UpdatePerformanceCounter("events_processed_success");
            sw.Stop();
            _logger.LogInformation("✅ EventSMS 처리 완료 - EventId: {EventId}, MessageLength: {MessageLength}, Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                eventId, e.sMessage?.Length ?? 0, sw.ElapsedMilliseconds, correlationId);
        }
        catch (Exception ex)
        {
            UpdatePerformanceCounter("events_processed_failed");
            sw.Stop();
            _logger.LogError(ex, "❌ EventSMS 처리 중 오류 발생 - Duration: {Duration}ms, CorrelationId: {CorrelationId}",
                sw.ElapsedMilliseconds, correlationId);
        }
    }

    /// <summary>
    /// 레코딩 정보 등록(매뉴얼 Mode 0x01) 시 AI 업로드 파이프라인 디스패치.
    /// </summary>
    private void OnEventSyncRecord(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventSyncRecordEvent e)
    {
        const int modeRegister = 0x01;
        try
        {
            if (e.nMode != modeRegister)
            {
                _logger.LogTrace(
                    "EventSyncRecord 무시 — 등록(0x01) 외 Mode — DBID: {DBID}, Mode: {Mode}",
                    e.sDBID ?? string.Empty,
                    e.nMode);
                return;
            }

            if (string.IsNullOrEmpty(e.sDBID))
            {
                _logger.LogWarning("EventSyncRecord — DBID 비어 있음");
                return;
            }

            _logger.LogInformation(
                "EventSyncRecord 수신 — DBID: {DBID}, Mode: {Mode}, ID: {Id}, Source: {Source}, Thread: {ThreadId}",
                e.sDBID,
                e.nMode,
                e.nID,
                e.nSource,
                Thread.CurrentThread.ManagedThreadId);

            // 직렬 캐치업 큐 — CID 유무와 무관, lastSuccessAtUtc 이후만 워커에서 처리
            EnqueueRecordingCatchUp(e.sDBID);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "EventSyncRecord 처리 오류");
        }
    }

    /// <summary>
    /// V2 레코딩 종료(Result 200) 시 AI 업로드 파이프라인 디스패치.
    /// </summary>
    private void OnEventV2Record(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventV2RecordEvent e)
    {
        const int resultRecordingEnded = 200;
        try
        {
            if (e.nResult != resultRecordingEnded)
            {
                _logger.LogTrace(
                    "EventV2Record 무시 — nResult!=200 — DBID: {DBID}, Result: {Result}",
                    e.sDBID ?? string.Empty,
                    e.nResult);
                return;
            }

            if (string.IsNullOrEmpty(e.sDBID))
            {
                _logger.LogWarning("EventV2Record — DBID 비어 있음");
                return;
            }

            _logger.LogInformation(
                "EventV2Record 수신(레코딩 종료) — DBID: {DBID}, Result: {Result}, Source: {Source}, Thread: {ThreadId}",
                e.sDBID,
                e.nResult,
                e.nSource,
                Thread.CurrentThread.ManagedThreadId);

            Dictionary<string, object> details = new()
            {
                ["v2_record_result"] = e.nResult,
                ["v2_record_source"] = e.nSource
            };

            DispatchRecordingUploadFromKtRecordingEvent(e.sDBID, "EventV2Record", details);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "EventV2Record 처리 오류");
        }
    }

    /// <summary>
    /// 레거시 EventRecord 레코딩 종료(Result 200) 시 AI 업로드 파이프라인 디스패치.
    /// </summary>
    private void OnEventRecord(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventRecordEvent e)
    {
        const int resultRecordingEnded = 200;
        try
        {
            if (e.nResult != resultRecordingEnded)
            {
                _logger.LogTrace(
                    "EventRecord 무시 — nResult!=200 — DBID: {DBID}, Result: {Result}",
                    e.sDBID ?? string.Empty,
                    e.nResult);
                return;
            }

            if (string.IsNullOrEmpty(e.sDBID))
            {
                _logger.LogWarning("EventRecord — DBID 비어 있음");
                return;
            }

            _logger.LogInformation(
                "EventRecord 수신(레코딩 종료) — DBID: {DBID}, Result: {Result}, Source: {Source}, Thread: {ThreadId}",
                e.sDBID,
                e.nResult,
                e.nSource,
                Thread.CurrentThread.ManagedThreadId);

            Dictionary<string, object> details = new()
            {
                ["legacy_record_result"] = e.nResult,
                ["legacy_record_source"] = e.nSource
            };

            DispatchRecordingUploadFromKtRecordingEvent(e.sDBID, "EventRecord", details);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "EventRecord 처리 오류");
        }
    }

    #endregion

    #region Helper Methods


    /// <summary>
    /// JSON 이벤트 데이터 파싱
    /// </summary>
    private Dictionary<string, object>? ParseEventData(string? eventData)
    {
        if (string.IsNullOrEmpty(eventData))
        {
            return null;
        }

        try
        {
            var parsed = JsonSerializer.Deserialize<Dictionary<string, object>>(eventData);
            _logger.LogTrace("이벤트 데이터 파싱 성공 - Keys: {KeyCount}개", parsed?.Count ?? 0);
            return parsed;
        }
        catch (JsonException ex)
        {
            _logger.LogWarning(ex, "이벤트 데이터 JSON 파싱 실패 - Raw: {EventData}", 
                eventData.Length > 100 ? eventData[..100] + "..." : eventData);
            return new Dictionary<string, object> { ["raw"] = eventData, ["parse_error"] = ex.Message };
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "이벤트 데이터 파싱 중 예상치 못한 오류");
            return new Dictionary<string, object> { ["raw"] = eventData, ["error"] = ex.Message };
        }
    }

    /// <summary>
    /// 저장된 이벤트를 상태에 반영한 뒤 외부 구독자에게 비동기로 전파한다.
    /// </summary>
    private void PublishCallEventAsync(CallEvent callEvent, string correlationId, string contextLabel)
    {
        Task.Run(async () =>
        {
            try
            {
                _logger.LogTrace(
                    "콜이벤트 비동기 전파 시작 ({Context}) - EventId: {EventId}, EventType: {EventType}, DBID: {DBID}, CorrelationId: {CorrelationId}",
                    contextLabel,
                    callEvent.EventId,
                    callEvent.EventType,
                    callEvent.AdditionalData != null && callEvent.AdditionalData.TryGetValue("dbid", out object? dbid) ? dbid : "none",
                    correlationId);

                // 활성 통화 상태는 저장 직후 같은 이벤트를 기준으로 갱신한다.
                await _eventManager.ProcessCallEventAsync(callEvent);
                _logger.LogTrace("콜이벤트 상태 반영 완료 ({Context}) - EventId: {EventId}, CorrelationId: {CorrelationId}",
                    contextLabel, callEvent.EventId, correlationId);
                CallEventReceived?.Invoke(this, callEvent);
                _logger.LogTrace("CallEventReceived 이벤트 발생 완료 ({Context}) - EventId: {EventId}, CorrelationId: {CorrelationId}",
                    contextLabel, callEvent.EventId, correlationId);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "CallEventReceived 이벤트 발생 중 오류 ({Context}) - EventId: {EventId}, CorrelationId: {CorrelationId}",
                    contextLabel, callEvent.EventId, correlationId);
            }
        });
    }

    #endregion
}
