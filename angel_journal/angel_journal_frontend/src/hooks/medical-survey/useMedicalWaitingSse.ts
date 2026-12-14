import { fetchEventSource } from '@microsoft/fetch-event-source';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { postMedicalSurveyWaitingStreamDetachApi } from '../../api/medical-survey';
import {
  getClientAccessToken,
  reissueClientAccessToken,
} from '../../common/utils/axiosConfig';

const WAITING_STREAM_PATH = '/api/medical-survey/waiting/stream';
const WAITING_QUERY_KEY = ['getMedicalSurveyWaiting'] as const;
const SSE_SUBSCRIPTION_STORAGE_KEY = 'medicalWaitingSseSubscriptionId';

/** 재연결 백오프: 2s → 4s → 8s … 최대 60s (연결 성공 시 2s로 리셋) */
const SSE_BACKOFF_INITIAL_MS = 2_000;
const SSE_BACKOFF_MAX_MS = 60_000;
const SSE_BACKOFF_MULTIPLIER = 2;

const createReconnectBackoff = () => {
  let delayMs = SSE_BACKOFF_INITIAL_MS;
  return {
    /** fetchEventSource onerror 내부 재시도용 (이번 사이클과 동일 간격) */
    current: () => delayMs,
    /** 스트림 연결 성공 시 초기 간격으로 복구 */
    reset: () => {
      delayMs = SSE_BACKOFF_INITIAL_MS;
    },
    /** 연결 시도 1회 실패 후 대기 + 다음 간격으로 증가 */
    waitAfterFailure: async (signal: AbortSignal) => {
      const waitMs = delayMs;
      delayMs = Math.min(delayMs * SSE_BACKOFF_MULTIPLIER, SSE_BACKOFF_MAX_MS);
      await sleep(waitMs, signal);
    },
  };
};

type WaitingSseConnection = {
  key: string;
  ctrl: AbortController;
  subscribers: number;
  subscriptionId: string | null;
  schoolOid: string;
};

// 앱 전체에서 대기자 SSE는 하나만 유지한다.
let waitingSseConnection: WaitingSseConnection | null = null;

const parseSubscriptionId = (data: string): string | null => {
  try {
    const parsed = JSON.parse(data) as { subscriptionId?: string };
    return parsed.subscriptionId?.trim() || null;
  } catch {
    return null;
  }
};

/** keepalive detach — 로그아웃·pagehide 시 토큰이 곧 사라져도 전송 완료되도록 */
const detachWithKeepalive = (
  subscriptionId: string,
  schoolOid: string,
  token: string,
) => {
  const baseUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, '') ?? '';
  void fetch(`${baseUrl}${WAITING_STREAM_PATH}/detach`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      schoolOid,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ subscriptionId }),
    keepalive: true,
  });
  sessionStorage.removeItem(SSE_SUBSCRIPTION_STORAGE_KEY);
};

/** 서버 구독 즉시 해제 (컴포넌트 unmount 등) */
const notifyWaitingStreamDetach = (
  subscriptionId: string | null,
  schoolOid: string,
) => {
  if (!subscriptionId) {
    return;
  }
  const token = getClientAccessToken();
  if (token) {
    detachWithKeepalive(subscriptionId, schoolOid, token);
    return;
  }
  sessionStorage.removeItem(SSE_SUBSCRIPTION_STORAGE_KEY);
  void postMedicalSurveyWaitingStreamDetachApi(subscriptionId, schoolOid);
};

/** 새로고침·탭 닫기 */
const detachOnPageHide = (schoolOid: string) => {
  const subscriptionId = sessionStorage.getItem(SSE_SUBSCRIPTION_STORAGE_KEY);
  const token = getClientAccessToken();
  if (!subscriptionId || !token || !schoolOid) {
    return;
  }
  detachWithKeepalive(subscriptionId, schoolOid, token);
};

