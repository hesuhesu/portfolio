import { Navigate, useLocation } from 'react-router-dom';
import { useDeviceType } from '../hooks/useDeviceType';

const CONTEXT_PATH = import.meta.env.VITE_URL_PATH ?? '';

const EXCEPTION_PATH_KEYWORDS = [
  'material-register',
  'dashboard',
  'account-management',
];

const DesktopMobileRedirectGuard = ({
  children,
}: {
  children: JSX.Element;
}) => {
  const device = useDeviceType();
  const { pathname, search } = useLocation();

  const isMobile = device === 'mobile' || device === 'tablet';
  const isMobilePath = pathname.startsWith(`${CONTEXT_PATH}/m/`);

  const isExceptionPath = EXCEPTION_PATH_KEYWORDS.some((keyword) =>
    pathname.includes(keyword),
  );

  /**
   * 예외 경로 처리
   * - 어떤 디바이스든 항상 일반 경로로 유지
   */
  if (isExceptionPath && isMobilePath) {
    const nextPath = pathname.replace(`${CONTEXT_PATH}/m`, CONTEXT_PATH || '/');
    return <Navigate to={`${nextPath}${search}`} replace />;
  }

  /**
   * 모바일 → 모바일 경로
   * (예외 경로는 제외)
   */
  if (isMobile && !isMobilePath && !isExceptionPath) {
    const nextPath = pathname.startsWith(CONTEXT_PATH)
      ? `${CONTEXT_PATH}/m${pathname.slice(CONTEXT_PATH.length)}`
      : `/m${pathname}`;

    return <Navigate to={`${nextPath}${search}`} replace />;
  }

  /**
   * 데스크탑 → 데스크탑 경로
   */
  if (!isMobile && isMobilePath) {
    const nextPath = pathname.replace(`${CONTEXT_PATH}/m`, CONTEXT_PATH || '/');
    return <Navigate to={`${nextPath}${search}`} replace />;
  }

  return children;
};

export default DesktopMobileRedirectGuard;
