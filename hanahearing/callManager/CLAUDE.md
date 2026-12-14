# callManager 개발 가이드

WinForms + ASP.NET Core 하이브리드 애플리케이션 개발 지침입니다.

## 기술 스택

| 항목             | 버전                             | 비고                       |
| ---------------- | -------------------------------- | -------------------------- |
| **Framework**    | .NET 6.0 (`net6.0-windows`)      | WinForms 지원              |
| **UI Framework** | Windows Forms (WinForms)         | 데스크톱 UI                |
| **Web Server**   | ASP.NET Core                     | SignalR 기반 웹 API        |
| **Database**     | NoDB                             | in-memory 상태 관리        |
| **Real-time**    | SignalR                          | WebSocket 기반 실시간 통신 |
| **COM Interop**  | KT PCBiz Lib, NICEPOS ICV105.dll | 전화 API, 서명패드         |

### 주요 NuGet Packages

```xml
<PackageReference Include="Swashbuckle.AspNetCore" Version="6.5.0" />
<PackageReference Include="Microsoft.Extensions.Hosting.WindowsServices" Version="6.0.1" />
<PackageReference Include="System.Text.Encoding.CodePages" Version="6.0.0" />
```

## 빌드 및 실행

```bash
cd callManager

# 솔루션 빌드 (Windows에서 PATH에 `dotnet`이 없으면 `"C:\Program Files\dotnet\dotnet.exe"` 사용)
dotnet build callManager.sln

# 실행 (프로젝트 기준)
dotnet run --project callManager/callManager.csproj
```

## 프로젝트 구조

```
callManager/
├── callManager.sln           # 솔루션 파일
└── callManager/
    ├── callManager.csproj    # 프로젝트 파일
    ├── Program.cs            # 앱 진입점, WinForms + ASP.NET Core 호스팅
    ├── LoginForm.cs          # 로그인 UI (tray 아이콘, 상태 관리)
    ├── LoginFormServices.cs  # 공유 서비스 인스턴스 관리
    ├── SettingsForm.cs       # 설정 창 (COM/Auto → AppData만 저장)
    ├── CallManagerUserStore.cs # %AppData%\CallManager\user-settings.json
    └── WebServer/
        ├── Controllers/
        │   ├── CallsController.cs    # 통화 상태 API
        │   └── SignatureController.cs # 서명패드 API
        ├── Hubs/
        │   └── CallEventHub.cs       # SignalR Hub (실시간 이벤트 브로드캐스트)
        ├── Services/
        │   ├── KTComBridge.cs        # KT COM API 브리지 (STA 스레드 관리)
        │   ├── EventManager.cs       # 이벤트 큐 및 상태 관리
        │   └── SignaturePadBridge.cs # 서명패드 DLL 브리지
        └── BackgroundServices/
            └── StateCleanupService.cs # 메모리 정리 백그라운드 작업
```

## ASP.NET Core + COM 아키텍처

### 핵심 특징

1. **WinForms + ASP.NET Core 하이브리드 구조**
   - WinForms 메인 윈도우는 트레이 아이콘으로 최소화된 백그라운드 실행
   - ASP.NET Core 웹서버는 `LoginForm` 내에서 백그라운드로 자동 시작 (포트 25000)
   - 두 계층은 `LoginFormServices` 를 통해 공유 인스턴스 사용

2. **COM 브리지 패턴**

   ```csharp
   // KTComBridge: KT 통신사 전화 API 브리지 (STA 스레드 필수)
   public class KTComBridge : IKTComBridge, IDisposable
   {
       private AxKTPCBizX? _ktApi;

       Task<bool> InitializeAsync();      // COM 초기화
       Task<bool> LoginAsync(...);        // 로그인
       Task LogoutAsync();                // 로그아웃
       event EventHandler<CallEvent> CallEventReceived; // 통화 이벤트
   }

   // SignaturePadBridge: NICEPOS 서명패드 DLL 브리지 (P/Invoke)
   public class SignaturePadBridge : ISignaturePadBridge
   {
       [DllImport("NICEPOSICV105.dll")]
       private static extern int OpenPort(int port, int baud);

       Task<SignatureResult> CollectSignatureAsync(string message);
   }
   ```

3. **STA 스레드 필수 처리**
   - KT COM API 는 단일 스레드 아파트먼트(STA) 에서만 실행 가능
   - `KTComBridge.InitializeAsync()` 가 자동 감지하여 STA 스레드 생성 또는 기존 STA 재사용

4. **SignalR 실시간 브로드캐스트**

   ```csharp
   // CallEventHub: 클라이언트에 실시간 이벤트 브로드캐스트
   public class CallEventHub : Hub
   {
       Task Subscribe(string eventType);
       Task Unsubscribe(string eventType);
   }

   // 클라이언트 구독 예시 (TypeScript)
   const connection = new signalR.HubConnectionBuilder()
       .withUrl("/hubs/callEvents")
       .build();

   connection.on("CallEventReceived", (data) => {
       // 실시간 이벤트 처리
   });
   ```