/**
 * 로그아웃 시 호출 — localStorage 토큰 삭제 전에 반드시 실행한다.
 * (resetData 가 토큰을 지운 뒤 unmount 되면 detach API 가 401 이 된다)
 */
export function disconnectMedicalWaitingSse() {
  const token = getClientAccessToken();
  const conn = waitingSseConnection;

  if (conn) {
    if (conn.subscriptionId && token) {
      detachWithKeepalive(conn.subscriptionId, conn.schoolOid, token);
    }
    conn.ctrl.abort();
    waitingSseConnection = null;
    return;
  }

  const subscriptionId = sessionStorage.getItem(SSE_SUBSCRIPTION_STORAGE_KEY);
  const schoolOid =
    localStorage.getItem('schoolOid') ||
    localStorage.getItem('kio_schoolOid') ||
    '';
  if (subscriptionId && token && schoolOid) {
    detachWithKeepalive(subscriptionId, schoolOid, token);
  }
}

const sleep = (ms: number, signal: AbortSignal): Promise<void> =>
  new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = window.setTimeout(resolve, ms);
    signal.addEventListener(
      'abort',
      () => {
        window.clearTimeout(timer);
        reject(new DOMException('Aborted', 'AbortError'));
      },
      { once: true },
    );
  });

const shouldRefetchWaiting = (eventName: string) =>
  eventName === 'connected' ||
  eventName === 'waiting-changed' ||
  eventName === 'waiting-added' ||
  eventName === 'waiting-updated' ||
  eventName === 'waiting-removed';

async function runWaitingSseLoop(
  url: string,
  schoolOid: string,
  ctrl: AbortController,
  invalidateWaiting: () => void,
  onSubscriptionId: (subscriptionId: string) => void,
) {
  const backoff = createReconnectBackoff();

  while (!ctrl.signal.aborted) {
    const token = getClientAccessToken();
    // 로그아웃 등으로 토큰이 없어지면 재연결하지 않고 종료
    if (!token) {
      break;
    }

    try {
      await fetchEventSource(url, {
        signal: ctrl.signal,
        openWhenHidden: true,
        headers: {
          Authorization: `Bearer ${token}`,
          schoolOid,
        },
        async onopen(response) {
          if (
            response.ok &&
            response.headers
              .get('content-type')
              ?.includes('text/event-stream')
          ) {
            // 연결 성공 시 백오프 초기화 (다음 끊김은 다시 2초부터)
            backoff.reset();
            return;
          }
          if (response.status === 401) {
            await reissueClientAccessToken();
            throw new Error('SSE unauthorized');
          }
          if (response.status >= 400 && response.status < 500) {
            throw new Error(`SSE client error: ${response.status}`);
          }
          throw new Error(`SSE open failed: ${response.status}`);
        },
        onmessage(msg) {
          const ev = msg.event || 'message';
          if (ev === 'connected' && msg.data) {
            const subscriptionId = parseSubscriptionId(msg.data);
            if (subscriptionId) {
              onSubscriptionId(subscriptionId);
            }
          }
          if (shouldRefetchWaiting(ev)) {
            invalidateWaiting();
          }
        },
        onerror(err) {
          if (ctrl.signal.aborted) {
            throw err;
          }
          // 같은 연결 시도 안에서의 재시도는 현재 백오프 간격 유지
          return backoff.current();
        },
      });

      if (ctrl.signal.aborted) {
        break;
      }
      try {
        await backoff.waitAfterFailure(ctrl.signal);
      } catch {
        break;
      }
    } catch {
      if (ctrl.signal.aborted) {
        break;
      }
      try {
        await backoff.waitAfterFailure(ctrl.signal);
      } catch {
        break;
      }
    }
  }
}

