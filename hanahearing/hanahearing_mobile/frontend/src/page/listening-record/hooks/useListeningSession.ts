import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isInAppWebView } from '@/common/utils/webViewSafeArea';
import { getActiveSession } from '@/common/utils/deviceStore';
import {
  BRIDGE_CODE,
  type SessionAbortedPayload,
} from '@/common/bridge/listeningBridgeTypes';
import {
  createListeningSessionId,
  postBridgeCode,
  subscribeNativeBridge,
} from '@/common/bridge/nativeBridge';
import { requestNativeMicrophonePermission, markNativeMicrophoneGranted } from '@/common/utils/nativeBridge';
import type { ListeningSessionMode } from '@/common/bridge/listeningBridgeTypes';

type UseListeningSessionOptions = {
  mode: ListeningSessionMode;
  dailySequence?: number | null;
  hubPath: string;
  enabled?: boolean;
};

/** 설문 구간 — 주변소음 녹음 세션 */
export function useListeningSession({
  mode,
  dailySequence,
  hubPath,
  enabled = true,
}: UseListeningSessionOptions) {
  const navigate = useNavigate();
  const sessionIdRef = useRef<string | null>(null);
  const skipUnmountCancelRef = useRef(false);
  const sessionReadyRef = useRef(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isAmbientRecording, setIsAmbientRecording] = useState(false);
  const [isBackgroundGrace, setIsBackgroundGrace] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);

  const abortToHub = useCallback(
    (message?: string) => {
      sessionIdRef.current = null;
      setSessionId(null);
      setIsAmbientRecording(false);
      setIsBackgroundGrace(false);
      if (message) setSessionError(message);
      navigate(hubPath, {
        replace: true,
        state: { listeningAbortMessage: message },
      });
    },
    [hubPath, navigate],
  );

  useEffect(() => {
    if (!enabled || !isInAppWebView()) return;

    let cancelled = false;

    void (async () => {
      const micGranted = await requestNativeMicrophonePermission();
      if (cancelled) return;

      if (!micGranted) {
        abortToHub('마이크 권한이 필요합니다.');
        return;
      }

      const id = createListeningSessionId();
      sessionIdRef.current = id;
      sessionReadyRef.current = false;
      setSessionId(id);

      const session = getActiveSession();
      const apiBaseUrl = import.meta.env.VITE_SERVER_URL_MOBILE ?? '';

      if (session) {
        postBridgeCode(BRIDGE_CODE.AUTH_SYNC, {
          accessToken: session.accessToken,
          refreshToken: session.refreshToken,
          apiBaseUrl,
        });
      }

      postBridgeCode(BRIDGE_CODE.LISTENING_SESSION_START, {
        sessionId: id,
        mode,
        dailySequence,
      });
    })();

    return () => {
      cancelled = true;
      if (skipUnmountCancelRef.current) {
        skipUnmountCancelRef.current = false;
        return;
      }
      const currentId = sessionIdRef.current;
      if (currentId) {
        postBridgeCode(BRIDGE_CODE.LISTENING_SESSION_CANCEL, {
          sessionId: currentId,
          reason: 'unmount',
        });
        sessionIdRef.current = null;
        sessionReadyRef.current = false;
      }
    };
  }, [abortToHub, dailySequence, enabled, mode]);

  useEffect(() => {
    if (!enabled || !isInAppWebView()) return;

    return subscribeNativeBridge((message) => {
      const id = sessionIdRef.current;
      if (!id) return;

      const payload = message.payload as { sessionId?: string } | undefined;
      if (payload?.sessionId && payload.sessionId !== id) return;

      switch (message.code) {
        case BRIDGE_CODE.SESSION_STARTED:
          sessionReadyRef.current = true;
          markNativeMicrophoneGranted();
          setIsAmbientRecording(true);
          setSessionError(null);
          break;
        case BRIDGE_CODE.SESSION_BACKGROUNDED:
          setIsBackgroundGrace(true);
          break;
        case BRIDGE_CODE.SESSION_RESUMED:
          setIsBackgroundGrace(false);
          break;
        case BRIDGE_CODE.SESSION_ABORTED: {
          const reason = (message.payload as SessionAbortedPayload).reason;
          const text =
            reason === 'background_timeout'
              ? '기록 시간이 초과되어 처음부터 다시 진행해 주세요.'
              : '기록이 중단되었습니다. 처음부터 다시 진행해 주세요.';
          abortToHub(text);
          break;
        }
        case BRIDGE_CODE.SUBMIT_ERROR: {
          const errorMessage =
            (message.payload as { message?: string }).message ??
            '요청 처리에 실패했습니다.';
          if (!sessionReadyRef.current) {
            abortToHub(errorMessage);
            break;
          }
          setSessionError(errorMessage);
          break;
        }
        default:
          break;
      }
    });
  }, [abortToHub, enabled]);

  const stopAmbientAndGetSessionId = useCallback(async (): Promise<
    string | null
  > => {
    const id = sessionIdRef.current;
    if (!id || !isInAppWebView()) return id;

    skipUnmountCancelRef.current = true;

    return new Promise((resolve) => {
      const unsubscribe = subscribeNativeBridge((message) => {
        if (
          message.code === BRIDGE_CODE.AMBIENT_STOPPED &&
          (message.payload as { sessionId?: string })?.sessionId === id
        ) {
          unsubscribe();
          setIsAmbientRecording(false);
          resolve(id);
        }
      });

      postBridgeCode(BRIDGE_CODE.LISTENING_AMBIENT_STOP, { sessionId: id });

      setTimeout(() => {
        unsubscribe();
        setIsAmbientRecording(false);
        resolve(id);
      }, 5000);
    });
  }, []);

  const cancelSession = useCallback(() => {
    const id = sessionIdRef.current;
    if (id && isInAppWebView()) {
      postBridgeCode(BRIDGE_CODE.LISTENING_SESSION_CANCEL, {
        sessionId: id,
        reason: 'user_cancel',
      });
    }
    sessionIdRef.current = null;
    setSessionId(null);
  }, []);

  return {
    sessionId,
    isAmbientRecording,
    isBackgroundGrace,
    sessionError,
    stopAmbientAndGetSessionId,
    cancelSession,
    isNativeSession: isInAppWebView(),
  };
}
