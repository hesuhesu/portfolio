const raw = (import.meta as any).env?.VITE_FILE_SERVER_URL as
  | string
  | undefined;

/**
 * `VITE_FILE_SERVER_URL`을 그대로 쓰면, dev에서 https 페이지 + http 파일서버 조합으로
 * 브라우저가 혼합콘텐츠로 차단하는 케이스가 발생할 수 있어 실행 시점에 한번 보정한다.
 */
export function getFileServerBaseUrl(): string {
  if (!raw) return '';

  // protocol-relative(`//host/...`)는 그대로 둔다.
  if (raw.startsWith('//')) return raw;

  // https 페이지에서 http 리소스를 로드하면 브라우저가 차단할 수 있음 → https로 승격 시도
  if (
    typeof window !== 'undefined' &&
    window.location?.protocol === 'https:' &&
    raw.startsWith('http://')
  ) {
    return `https://${raw.slice('http://'.length)}`;
  }

  return raw;
}
