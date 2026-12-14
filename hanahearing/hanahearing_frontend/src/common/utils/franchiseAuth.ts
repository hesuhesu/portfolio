import { jwtInfo } from '../state';
import type { Getter } from 'jotai';

/**
 * jwtInfo atom에서 사용하는 최소 형태의 JWT 타입.
 * 실제 JwtInfo 전체가 아니라 franchiseIds 문자열만 사용한다.
 */
export interface FranchiseJwtLike {
  franchiseIds?: string;
}

/**
 * JWT(claims) 객체에서 franchiseIds("2,44,42,...")를 숫자 배열로 파싱.
 * 파싱 실패 시 빈 배열 반환.
 */
export function parseFranchiseIdsFromJwt(
  jwt: FranchiseJwtLike | null | undefined,
): number[] {
  if (!jwt?.franchiseIds) return [];

  return jwt.franchiseIds
    .split(',')
    .map((raw) => Number(String(raw).trim()))
    .filter((n) => Number.isFinite(n));
}

/**
 * jotai Getter를 받아 jwtInfo atom에서 허용된 franchiseId 리스트를 가져온다.
 * - atom을 직접 주입하기보다는, 훅 내부(useFranchiseIdForFilter 등)에서 get 함수를 넘기는 패턴에 사용.
 */
export function getAllowedFranchiseIdsFromStore(get: Getter): number[] {
  try {
    const jwt = get(jwtInfo) as FranchiseJwtLike | null;
    return parseFranchiseIdsFromJwt(jwt);
  } catch {
    return [];
  }
}

/**
 * localStorage에 저장된 franchiseId가 JWT 상 허용된 id 목록에 포함되는지 검증.
 *
 * - jwt: jwtInfo atom에서 가져온 claims(또는 그와 동일한 형태)
 * - storageKey: localStorage 키 (기본 'franchiseId')
 * - extraAllowedIds: 토큰 외에 추가로 허용할 id(예: 서버에서 내려준 리스트 기준)를 주고 싶을 때 사용
 *
 * 반환값:
 * - 유효하면 해당 id(number)
 * - 유효하지 않거나 파싱 실패 시 null
 */
export function getValidStoredFranchiseId(options: {
  jwt: FranchiseJwtLike | null | undefined;
  storageKey: string;
  extraAllowedIds?: number[];
}): number | null {
  const { jwt, storageKey, extraAllowedIds } = options;

  let allowed = parseFranchiseIdsFromJwt(jwt);

  if (Array.isArray(extraAllowedIds) && extraAllowedIds.length > 0) {
    const merged = new Set<number>([...allowed, ...extraAllowedIds]);
    allowed = Array.from(merged);
  }

  if (!allowed.length) {
    return null;
  }

  // jwt 상에 9999가 포함된 경우: 본부처럼 모든 가맹점을 볼 수 있는 특수 권한으로 간주한다.
  // 이 때는 localStorage에 저장된 id가 허용 리스트에 포함되는지까지는 검증하지 않고,
  // 숫자로만 정상 파싱되면 그대로 허용한다.
  const hasGlobalAccess = allowed.includes(9999);

  let raw: string | null = null;
  try {
    raw = localStorage.getItem(storageKey);
  } catch {
    return null;
  }

  if (raw == null || raw === '') {
    return null;
  }

  const n = Number(raw);
  if (!Number.isFinite(n)) {
    return null;
  }

  if (hasGlobalAccess) {
    return n;
  }

  return allowed.includes(n) ? n : null;
}
