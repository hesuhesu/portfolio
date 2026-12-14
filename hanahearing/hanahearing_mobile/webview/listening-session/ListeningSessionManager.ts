import type { RefObject } from 'react';
import {
  BACKGROUND_GRACE_MS,
  BRIDGE_CODE,
  type AmbientUploadPayload,
  type BridgeCode,
  type SessionCancelPayload,
  type SessionIdPayload,
  type SessionStartPayload,
  type SessionSubmitPayload,
} from '../bridge/listeningBridgeTypes';
import { postBridgeMessage } from '../bridge/bridgePost';
import { saveAuthTokens } from './authTokenStore';
import {
  ambientRecorder,
  commentRecorder,
  toPreviewUri,
} from './audioRecorder';
import { submitEmaSurvey, uploadEmaRecord } from './emaSubmitClient';

type SessionPhase = 'ambient' | 'freeComment' | 'submitting';

// 객관식(설문 구간) 주변소음 녹음 최대 길이 — 초과 시 자동 종료
const AMBIENT_MAX_MS = 3 * 60 * 1000;

type ActiveSession = {
  sessionId: string;
  mode: SessionStartPayload['mode'];
  dailySequence?: number | null;
  phase: SessionPhase;
  emaRecordPath: string | null;
  emaCommentRecordPath: string | null;
  ambientStartedAt: number;
  commentHasRecording: boolean;
};

type WebViewRef = RefObject<{ postMessage: (msg: string) => void } | null>;

/** 청취 기록 네이티브 세션 — 2트랙 녹음·multipart 제출 */
export class ListeningSessionManager {
  private session: ActiveSession | null = null;
  private backgroundTimer: ReturnType<typeof setTimeout> | null = null;
  private ambientCapTimer: ReturnType<typeof setTimeout> | null = null;
  private webViewRef: WebViewRef | null = null;

  setWebViewRef(ref: WebViewRef): void {
    this.webViewRef = ref;
  }

  private post(code: BridgeCode, payload?: unknown): void {
    if (!this.webViewRef) return;
    postBridgeMessage(this.webViewRef, { code, payload });
  }

  private assertSession(sessionId: string): ActiveSession {
    if (!this.session || this.session.sessionId !== sessionId) {
      throw new Error('유효하지 않은 청취 기록 세션입니다.');
    }
    return this.session;
  }

  async handleAuthSync(payload: {
    accessToken?: string | null;
    refreshToken?: string | null;
    apiBaseUrl?: string | null;
  }): Promise<void> {
    await saveAuthTokens(payload);
  }

  async startSession(payload: SessionStartPayload): Promise<void> {
    if (this.session) {
      await this.cleanupSession('cancel');
    }

    const fileName = `ema-${payload.sessionId}-ambient.m4a`;
    const path = await ambientRecorder.start(fileName);

    this.session = {
      sessionId: payload.sessionId,
      mode: payload.mode,
      dailySequence: payload.dailySequence,
      phase: 'ambient',
      emaRecordPath: path,
      emaCommentRecordPath: null,
      ambientStartedAt: Date.now(),
      commentHasRecording: false,
    };

    this.startAmbientCapTimer();

    this.post(BRIDGE_CODE.SESSION_STARTED, {
      sessionId: payload.sessionId,
      ok: true,
    });
  }

  // 3분 도달 시 주변소음 녹음만 자동 종료 (세션·자유기술 단계는 유지)
  private startAmbientCapTimer(): void {
    this.clearAmbientCapTimer();
    this.ambientCapTimer = setTimeout(() => {
      void this.capAmbientRecording();
    }, AMBIENT_MAX_MS);
  }

  private clearAmbientCapTimer(): void {
    if (this.ambientCapTimer) {
      clearTimeout(this.ambientCapTimer);
      this.ambientCapTimer = null;
    }
  }

  private async capAmbientRecording(): Promise<void> {
    this.ambientCapTimer = null;
    const session = this.session;
    if (!session || session.phase !== 'ambient') return;
    if (ambientRecorder.isRecording()) {
      const path = await ambientRecorder.stop();
      session.emaRecordPath = path ?? session.emaRecordPath;
    }
  }

