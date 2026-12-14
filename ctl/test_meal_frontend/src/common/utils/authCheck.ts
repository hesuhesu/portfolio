import base64 from 'base-64';

/**
 * JWT payload (localStorage accessToken decode 결과)
 */
export interface JwtForm {
  sub: string;
  role: string;
  identifyKey: string;
  name: string;
  iat: number;
  exp: number;
}

function normalizeJwtPayload(decoded: Record<string, unknown>): JwtForm {
  return {
    sub: String(decoded.sub ?? ''),
    role: String(decoded.role ?? ''),
    identifyKey: String(decoded.identifyKey ?? ''),
    name: String(decoded.name ?? ''),
    iat: Number(decoded.iat ?? 0),
    exp: Number(decoded.exp ?? 0),
  };
}

export function parseJwtToken(token: string): JwtForm | null {
  const decoded = decodeJwtPayload(token);
  if (!decoded?.exp) {
    return null;
  }

  return normalizeJwtPayload(decoded);
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const payload = token.split('.')[1];
    if (!payload) {
      return null;
    }
    const decodedPayload = payload.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(
      decodeURIComponent(escape(base64.decode(decodedPayload))),
    ) as Record<string, unknown>;
  } catch {
    return null;
  }
}

/** ACCESS_TOKEN_KEY는 frontend-kit.ps1에서 프로젝트 prefix로 치환됨 */
export const ACCESS_TOKEN_KEY = 'test_meal_accessToken';

export function authCheck(): 1 | 2 | JwtForm | undefined {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY);
  if (!token) {
    return 1;
  }

  try {
    const jwt = parseJwtToken(token);
    if (!jwt) {
      localStorage.removeItem(ACCESS_TOKEN_KEY);
      return 2;
    }
    return jwt;
  } catch (error) {
    console.error('[authCheck error]', error);
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    return;
  }
}

export const getJwtDisplayName = (jwt: JwtForm | null | undefined): string =>
  jwt?.name?.trim() || jwt?.sub || '';
