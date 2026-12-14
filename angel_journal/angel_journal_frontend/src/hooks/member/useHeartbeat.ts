import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { baseApi } from '../../common/utils/axiosConfig';

interface HeartbeatRequest {
  currentPage?: string;
}

const HEARTBEAT_LAST_SENT_AT_KEY = 'angel_heartbeat_last_sent_at';
const HEARTBEAT_LAST_PATH_KEY = 'angel_heartbeat_last_path';
const REFRESH_HEARTBEAT_COOLDOWN_MS = 300000; // 5분

export const useHeartbeat = (intervalMs: number = 600000) => {
  // 10분마다
  const location = useLocation();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const setLastHeartbeatSentAt = () => {
    sessionStorage.setItem(HEARTBEAT_LAST_SENT_AT_KEY, String(Date.now()));
  };

  const shouldSendInitialHeartbeat = (currentPath: string) => {
    const lastPath = sessionStorage.getItem(HEARTBEAT_LAST_PATH_KEY);
    sessionStorage.setItem(HEARTBEAT_LAST_PATH_KEY, currentPath);

    // SPA 라우팅 이동이면 즉시 전송
    if (lastPath && lastPath !== currentPath) {
      return true;
    }

    // 새로고침/재마운트는 5분 쿨다운 적용
    const lastSentAtRaw = sessionStorage.getItem(HEARTBEAT_LAST_SENT_AT_KEY);
    if (!lastSentAtRaw) return true;

    const lastSentAt = Number(lastSentAtRaw);
    if (Number.isNaN(lastSentAt)) return true;

    return Date.now() - lastSentAt >= REFRESH_HEARTBEAT_COOLDOWN_MS;
  };

  const sendHeartbeat = async (data?: HeartbeatRequest) => {
    // console.log('🫀 Sending heartbeat...', new Date().toLocaleTimeString());
    setLastHeartbeatSentAt();

    try {
      const response = await baseApi.post(
        '/api/online-users/heartbeat',
        {
          currentPage: data?.currentPage || location.pathname,
        },
      );

      if (response.status === 200) {
        // console.log('✅ Heartbeat success:', response.status);
      } else {
        // console.warn('❌ Heartbeat failed:', response.status);
      }
    } catch (error: any) {
      // console.warn('❌ Heartbeat error:', error?.response?.status || error.message);
    }
  };

  // 비활성 감지 제거 - 단순히 하트비트만 전송

  useEffect(() => {
    // intervalMs가 0이면 하트비트 비활성화
    if (intervalMs === 0) {
      // console.log('❌ Heartbeat disabled (intervalMs = 0)');
      return;
    }

    // 하트비트 인터벌 시작 (단순하게 계속 전송)
    // console.log(`🚀 Starting heartbeat interval: ${intervalMs}ms`);

    // 새로고침은 5분 내 스킵, 페이지 이동은 즉시 전송
    if (shouldSendInitialHeartbeat(location.pathname)) {
      sendHeartbeat();
    }

    // 주기적 하트비트 전송
    intervalRef.current = setInterval(() => {
      // console.log('🫀 Sending periodic heartbeat...');
      sendHeartbeat();
    }, intervalMs);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [location.pathname, intervalMs]);

  return { sendHeartbeat };
};