  async stopAmbient(payload: SessionIdPayload): Promise<void> {
    const session = this.session;
    if (!session || session.sessionId !== payload.sessionId) {
      // iOS 등에서 세션 시작 실패·페이지 전환 race 시 웹 흐름이 멈추지 않도록 ACK
      this.post(BRIDGE_CODE.AMBIENT_STOPPED, {
        sessionId: payload.sessionId,
        durationMs: 0,
      });
      return;
    }

    this.clearAmbientCapTimer();

    if (session.phase === 'ambient') {
      if (ambientRecorder.isRecording()) {
        const path = await ambientRecorder.stop();
        session.emaRecordPath = path ?? session.emaRecordPath;
      }
      session.phase = 'freeComment';
    }

    // 파일은 네이티브가 보관 → 제출 후 UPLOAD_AMBIENT 시점에 백엔드로 직접 업로드
    this.post(BRIDGE_CODE.AMBIENT_STOPPED, {
      sessionId: payload.sessionId,
      durationMs: Date.now() - session.ambientStartedAt,
    });
  }

  async startCommentRecording(payload: SessionIdPayload): Promise<void> {
    const session = this.assertSession(payload.sessionId);
    if (session.phase !== 'freeComment') {
      throw new Error('자유기술 단계에서만 녹음할 수 있습니다.');
    }

    if (session.emaCommentRecordPath) {
      await commentRecorder.deleteFile(session.emaCommentRecordPath);
      session.emaCommentRecordPath = null;
      session.commentHasRecording = false;
    }

    const fileName = `ema-${payload.sessionId}-comment.m4a`;
    const path = await commentRecorder.start(fileName);
    session.emaCommentRecordPath = path;

    this.emitCommentState(session);
  }

  async stopCommentRecording(payload: SessionIdPayload): Promise<void> {
    const session = this.assertSession(payload.sessionId);
    const path = await commentRecorder.stop();
    session.emaCommentRecordPath = path ?? session.emaCommentRecordPath;
    session.commentHasRecording = Boolean(session.emaCommentRecordPath);
    this.emitCommentState(session);
  }

  async clearCommentRecording(payload: SessionIdPayload): Promise<void> {
    const session = this.assertSession(payload.sessionId);
    await commentRecorder.deleteFile(session.emaCommentRecordPath);
    session.emaCommentRecordPath = null;
    session.commentHasRecording = false;
    this.emitCommentState(session);
  }

  private emitCommentState(session: ActiveSession): void {
    this.post(BRIDGE_CODE.COMMENT_RECORD_STATE, {
      sessionId: session.sessionId,
      isRecording: commentRecorder.isRecording(),
      hasRecording: session.commentHasRecording,
      previewUri: toPreviewUri(session.emaCommentRecordPath),
    });
  }

  async submitSession(payload: SessionSubmitPayload): Promise<void> {
    try {
      const session = this.assertSession(payload.sessionId);
      session.phase = 'submitting';

      if (commentRecorder.isRecording()) {
        await this.stopCommentRecording({ sessionId: payload.sessionId });
      }

      const result = await submitEmaSurvey(payload, {
        emaRecordPath: session.emaRecordPath,
        emaCommentRecordPath: session.commentHasRecording
          ? session.emaCommentRecordPath
          : null,
      });

      await saveAuthTokens({
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        apiBaseUrl: payload.apiBaseUrl,
      });

      this.post(BRIDGE_CODE.SUBMIT_SUCCESS, {
        sessionId: payload.sessionId,
        emaId: result.emaId,
      });

      await this.cleanupSession('submitted');
    } catch (error) {
      if (this.session?.sessionId === payload.sessionId) {
        this.session.phase = 'freeComment';
      }
      const message =
        error instanceof Error ? error.message : '기록 제출에 실패했습니다.';
      this.post(BRIDGE_CODE.SUBMIT_ERROR, {
        sessionId: payload.sessionId,
        message,
      });
    }
  }

