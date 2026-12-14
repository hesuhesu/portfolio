// hooks/useNavigationGuard.ts
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const useNavigationGuard = ({
  shouldBlock,
  onNavigateAttempt,
}: {
  shouldBlock: boolean;
  onNavigateAttempt: (nextUrl: string) => void;
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const originalPush = navigate;

    // 라우팅 함수 오버라이드 (window.navigate X)
    const patchNavigate = (to: any, options?: any) => {
      if (shouldBlock) {
        const nextUrl = typeof to === 'string' ? to : to.pathname;
        onNavigateAttempt(nextUrl);
      } else {
        originalPush(to, options);
      }
    };

    // 전역에서 사용할 수 있도록 window 객체에 덮어쓰기 (원하면 context로도 전달 가능)
    (window as any).navigateGuarded = patchNavigate;
  }, [navigate, shouldBlock, onNavigateAttempt]);
};