5. **이벤트 큐 시스템**
   - KT API 통화를 이벤트로 큐잉
   - 클라이언트가 폴링 시 `lastEventId` 로 새 이벤트만 반환
   - 세션별로 확인된 이벤트 추적 (duplicate notification 방지)

## appsettings.json 설정

배포용 `appsettings*.json`(EXE 옆)은 덮어쓰기 가능. **사용자 오버라이드**는 `%AppData%\CallManager\user-settings.json` (`CallManagerUserStore`) — `Signature:ComPort`/`BaudRate`, `CallManager:AutoLogin`/`AutoStartWebServer`, `RecordingCatchUp` 커서. Configuration 병합: EXE appsettings → env → **user-settings(마지막)**. 자격증명은 같은 폴더 `credentials.dat`(DPAPI)만 — 평문 JSON에 비밀번호 금지. `SettingsForm`은 EXE appsettings를 수정하지 않는다.

`KTApi` 인증값·서명 저장 경로 등은 **기기/환경마다 다르다.** 아래는 구조 예시이며, 실제 비밀값은 로컬 `appsettings.Development.json` 또는 AppData로 관리한다.

```json
{
  "CallManager": {
    "Port": 25000,
    "AllowedOrigins": ["http://localhost:3000"],
    "EventHistoryLimit": 100,
    "StateCleanupInterval": "00:05:00",
    "CacheExpirationSeconds": 1,
    "EnableCors": true,
    "AutoStartWebServer": true,
    "AutoLogin": true
  },
  "KTApi": {
    "ServerType": 1, // 0: 개발서버, 1: 상용서버
    "AuthKey": "",
    "UserId": "",
    "Password": ""
  },
  "Signature": {
    "ComPort": 11,
    "BaudRate": 115200,
    "SaveDirectory": "C:\\NICEVCAT\\Signatures",
    "ImageFormats": {
      "EnablePng": true,
      "EnableSvg": true
    }
  }
}
```

## 주요 API 엔드포인트

| Method    | Endpoint                         | 설명                                                                                                                                                                                                                                                             |
| --------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET       | `/api/calls/status`              | 현재 통화 상태 조회 (lastEventId 기반 폴링)                                                                                                                                                                                                                      |
| GET       | `/api/calls/debug/record/{dbid}` | KT `GetRecord` 미리보기. `uploadToBackend=true`: 직접 수집 업로드. `simulateEventCallTerminate=true`: 실제 `EventCallTerminate`와 동일 `HandleCallRecordingUploadAsync` 경로(재시도·매니페스트·단계 로그). 선택 쿼리 `terminateDurationSeconds`, `terminateMode` |
| POST      | `/api/calls/debug/backfill-recordings?days=5` | 최근 N일 매니페스트·CallUploads 후보 중 로컬 mp3 없으면 COM 다운로드·업로드. UI 블로킹(연결 대기) 관찰용 |
| GET       | `/api/calls/health`              | 헬스체크                                                                                                                                                                                                                                                         |
| POST      | `/api/signature`                 | 서명패드 서명 수집                                                                                                                                                                                                                                               |
| WebSocket | `/hubs/callEvents`               | SignalR 실시간 이벤트 브로드캐스트                                                                                                                                                                                                                               |
| GET       | `/swagger`                       | Swagger UI (개발 환경)                                                                                                                                                                                                                                           |

## Swagger 접속 방법

- **URL**: `http://localhost:25000/swagger`
- 프로파일: 개발 환경에서만 활성화

## KT COM (AxKTPCBizX)

- 메서드·이벤트 사용처와 매뉴얼 대조 상태는 [docs/kt-com-api-matrix.md](docs/kt-com-api-matrix.md)를 정본으로 둔다. (참조 매뉴얼 버전: **통화매니저 API 매뉴얼 v1.33-20250616** — PDF는 팀 배포본과 동기화.)
- 착신 CID는 **`SetApiMode(0x000001000, 1)` + `EventV2CID`** 만 사용한다. v1 `EventCID` 핸들러는 두지 않는다.
- **AI 녹음 업로드 트리거:** `EventCallTerminate` / **`EventV2Record`·`EventRecord`(종료 `nResult==200`)** → 기존 디스패치(`_recordingUploadInFlight` + `_recordingComGate`). **`EventSyncRecord`(Mode `0x01`)** → **직렬 캐치업 큐** (`EnqueueRecordingCatchUp`): `lastSuccessAtUtc` 이후만 처리, 건별 Success/Failed/SkippedLocal/SkippedOld를 AppData `RecordingCatchUp`에 저장. 로그인 직후 SyncRecord 폭주에 `Task.Run` 병렬 COM 금지. `GetRecord` 메타 폴링 상한·간격은 **`KTComBridge` 고정 상수**.

## 개발 규칙

상세 규칙은 다음 문서를 참조하세요:

- `.cursor/rules/callmanager/callmanager.mdc` — 구조 및 금지 사항
- `.cursor/rules/callmanager/ktcombridge.mdc` — COM 게이트·허용 이벤트
- `callManager/README.md` - 프로젝트 개요
