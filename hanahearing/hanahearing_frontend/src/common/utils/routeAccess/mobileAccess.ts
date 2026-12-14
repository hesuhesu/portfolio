import { KNOWN_ROLES, URL } from './envPolicy';
import { tryFranchiseRestrictedAccess } from './franchiseRouteBlocks';
import { pathMatchesPrefix } from './pathPrefix';

/**
 * MobileLayout 하위(/mobile/...)만 검사. 그 외 pathname은 true (이 레이아웃에 오지 않음).
 */
export function isMobilePrivatePathAllowed(
  pathname: string,
  role: string | undefined,
  franchiseIds?: string,
): boolean {
  if (!role) return true;
  if (!KNOWN_ROLES.includes(role as (typeof KNOWN_ROLES)[number])) {
    return true;
  }

  // 데스크톱과 동일: 공지 차단은 공지 경로만 막고, 주문 전용과 독립(직접 URL 대비).
  const franchiseDecision = tryFranchiseRestrictedAccess(
    pathname,
    franchiseIds,
    [`${URL}/mobile/order`, `${URL}/mobile/customer`],
  );
  if (franchiseDecision !== null) return franchiseDecision;

  const mobileRoot = `${URL}/mobile`;
  if (!pathMatchesPrefix(pathname, mobileRoot) && pathname !== mobileRoot) {
    return true;
  }

  if (role === '1') {
    return pathMatchesPrefix(pathname, `${URL}/mobile/order`);
  }

  return (
    pathMatchesPrefix(pathname, `${URL}/mobile/dashboard`) ||
    pathMatchesPrefix(pathname, `${URL}/mobile/customer`) ||
    pathMatchesPrefix(pathname, `${URL}/mobile/order`) ||
    pathMatchesPrefix(pathname, `${URL}/mobile/bill`)
  );
}
