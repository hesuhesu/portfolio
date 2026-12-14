import { KNOWN_ROLES, URL, isNewStatisticsBlockedByUserId } from './envPolicy';
import { tryFranchiseRestrictedAccess } from './franchiseRouteBlocks';
import { buildDesktopRoutePrefixes } from './menuPrefixes';
import { pathMatchesPrefix } from './pathPrefix';

export function isDesktopPathAllowedForRole(
  pathname: string,
  role: string | undefined,
  franchiseIds?: string,
  userId?: string | number | null,
): boolean {
  if (!role) return true;
  // 토큰 role이 예상 밖이면 가드로 무한 리다이렉트 방지
  if (!KNOWN_ROLES.includes(role as (typeof KNOWN_ROLES)[number])) {
    return true;
  }

  const franchiseDecision = tryFranchiseRestrictedAccess(
    pathname,
    franchiseIds,
    [`${URL}/order`, `${URL}/customer`],
  );
  if (franchiseDecision !== null) return franchiseDecision;

  const prefixes = buildDesktopRoutePrefixes(role);
  const allowedByMenu = prefixes.some((p) => pathMatchesPrefix(pathname, p));
  if (!allowedByMenu) return false;
  // 신규 통계 직접 URL: 허용 userId 외에는 홈으로 보냄(BE 검증은 별도)
  if (isNewStatisticsBlockedByUserId(pathname, userId)) return false;
  return true;
}
