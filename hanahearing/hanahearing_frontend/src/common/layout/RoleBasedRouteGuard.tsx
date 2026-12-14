import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../state';
import useGoToNavigation from '../hooks/useGoNavigation';
import {
  getDefaultHomePathForRole,
  isDesktopPathAllowedForRole,
  isNewStatisticsBlockedByUserId,
} from '../utils/routeAccess';

type Props = { children: React.ReactNode };

/**
 * jwt 준비 후 pathname이 menuList 기준 허용 목록에 없으면 기본 홈으로 replace 이동.
 * 단, 신규 통계 권한이 없는 사용자는 기존 통계(구)로 보낸다.
 */
export function RoleBasedRouteGuard({ children }: Props) {
  const jwt = useAtomValue(jwtInfo);
  const location = useLocation();
  const { goToNavigation } = useGoToNavigation();

  useEffect(() => {
    if (!jwt?.role) return;
    if (
      isDesktopPathAllowedForRole(
        location.pathname,
        jwt.role,
        jwt.franchiseIds,
        jwt.userId,
      )
    ) {
      return;
    }
    // 신규 통계 접근 차단 → 기존 통계(구)로 리다이렉트
    if (isNewStatisticsBlockedByUserId(location.pathname, jwt.userId)) {
      goToNavigation('statistics/sales_revenue/tab1', {}, true);
      return;
    }
    goToNavigation(
      getDefaultHomePathForRole(jwt.role, jwt.franchiseIds),
      {},
      true,
    );
  }, [
    jwt?.role,
    jwt?.franchiseIds,
    jwt?.userId,
    location.pathname,
    goToNavigation,
  ]);

  return <>{children}</>;
}
