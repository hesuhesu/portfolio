/**
 * @file SSE fetch 클라이언트
 * @description EventSource는 Authorization 헤더 미지원 → fetch ReadableStream 파싱
 */
import { baseApi } from './axiosConfig';

export type SseEventPayload = {
  type: string;
  data: string;
};

/**
 * baseApi와 동일 URL — axios combineURLs 사용 (수동 `${base}/api` 의 `//api` 방지)
 */
export const buildSseConnectUrl = (): string =>
  baseApi.getUri({ url: '/api/sse/connect' });

/**
 * JWT 인증이 필요한 SSE 연결 (Spring SseEmitter)
 */
export const connectSseWithAuth = async (
  url: string,
  token: string,
  onEvent: (event: SseEventPayload) => void,
  signal: AbortSignal,
): Promise<void> => {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      // 운영 게이트웨이/IIS가 text/event-stream 단독 Accept를 거절하는 경우가 있어 광범위 타입을 함께 보낸다
      Accept: 'text/event-stream, */*',
      'Cache-Control': 'no-cache',
    },
    cache: 'no-store',
    credentials: 'include',
    signal,
  });

  if (!response.ok || !response.body) {
    throw new Error(`SSE 연결 실패 (${response.status})`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const blocks = buffer.split('\n\n');
    buffer = blocks.pop() ?? '';

    for (const block of blocks) {
      if (!block.trim()) continue;

      let type = 'message';
      const dataLines: string[] = [];

      for (const line of block.split('\n')) {
        if (line.startsWith('event:')) {
          type = line.slice(6).trim();
        } else if (line.startsWith('data:')) {
          dataLines.push(line.slice(5).trimStart());
        }
      }

      if (dataLines.length > 0) {
        onEvent({ type, data: dataLines.join('\n') });
      }
    }
  }
};
