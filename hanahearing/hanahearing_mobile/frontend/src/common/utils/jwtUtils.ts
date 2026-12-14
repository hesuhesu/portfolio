/** JWT payload에서 앱코드(code) 추출 — 클라이언트는 검증 없이 읽기만 */

interface MobileJwtPayload {
  sub?: string;
  claims?: { code?: string };
}

/** accessToken JWT에서 앱코드 추출 */
export function getCodeFromAccessToken(accessToken: string): string | null {
  try {
    const segment = accessToken.split('.')[1];
    if (!segment) return null;

    const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(normalized)) as MobileJwtPayload;
    const code = payload.claims?.code ?? payload.sub;
    return code && code.length > 0 ? code : null;
  } catch {
    return null;
  }
}
