import { isInAppWebView } from '@/common/utils/webViewSafeArea';
import {
  BRIDGE_CODE,
  type BridgeCode,
  type BridgeMessage,
} from './listeningBridgeTypes';

type NativeMessageHandler = (message: BridgeMessage) => void;

const handlers = new Set<NativeMessageHandler>();
let listenerAttached = false;

function parseBridgeMessage(raw: unknown): BridgeMessage | null {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  try {
    const parsed = JSON.parse(raw) as BridgeMessage;
    if (!parsed?.code) return null;
    return parsed;
  } catch {
    return null;
  }
}

function dispatchNativeMessage(raw: unknown): void {
  const message = parseBridgeMessage(raw);
  if (!message) return;
  handlers.forEach((handler) => handler(message));
}

/** RN WebView → 웹 메시지 수신 리스너 등록 */
export function initNativeBridgeListener(): void {
  if (listenerAttached || typeof window === 'undefined') return;
  listenerAttached = true;

  const onMessage = (event: Event) => {
    const data =
      (event as MessageEvent<string>).data ?? (event as { data?: string }).data;
    dispatchNativeMessage(data);
  };

  window.addEventListener('message', onMessage);
  document.addEventListener('message', onMessage);
}

export function subscribeNativeBridge(
  handler: NativeMessageHandler,
): () => void {
  handlers.add(handler);
  return () => {
    handlers.delete(handler);
  };
}

/** 웹 → RN postMessage */
export function postToNative(message: BridgeMessage): void {
  if (!isInAppWebView()) return;
  window.ReactNativeWebView?.postMessage(JSON.stringify(message));
}

export function postBridgeCode(code: BridgeCode, payload?: unknown): void {
  postToNative({ code, payload });
}

export function syncAuthToNative(payload: {
  accessToken?: string | null;
  refreshToken?: string | null;
  apiBaseUrl?: string | null;
}): void {
  postBridgeCode(BRIDGE_CODE.AUTH_SYNC, payload);
}

export function createListeningSessionId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `sess-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

declare global {
  interface Window {
    ReactNativeWebView?: {
      postMessage: (message: string) => void;
    };
  }
}
