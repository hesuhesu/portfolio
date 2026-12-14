import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../state';
import useGoToNavigation from '../hooks/useGoNavigation';
import {
  getMobileDefaultHomePathForRole,
  isMobilePrivatePathAllowed,
} from '../utils/routeAccess';

type Props = { children: React.ReactNode };

export function MobileRouteGuard({ children }: Props) {
  const jwt = useAtomValue(jwtInfo);
  const location = useLocation();
  const { goToNavigation } = useGoToNavigation();

  useEffect(() => {
    if (!jwt?.role) return;
    if (
      isMobilePrivatePathAllowed(location.pathname, jwt.role, jwt.franchiseIds)
    ) {
      return;
    }
    goToNavigation(
      getMobileDefaultHomePathForRole(jwt.role, jwt.franchiseIds),
      {},
      true,
    );
  }, [jwt?.role, jwt?.franchiseIds, location.pathname, goToNavigation]);

  return <>{children}</>;
}
