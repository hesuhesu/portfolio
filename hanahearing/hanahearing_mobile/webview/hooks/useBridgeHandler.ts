import { RefObject, useEffect } from 'react';
import { NativeModules, Platform } from 'react-native';
import type { WebViewMessageEvent } from 'react-native-webview/lib/WebViewTypes';
import { BRIDGE_CODE } from '../bridge/listeningBridgeTypes';
import type {
  AmbientUploadPayload,
  AuthSyncPayload,
  FcmSyncActivatedCodesPayload,
  FileDownloadPayload,
  SessionCancelPayload,
  SessionIdPayload,
  SessionStartPayload,
  SessionSubmitPayload,
} from '../bridge/listeningBridgeTypes';
import { listeningSessionManager } from '../listening-session/ListeningSessionManager';
import { useAppStateSessionGuard } from '../listening-session/useAppStateSessionGuard';
import Tts from 'react-native-tts';
import { requestMicrophonePermission } from '../permissions/microphonePermission';
import { setActivatedCodes } from '../fcmTokenSync/fcmTokenStore';
import {
  applyNativeTtsRate,
  prepareNativeTts,
  speakNativeTts,
  stopNativeTts,
} from '../tts/nativeTts';
import { downloadFileFromUrl } from '../fileDownload';
import { postBridgeMessage } from '../bridge/bridgePost';

type EventDataType = {
  code: string;
  payload?: unknown;
};

type TtsSpeakPayload = {
  text?: string;
  lang?: string;
  rate?: number;
};

type TtsStatePayload = {
  speaking?: boolean;
  error?: string | null;
  debug?: string | null;
};

const BRIDGE_REQ_TTS_SPEAK = 'REQ_TTS_SPEAK';
const BRIDGE_REQ_TTS_STOP = 'REQ_TTS_STOP';
const BRIDGE_RES_TTS_STATE = 'RES_TTS_STATE';

function emitTtsState(
  webViewRef: RefObject<any>,
  payload: TtsStatePayload,
): void {
  webViewRef.current?.postMessage(
    JSON.stringify({
      code: BRIDGE_RES_TTS_STATE,
      payload,
    }),
  );
}

/** Android TTS 엔진 초기화 후 재생 — WebView speechSynthesis 대체 */
async function handleNativeTtsSpeak(
  webViewRef: RefObject<any>,
  payload: TtsSpeakPayload,
): Promise<void> {
  const text = payload.text?.trim();
  if (!text) {
    emitTtsState(webViewRef, {
      speaking: false,
      error: '읽을 텍스트가 없습니다.',
    });
    return;
  }

  const lang = payload.lang ?? 'ko-KR';

  try {
    if (!NativeModules?.TextToSpeech) {
      throw new Error('TTS 모듈을 사용할 수 없습니다.');
    }

    await prepareNativeTts(lang);
    await applyNativeTtsRate();

    emitTtsState(webViewRef, {
      speaking: true,
      debug: `phase=speak-request, lang=${lang}`,
    });

    await speakNativeTts(text);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'TTS 재생에 실패했습니다.';
    emitTtsState(webViewRef, {
      speaking: false,
      error: message,
      debug: 'phase=speak-error',
    });
  }
}

async function handleNativeTtsStop(webViewRef: RefObject<any>): Promise<void> {
  try {
    if (NativeModules?.TextToSpeech) {
      await stopNativeTts();
    }
  } finally {
    emitTtsState(webViewRef, {
      speaking: false,
      debug: 'phase=stop-request',
    });
  }
}

