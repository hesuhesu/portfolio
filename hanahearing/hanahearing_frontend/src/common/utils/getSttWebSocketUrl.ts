/**
 * STT 스트리밍 WebSocket URL.
 * `REACT_APP_STT_WS_URL`가 있으면 해당 값을 우선 사용한다.
 * 없으면 `REACT_APP_SERVER_URL`(http/https) 기준으로 ws/wss를 맞춘다.
 * 예: http://localhost:9137/hanahearing → ws://localhost:9137/hanahearing/ws/stt
 *     https://did.redcube.pw/hanahearing → wss://did.redcube.pw/hanahearing/ws/stt
 */
export function getSttWebSocketUrl(): string {
  const sttWsUrl = (process.env.REACT_APP_STT_WS_URL ?? '').trim();
  if (sttWsUrl) {
    return sttWsUrl.replace(/\/$/, '');
  }

  const raw = (process.env.REACT_APP_SERVER_URL ?? '').trim();
  const base = raw.replace(/\/$/, '');
  if (!base) {
    return 'ws://localhost:9137/hanahearing/ws/stt';
  }
  const wsBase = base.replace(/^http:/i, 'ws:').replace(/^https:/i, 'wss:');
  return `${wsBase}/ws/stt`;
}
