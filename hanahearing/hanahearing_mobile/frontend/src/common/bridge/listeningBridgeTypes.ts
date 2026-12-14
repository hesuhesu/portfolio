/** RN↔웹 청취 기록 브릿지 — webview/bridge/listeningBridgeTypes.ts 와 동기화 */

export const BRIDGE_CODE = {
  AUTH_SYNC: 'AUTH_SYNC',
  FCM_SYNC_ACTIVATED_CODES: 'FCM_SYNC_ACTIVATED_CODES',
  LISTENING_SESSION_START: 'LISTENING_SESSION_START',
  LISTENING_AMBIENT_STOP: 'LISTENING_AMBIENT_STOP',
  COMMENT_RECORD_START: 'COMMENT_RECORD_START',
  COMMENT_RECORD_STOP: 'COMMENT_RECORD_STOP',
  COMMENT_RECORD_CLEAR: 'COMMENT_RECORD_CLEAR',
  LISTENING_SESSION_SUBMIT: 'LISTENING_SESSION_SUBMIT',
  LISTENING_SESSION_CANCEL: 'LISTENING_SESSION_CANCEL',
  // 웹 응답 저장 완료 후, 앱이 객관식 음성을 백엔드로 직접 업로드하도록 요청
  UPLOAD_AMBIENT: 'UPLOAD_AMBIENT',
  SESSION_STARTED: 'SESSION_STARTED',
  AMBIENT_STOPPED: 'AMBIENT_STOPPED',
  AMBIENT_UPLOAD_SUCCESS: 'AMBIENT_UPLOAD_SUCCESS',
  AMBIENT_UPLOAD_ERROR: 'AMBIENT_UPLOAD_ERROR',
  COMMENT_RECORD_STATE: 'COMMENT_RECORD_STATE',
  SESSION_BACKGROUNDED: 'SESSION_BACKGROUNDED',
  SESSION_RESUMED: 'SESSION_RESUMED',
  SESSION_ABORTED: 'SESSION_ABORTED',
  SUBMIT_SUCCESS: 'SUBMIT_SUCCESS',
  SUBMIT_ERROR: 'SUBMIT_ERROR',
  FILE_DOWNLOAD: 'FILE_DOWNLOAD',
  FILE_DOWNLOAD_SUCCESS: 'FILE_DOWNLOAD_SUCCESS',
  FILE_DOWNLOAD_ERROR: 'FILE_DOWNLOAD_ERROR',
} as const;

export type BridgeCode = (typeof BRIDGE_CODE)[keyof typeof BRIDGE_CODE];

export type ListeningSessionMode = 'practice' | 'survey';

export type SurveyAnswerPayload = {
  questionId: number;
  selectedItemIds: number[];
};

export type AuthSyncPayload = {
  accessToken?: string | null;
  refreshToken?: string | null;
  apiBaseUrl?: string | null;
};

export type FcmSyncActivatedCodesPayload = {
  codes: string[];
};

export type SessionStartPayload = {
  sessionId: string;
  mode: ListeningSessionMode;
  dailySequence?: number | null;
};

export type SessionIdPayload = {
  sessionId: string;
};

export type SessionSubmitPayload = {
  sessionId: string;
  mode: ListeningSessionMode;
  dailySequence: number;
  answers: SurveyAnswerPayload[];
  comment?: string | null;
  accessToken: string;
  refreshToken: string;
  apiBaseUrl: string;
};

export type SessionCancelPayload = {
  sessionId: string;
  reason?: string;
};

export type SessionAbortReason =
  | 'background_timeout'
  | 'cancel'
  | 'kill'
  | 'error';

export type SessionStartedPayload = {
  sessionId: string;
  ok: boolean;
};

export type AmbientStoppedPayload = {
  sessionId: string;
  durationMs: number;
};

// 웹 응답 저장 완료 후 앱에 객관식 음성 업로드를 요청할 때 전달
export type AmbientUploadPayload = {
  sessionId: string;
  dailySequence: number;
  accessToken: string;
  refreshToken: string;
  apiBaseUrl: string;
};

export type AmbientUploadResultPayload = {
  sessionId: string;
  message?: string;
};

export type CommentRecordStatePayload = {
  sessionId: string;
  isRecording: boolean;
  hasRecording: boolean;
  durationMs?: number;
  previewUri?: string | null;
};

export type SessionBackgroundedPayload = {
  sessionId: string;
  graceSeconds: number;
};

export type SessionAbortedPayload = {
  sessionId: string;
  reason: SessionAbortReason;
};

export type SubmitSuccessPayload = {
  sessionId: string;
  emaId?: number | null;
};

export type SubmitErrorPayload = {
  sessionId: string;
  message: string;
  code?: string;
};

export type FileDownloadPayload = {
  url: string;
  fileName: string;
  requestId: string;
};

export type FileDownloadResultPayload = {
  requestId: string;
  fileName?: string;
  message?: string;
};

export type BridgeMessage = {
  code: BridgeCode;
  payload?: unknown;
};

export const BACKGROUND_GRACE_MS = 60_000;
