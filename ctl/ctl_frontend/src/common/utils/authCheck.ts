import base64 from 'base-64';
import { GetMyFormMenuPermissions } from '../../interfaces/내정보';

import { ACCESS_TOKEN_KEY } from './authToken';

/**
 * JWT payload (ctl_accessToken decode 결과)
 * @see JwtTokenProvider — sub, role, identifyKey, name
 */
export interface JwtForm {
  /** loginId (JWT subject) */
  sub: string;
  /** MemberRole code — 1: USER, 2: ADMIN */
  role: string;
  identifyKey: string;
  /** member_info.name */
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

/** JWT payload 원문 — menuPermissions 등 확장 claim 파싱용 */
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

/**
 * JWT claim menuPermissions — 있으면 사용, 없으면 GET /api/my 로 보완
 */
export function parseJwtMenuPermissions(
  token: string,
): GetMyFormMenuPermissions[] | undefined {
  const decoded = decodeJwtPayload(token);
  const raw = decoded?.menuPermissions;
  if (!Array.isArray(raw)) return undefined;

  return raw.map((item) => {
    const row = item as Record<string, unknown>;
    return {
      menuId: Number(row.menuId ?? 0),
      menuName: String(row.menuName ?? ''),
      role: Number(row.role ?? 0),
    };
  });
}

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

/** 메뉴·팝업 표시용 — name 없으면 loginId(sub) fallback */
export const getJwtDisplayName = (jwt: JwtForm | null | undefined): string =>
  jwt?.name?.trim() || jwt?.sub || '';
