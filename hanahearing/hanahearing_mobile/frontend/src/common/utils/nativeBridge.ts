import { isInAppWebView } from './webViewSafeArea';

const BRIDGE_RES_MICROPHONE = 'RES_MICROPHONE_PERMISSION';
const BRIDGE_REQ_MICROPHONE = 'REQ_MICROPHONE_PERMISSION';
const BRIDGE_REQ_TTS_SPEAK = 'REQ_TTS_SPEAK';
const BRIDGE_REQ_TTS_STOP = 'REQ_TTS_STOP';
const BRIDGE_RES_TTS_STATE = 'RES_TTS_STATE';

declare global {
  interface Window {
    ReactNativeWebView?: {
      postMessage: (message: string) => void;
    };
  }
}

let cachedMicGranted: boolean | null = null;
let pendingMicPermission: Promise<boolean> | null = null;

/** 세션 시작 등으로 이미 권한이 확보된 경우 후속 STT 요청 지연 방지 */
export function markNativeMicrophoneGranted(): void {
  cachedMicGranted = true;
}

/** RN WebView → 네이티브 마이크 권한 요청 (Android). iOS는 true 반환 후 getUserMedia가 처리 */
export function requestNativeMicrophonePermission(): Promise<boolean> {
  const reactNativeWebView = window.ReactNativeWebView;
  if (!isInAppWebView() || !reactNativeWebView) {
    return Promise.resolve(true);
  }
  if (cachedMicGranted === true) {
    return Promise.resolve(true);
  }
  if (pendingMicPermission) {
    return pendingMicPermission;
  }

  pendingMicPermission = new Promise((resolve) => {
    const timeoutId = window.setTimeout(() => {
      cleanup();
      pendingMicPermission = null;
      resolve(false);
    }, 5_000);

    const onMessage = (event: MessageEvent) => {
      if (typeof event.data !== 'string') {
        return;
      }

      try {
        const data = JSON.parse(event.data) as {
          code?: string;
          payload?: { granted?: boolean };
        };
        if (data.code !== BRIDGE_RES_MICROPHONE) {
          return;
        }
        cleanup();
        const granted = Boolean(data.payload?.granted);
        if (granted) {
          cachedMicGranted = true;
        }
        pendingMicPermission = null;
        resolve(granted);
      } catch {
        // ignore non-JSON bridge payloads
      }
    };

    const cleanup = () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener('message', onMessage);
      document.removeEventListener('message', onMessage as EventListener);
    };

    window.addEventListener('message', onMessage);
    document.addEventListener('message', onMessage as EventListener);

    const bridge = reactNativeWebView;
    bridge.postMessage(JSON.stringify({ code: BRIDGE_REQ_MICROPHONE }));
  });

  return pendingMicPermission;
}

export type NativeTtsStatePayload = {
  speaking?: boolean;
  error?: string | null;
  debug?: string | null;
};

/** 앱 WebView에서 RN 네이티브 TTS 사용 여부 */
export function supportsNativeTts(): boolean {
  return Boolean(isInAppWebView() && window.ReactNativeWebView);
}

/** RN 네이티브 TTS 재생 요청 */
export function requestNativeTtsSpeak(payload: {
  text: string;
  lang?: string;
  rate?: number;
}): void {
  if (!supportsNativeTts()) {
    return;
  }

  window.ReactNativeWebView?.postMessage(
    JSON.stringify({
      code: BRIDGE_REQ_TTS_SPEAK,
      payload,
    }),
  );
}

/** RN 네이티브 TTS 중지 요청 */
export function requestNativeTtsStop(): void {
  if (!supportsNativeTts()) {
    return;
  }

  window.ReactNativeWebView?.postMessage(
    JSON.stringify({
      code: BRIDGE_REQ_TTS_STOP,
    }),
  );
}

/** RN 네이티브 TTS 상태 메시지 구독 */
export function subscribeNativeTtsState(
  listener: (payload: NativeTtsStatePayload) => void,
): () => void {
  const onMessage = (event: MessageEvent) => {
    if (typeof event.data !== 'string') {
      return;
    }

    try {
      const data = JSON.parse(event.data) as {
        code?: string;
        payload?: NativeTtsStatePayload;
      };
      if (data.code !== BRIDGE_RES_TTS_STATE) {
        return;
      }
      listener(data.payload ?? {});
    } catch {
      // ignore non-JSON bridge payloads
    }
  };

  window.addEventListener('message', onMessage);
  document.addEventListener('message', onMessage as EventListener);

  return () => {
    window.removeEventListener('message', onMessage);
    document.removeEventListener('message', onMessage as EventListener);
  };
}