export function useMedicalWaitingSse(
  enabled: boolean,
  schoolOid?: number | string | null,
) {
  const qc = useQueryClient();
  const qcRef = useRef(qc);
  const invalidateTimerRef = useRef<number | null>(null);
  const subscribedKeyRef = useRef<string | null>(null);
  qcRef.current = qc;

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const resolvedSchoolOid = String(
      schoolOid ?? localStorage.getItem('schoolOid') ?? '',
    );
    if (!getClientAccessToken() || !resolvedSchoolOid) {
      return;
    }

    const connectionKey = `${resolvedSchoolOid}`;
    const baseUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, '') ?? '';
    const url = `${baseUrl}${WAITING_STREAM_PATH}`;

    const releaseConnection = () => {
      if (
        waitingSseConnection &&
        waitingSseConnection.key === connectionKey
      ) {
        notifyWaitingStreamDetach(
          waitingSseConnection.subscriptionId,
          waitingSseConnection.schoolOid,
        );
        waitingSseConnection.ctrl.abort();
        waitingSseConnection = null;
      }
    };

    const onPageHide = () => {
      detachOnPageHide(resolvedSchoolOid);
      if (waitingSseConnection?.key === connectionKey) {
        waitingSseConnection.ctrl.abort();
        waitingSseConnection = null;
      }
    };
    window.addEventListener('pagehide', onPageHide);

    if (waitingSseConnection && waitingSseConnection.key !== connectionKey) {
      releaseConnection();
    }

    if (waitingSseConnection && waitingSseConnection.key === connectionKey) {
      waitingSseConnection.subscribers += 1;
      subscribedKeyRef.current = connectionKey;
      return () => {
        window.removeEventListener('pagehide', onPageHide);
        if (invalidateTimerRef.current !== null) {
          window.clearTimeout(invalidateTimerRef.current);
          invalidateTimerRef.current = null;
        }
        if (
          waitingSseConnection &&
          waitingSseConnection.key === connectionKey
        ) {
          waitingSseConnection.subscribers = Math.max(
            0,
            waitingSseConnection.subscribers - 1,
          );
          if (waitingSseConnection.subscribers === 0) {
            releaseConnection();
          }
        }
        subscribedKeyRef.current = null;
      };
    }

    const ctrl = new AbortController();
    waitingSseConnection = {
      key: connectionKey,
      ctrl,
      subscribers: 1,
      subscriptionId: null,
      schoolOid: resolvedSchoolOid,
    };
    subscribedKeyRef.current = connectionKey;

    const invalidateWaiting = () => {
      if (invalidateTimerRef.current !== null) {
        window.clearTimeout(invalidateTimerRef.current);
      }
      invalidateTimerRef.current = window.setTimeout(() => {
        void qcRef.current.invalidateQueries({ queryKey: WAITING_QUERY_KEY });
        invalidateTimerRef.current = null;
      }, 500);
    };

    const onSubscriptionId = (subscriptionId: string) => {
      if (
        waitingSseConnection &&
        waitingSseConnection.key === connectionKey
      ) {
        const prev = waitingSseConnection.subscriptionId;
        if (prev && prev !== subscriptionId) {
          notifyWaitingStreamDetach(prev, waitingSseConnection.schoolOid);
        }
        waitingSseConnection.subscriptionId = subscriptionId;
        sessionStorage.setItem(SSE_SUBSCRIPTION_STORAGE_KEY, subscriptionId);
      }
    };

    void runWaitingSseLoop(
      url,
      resolvedSchoolOid,
      ctrl,
      invalidateWaiting,
      onSubscriptionId,
    );

    return () => {
      window.removeEventListener('pagehide', onPageHide);
      if (invalidateTimerRef.current !== null) {
        window.clearTimeout(invalidateTimerRef.current);
        invalidateTimerRef.current = null;
      }
      if (
        waitingSseConnection &&
        waitingSseConnection.key === connectionKey
      ) {
        waitingSseConnection.subscribers = Math.max(
          0,
          waitingSseConnection.subscribers - 1,
        );
        if (waitingSseConnection.subscribers === 0) {
          releaseConnection();
        }
      }
      subscribedKeyRef.current = null;
    };
  }, [enabled, schoolOid]);
}
