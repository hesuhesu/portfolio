import {
  BRIDGE_CODE,
  type FileDownloadResultPayload,
} from '@/common/bridge/listeningBridgeTypes';
import { subscribeNativeBridge } from '@/common/bridge/nativeBridge';
import { FILE_DOWNLOAD_UNAVAILABLE_MESSAGE } from '@/common/download/fileDownloadUserMessage';

const DOWNLOAD_TIMEOUT_MS = 70_000;

type PendingDownload = {
  resolve: () => void;
  reject: (error: Error) => void;
  timer: number;
};

const pendingDownloads = new Map<string, PendingDownload>();

function settleDownload(
  requestId: string,
  ok: boolean,
  message?: string,
): void {
  const pending = pendingDownloads.get(requestId);
  if (!pending) {
    return;
  }

  window.clearTimeout(pending.timer);
  pendingDownloads.delete(requestId);

  if (ok) {
    pending.resolve();
    return;
  }

  pending.reject(new Error(FILE_DOWNLOAD_UNAVAILABLE_MESSAGE));
}

/** RN 파일 다운로드 결과 — requestId로 Promise 연결 */
export function registerFileDownloadBridgeHandler(): () => void {
  return subscribeNativeBridge((message) => {
    if (message.code === BRIDGE_CODE.FILE_DOWNLOAD_SUCCESS) {
      const { requestId } = (message.payload ?? {}) as FileDownloadResultPayload;
      if (requestId) {
        settleDownload(requestId, true);
      }
      return;
    }

    if (message.code === BRIDGE_CODE.FILE_DOWNLOAD_ERROR) {
      const { requestId, message: errorMessage } = (message.payload ??
        {}) as FileDownloadResultPayload;
      if (requestId) {
        settleDownload(requestId, false, errorMessage);
      }
    }
  });
}

export function createFileDownloadRequestId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `dl-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/** 앱 WebView — RN 다운로드 완료/실패 대기 */
export function waitNativeFileDownload(
  requestId: string,
  timeoutMs = DOWNLOAD_TIMEOUT_MS,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      pendingDownloads.delete(requestId);
      reject(new Error(FILE_DOWNLOAD_UNAVAILABLE_MESSAGE));
    }, timeoutMs);

    pendingDownloads.set(requestId, { resolve, reject, timer });
  });
}
