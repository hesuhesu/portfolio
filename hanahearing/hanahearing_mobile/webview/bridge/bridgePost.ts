import type { RefObject } from 'react';
import type { BridgeCode, BridgeMessage } from '../bridge/listeningBridgeTypes';
import { BRIDGE_CODE } from '../bridge/listeningBridgeTypes';

/** WebView로 브릿지 응답 전송 */
export function postBridgeMessage(
  webViewRef: RefObject<{ postMessage: (msg: string) => void } | null>,
  message: BridgeMessage,
): void {
  webViewRef.current?.postMessage(JSON.stringify(message));
}
