using callManager.WebServer.Models;
using callManager.WebServer.Services;

namespace callManager.WebServer.Services.Interfaces;

/// <summary>
/// KT COM 브리지 인터페이스
/// </summary>
public interface IKTComBridge
{
    /// <summary>
    /// 통화 이벤트 수신 이벤트
    /// </summary>
    event EventHandler<CallEvent>? CallEventReceived;
    
    /// <summary>
    /// 로그인 상태 변경 이벤트
    /// </summary>
    event EventHandler<LoginStatusChangedEventArgs>? LoginStatusChanged;
    
    /// <summary>
    /// 초기화
    /// </summary>
    Task<bool> InitializeAsync();
    
    /// <summary>
    /// 로그인
    /// </summary>
    /// <param name="authKey">인증키</param>
    /// <param name="userId">사용자 ID</param>
    /// <param name="password">비밀번호</param>
    Task<bool> LoginAsync(string authKey, string userId, string password);
    
    /// <summary>
    /// 로그인 (저장된 자격증명 사용)
    /// </summary>
    Task<bool> LoginAsync();
    
    /// <summary>
    /// 중복 로그인 해제
    /// </summary>
    /// <param name="parentCorrelationId">부모 상관관계 ID (선택사항)</param>
    Task<bool> LoginKickOutAsync(string? parentCorrelationId = null);
    
    /// <summary>
    /// 로그아웃
    /// </summary>
    Task<bool> LogoutAsync();
    
    /// <summary>
    /// 연결 상태 확인
    /// </summary>
    
    /// <summary>
    /// 도움말 표시
    /// </summary>
    /// <param name="serverType">서버 타입 (0: 개발서버, 1: 상용서버)</param>
    Task ShowHelpAsync(int? serverType = null);
    
    /// <summary>
    /// 환경설정 표시
    /// </summary>
    /// <param name="mode">설정 모드 (0x9010: 내정보, 0x9021: 통화상태설정 등)</param>
    /// <param name="style">스타일 (미사용)</param>
    /// <returns>변경된 설정의 비트 플래그</returns>
    Task<long> ShowConfigAsync(int mode = 0x9021, int style = 0);

    
    /// <summary>
    /// 비밀번호 찾기 창 표시
    /// </summary>
    Task FindPasswdExAsync();

    /// <summary>
    /// 디버그용 레코딩 메타 원본 조회 (KT GetRecord)
    /// </summary>
    /// <param name="dbid">통화 DBID</param>
    Task<object?> GetRecordRawAsync(string dbid);

    /// <summary>
    /// 디버그/재처리용 dbid로 mp3(audio) + txt(transcript)를 수집해 하나히어링 백엔드로 업로드한다.
    /// </summary>
    /// <param name="dbid">통화 DBID</param>
    Task UploadRecordingBundleByDbidAsync(string dbid);

    /// <summary>
    /// 디버그: 실제 EventCallTerminate와 동일하게 HandleCallRecordingUploadAsync 경로(재시도·매니페스트·단계 로그)를 탄다.
    /// </summary>
    Task SimulateTerminatedRecordingUploadAsync(string dbid, int durationSeconds = 0, int terminateMode = 0);

    /// <summary>
    /// 디버그: 동일 DBID CID 팬아웃 legs를 OnEventV2CID와 같은 Remember 경로로 주입한다.
    /// </summary>
    void RememberCidLegsForDebug(string dbid, IReadOnlyList<CidDebugLeg> legs);

    /// <summary>
    /// 디버그: sticky CID 상태 조회.
    /// </summary>
    bool TryGetCidAnswerStateForDebug(string dbid, out CidAnswerSnapshot snapshot);

    /// <summary>
    /// 디버그: 최근 N일 후보에 대해 로컬 mp3 없으면 COM 다운로드·업로드를 수행한다 (UI 블로킹 관찰용).
    /// </summary>
    Task<RecordingBackfillResult> BackfillRecordingsForDebugAsync(int days);

    bool IsConnected { get; }
    
    /// <summary>
    /// 리소스 해제
    /// </summary>
    void Dispose();
}