  // 웹 응답 저장 완료 후 호출 — 객관식 음성을 백엔드로 직접 업로드 (실패 시 재시도 위해 세션 유지)
  async uploadAmbient(payload: AmbientUploadPayload): Promise<void> {
    try {
      const session = this.session;
      if (!session || session.sessionId !== payload.sessionId) {
        this.post(BRIDGE_CODE.AMBIENT_UPLOAD_SUCCESS, {
          sessionId: payload.sessionId,
        });
        return;
      }

      this.clearAmbientCapTimer();

      if (ambientRecorder.isRecording()) {
        const path = await ambientRecorder.stop();
        session.emaRecordPath = path ?? session.emaRecordPath;
      }

      if (session.emaRecordPath) {
        await uploadEmaRecord(
          {
            dailySequence: payload.dailySequence,
            accessToken: payload.accessToken,
            refreshToken: payload.refreshToken,
            apiBaseUrl: payload.apiBaseUrl,
          },
          session.emaRecordPath,
        );
      }

      this.post(BRIDGE_CODE.AMBIENT_UPLOAD_SUCCESS, {
        sessionId: payload.sessionId,
      });
      await this.cleanupSession('submitted');
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : '객관식 음성 업로드에 실패했습니다.';
      this.post(BRIDGE_CODE.AMBIENT_UPLOAD_ERROR, {
        sessionId: payload.sessionId,
        message,
      });
    }
  }

  async cancelSession(payload: SessionCancelPayload): Promise<void> {
    if (!this.session || this.session.sessionId !== payload.sessionId) return;
    // 웹 제출 완료 후 정리 요청이면 임시 파일만 지우고 중단 알림은 보내지 않음
    const isSubmittedCleanup = payload.reason === 'submitted';
    await this.cleanupSession(isSubmittedCleanup ? 'submitted' : 'cancel');
    if (isSubmittedCleanup) return;
    this.post(BRIDGE_CODE.SESSION_ABORTED, {
      sessionId: payload.sessionId,
      reason: 'cancel',
    });
  }

  onAppBackground(): void {
    if (!this.session || this.backgroundTimer) return;

    void this.pauseActiveRecording();

    this.post(BRIDGE_CODE.SESSION_BACKGROUNDED, {
      sessionId: this.session.sessionId,
      graceSeconds: Math.round(BACKGROUND_GRACE_MS / 1000),
    });

    this.backgroundTimer = setTimeout(() => {
      void this.abortForBackgroundTimeout();
    }, BACKGROUND_GRACE_MS);
  }

  onAppForeground(): void {
    if (this.backgroundTimer) {
      clearTimeout(this.backgroundTimer);
      this.backgroundTimer = null;
    }
    if (!this.session) return;

    void this.resumeActiveRecording();

    this.post(BRIDGE_CODE.SESSION_RESUMED, {
      sessionId: this.session.sessionId,
    });
  }

  private async pauseActiveRecording(): Promise<void> {
    if (this.session?.phase === 'ambient' && ambientRecorder.isRecording()) {
      await ambientRecorder.pause();
    }
    if (commentRecorder.isRecording()) {
      await commentRecorder.pause();
    }
  }

  private async resumeActiveRecording(): Promise<void> {
    if (this.session?.phase === 'ambient' && ambientRecorder.isPaused()) {
      await ambientRecorder.resume();
    }
    if (commentRecorder.isPaused()) {
      await commentRecorder.resume();
    }
  }

  private async abortForBackgroundTimeout(): Promise<void> {
    if (!this.session) return;
    const sessionId = this.session.sessionId;
    await this.cleanupSession('background_timeout');
    this.post(BRIDGE_CODE.SESSION_ABORTED, {
      sessionId,
      reason: 'background_timeout',
    });
  }

  hasActiveSession(sessionId?: string): boolean {
    if (!this.session) return false;
    if (sessionId) return this.session.sessionId === sessionId;
    return true;
  }

  getActiveSessionId(): string | null {
    return this.session?.sessionId ?? null;
  }

  private async cleanupSession(
    _reason: 'cancel' | 'background_timeout' | 'submitted',
  ): Promise<void> {
    this.clearAmbientCapTimer();
    if (this.backgroundTimer) {
      clearTimeout(this.backgroundTimer);
      this.backgroundTimer = null;
    }

    if (ambientRecorder.isRecording()) {
      await ambientRecorder.stop();
    }
    if (commentRecorder.isRecording()) {
      await commentRecorder.stop();
    }

    const emaRecordPath = this.session?.emaRecordPath;
    const emaCommentRecordPath = this.session?.emaCommentRecordPath;

    await ambientRecorder.deleteFile(emaRecordPath);
    await commentRecorder.deleteFile(emaCommentRecordPath);

    this.session = null;
  }
}

export const listeningSessionManager = new ListeningSessionManager();