/** 웹↔네이티브 브릿지 — 청취 기록·인증 */
export default function useBridgeHandler(webViewRef: RefObject<any>) {
  useAppStateSessionGuard();

  useEffect(() => {
    listeningSessionManager.setWebViewRef(webViewRef);
  }, [webViewRef]);

  const dispatchBridgeEvent = async (event: WebViewMessageEvent) => {
    let data: EventDataType;
    try {
      data = JSON.parse(event.nativeEvent.data) as EventDataType;
    } catch {
      return;
    }

    const { code, payload } = data;

    try {
      switch (code) {
        case BRIDGE_CODE.AUTH_SYNC:
          await listeningSessionManager.handleAuthSync(
            (payload ?? {}) as AuthSyncPayload,
          );
          break;

        case BRIDGE_CODE.FCM_SYNC_ACTIVATED_CODES: {
          const { codes } = (payload ?? {}) as FcmSyncActivatedCodesPayload;
          if (Array.isArray(codes) && codes.length > 0) {
            setActivatedCodes(codes);
          }
          break;
        }

        case BRIDGE_CODE.LISTENING_SESSION_START: {
          const granted = await requestMicrophonePermission();
          if (!granted) {
            postError(
              webViewRef,
              (payload as SessionStartPayload)?.sessionId,
              '마이크 권한이 필요합니다.',
            );
            return;
          }
          await listeningSessionManager.startSession(
            payload as SessionStartPayload,
          );
          break;
        }

        case BRIDGE_CODE.LISTENING_AMBIENT_STOP:
          await listeningSessionManager.stopAmbient(
            payload as SessionIdPayload,
          );
          break;

        case BRIDGE_CODE.COMMENT_RECORD_START:
          await listeningSessionManager.startCommentRecording(
            payload as SessionIdPayload,
          );
          break;

        case BRIDGE_CODE.COMMENT_RECORD_STOP:
          await listeningSessionManager.stopCommentRecording(
            payload as SessionIdPayload,
          );
          break;

        case BRIDGE_CODE.COMMENT_RECORD_CLEAR:
          await listeningSessionManager.clearCommentRecording(
            payload as SessionIdPayload,
          );
          break;

        case BRIDGE_CODE.LISTENING_SESSION_SUBMIT:
          await listeningSessionManager.submitSession(
            payload as SessionSubmitPayload,
          );
          break;

        case BRIDGE_CODE.UPLOAD_AMBIENT:
          await listeningSessionManager.uploadAmbient(
            payload as AmbientUploadPayload,
          );
          break;

        case BRIDGE_CODE.LISTENING_SESSION_CANCEL:
          await listeningSessionManager.cancelSession(
            payload as SessionCancelPayload,
          );
          break;

        case 'REQ_MICROPHONE_PERMISSION': {
          const granted = await requestMicrophonePermission();
          webViewRef.current?.postMessage(
            JSON.stringify({
              code: 'RES_MICROPHONE_PERMISSION',
              payload: { granted },
            }),
          );
          break;
        }

        case BRIDGE_REQ_TTS_SPEAK:
          await handleNativeTtsSpeak(
            webViewRef,
            (payload ?? {}) as TtsSpeakPayload,
          );
          break;

        case BRIDGE_REQ_TTS_STOP:
          await handleNativeTtsStop(webViewRef);
          break;

        case BRIDGE_CODE.FILE_DOWNLOAD: {
          const { url, fileName, requestId } = (payload ?? {}) as FileDownloadPayload;
          const trimmedUrl = url?.trim();
          const trimmedRequestId = requestId?.trim();
          const safeName = fileName?.trim() || 'document.pdf';

          const postDownloadError = (message: string) => {
            if (!trimmedRequestId) {
              return;
            }
            postBridgeMessage(webViewRef, {
              code: BRIDGE_CODE.FILE_DOWNLOAD_ERROR,
              payload: {
                requestId: trimmedRequestId,
                fileName: safeName,
                message,
              },
            });
          };

          if (!trimmedRequestId) {
            console.warn('[FILE_DOWNLOAD] missing requestId');
            break;
          }

          if (!trimmedUrl) {
            postDownloadError('파일 URL이 없습니다.');
            break;
          }

          try {
            await downloadFileFromUrl(trimmedUrl, safeName);
            postBridgeMessage(webViewRef, {
              code: BRIDGE_CODE.FILE_DOWNLOAD_SUCCESS,
              payload: {
                requestId: trimmedRequestId,
                fileName: safeName,
              },
            });
          } catch (error) {
            const message =
              error instanceof Error
                ? error.message
                : '파일을 다운로드할 수 없습니다.';
            console.warn('[FILE_DOWNLOAD] failed', message, error);
            postDownloadError(message);
          }
          break;
        }

        default:
          break;
      }
    } catch (error) {
      const sessionId =
        (payload as SessionIdPayload | undefined)?.sessionId ?? null;
      const message =
        error instanceof Error ? error.message : '요청 처리에 실패했습니다.';
      postError(webViewRef, sessionId, message);
    }
  };

  useEffect(() => {
    void Tts.getInitStatus().catch(() => undefined);
    if (Platform.OS === 'ios') {
      void Tts.setIgnoreSilentSwitch('ignore').catch(() => undefined);
    }

    const startSub = Tts.addEventListener('tts-start', (event) => {
      emitTtsState(webViewRef, {
        speaking: true,
        debug: `phase=event-start, utteranceId=${event?.utteranceId ?? 'unknown'}`,
      });
    });
    const finishSub = Tts.addEventListener('tts-finish', () => {
      emitTtsState(webViewRef, { speaking: false, debug: 'phase=event-finish' });
    });
    const cancelSub = Tts.addEventListener('tts-cancel', () => {
      emitTtsState(webViewRef, { speaking: false, debug: 'phase=event-cancel' });
    });
    const errorSub = Tts.addEventListener('tts-error', () => {
      emitTtsState(webViewRef, {
        speaking: false,
        error: 'TTS 재생 중 오류가 발생했습니다.',
        debug: 'phase=event-error',
      });
    });

    return () => {
      startSub.remove();
      finishSub.remove();
      cancelSub.remove();
      errorSub.remove();
    };
  }, [webViewRef]);

  return { dispatchBridgeEvent };
}

function postError(
  webViewRef: RefObject<any>,
  sessionId: string | null | undefined,
  message: string,
): void {
  if (!sessionId) return;
  webViewRef.current?.postMessage(
    JSON.stringify({
      code: BRIDGE_CODE.SUBMIT_ERROR,
      payload: { sessionId, message },
    }),
  );
}
