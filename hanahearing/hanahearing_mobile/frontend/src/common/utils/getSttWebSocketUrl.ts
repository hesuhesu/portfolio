/**
 * STT 스트리밍 WebSocket URL (메인 hanahearing_backend /ws/stt).
 * `VITE_STT_WS_URL` 우선, 없으면 `VITE_SERVER_URL` 기준 ws/wss 조립.
 */
export function getSttWebSocketUrl(): string {
  const sttWsUrl = (import.meta.env.VITE_STT_WS_URL ?? '').trim();
  if (sttWsUrl) {
    return sttWsUrl.replace(/\/$/, '');
  }

  const raw = (import.meta.env.VITE_SERVER_URL ?? '').trim();
  const base = raw.replace(/\/$/, '');
  if (!base) {
    return 'ws://localhost:9137/hanahearing/ws/stt';
  }

  const wsBase = base.replace(/^http:/i, 'ws:').replace(/^https:/i, 'wss:');
  return `${wsBase}/ws/stt`;
}
