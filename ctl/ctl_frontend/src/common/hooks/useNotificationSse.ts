/**
 * @file 알림 SSE 구독 hook
 * @description 로그인 후 GET /api/sse/connect — notification 이벤트 시 목록 갱신
 * @see hooks/알림/useGetNotifications.ts — GET_NOTIFICATIONS_QUERY_KEY
 */
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { GET_NOTIFICATIONS_QUERY_KEY } from '../../hooks/알림/useGetNotifications';
import { buildSseConnectUrl, connectSseWithAuth } from '../utils/sseClient';

import { getAccessTokenSafe } from '../utils/authToken';

const SSE_RETRY_MS = 5000;

/**
 * 알림 SSE 연결 — PrivateLayout(Header) 마운트 시 1회 구독
 */
export const useNotificationSse = (enabled = true) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!enabled) return;

    const token = getAccessTokenSafe();
    if (!token) return;

    const abortController = new AbortController();
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let disposed = false;

    const connect = async () => {
      try {
        await connectSseWithAuth(
          buildSseConnectUrl(),
          token,
          (event) => {
            // 실시간 알림 수신 시 목록·미읽음 건수 갱신
            if (event.type === 'notification') {
              queryClient.invalidateQueries({
                queryKey: GET_NOTIFICATIONS_QUERY_KEY,
              });
            }
          },
          abortController.signal,
        );
      } catch {
        if (!disposed && !abortController.signal.aborted) {
          retryTimer = setTimeout(connect, SSE_RETRY_MS);
        }
      }
    };

    connect();

    return () => {
      disposed = true;
      abortController.abort();
      if (retryTimer) clearTimeout(retryTimer);
    };
  }, [enabled, queryClient]);
};
