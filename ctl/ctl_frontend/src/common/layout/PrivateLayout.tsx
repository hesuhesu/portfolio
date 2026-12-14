import { lazy, Suspense, useEffect, useRef } from 'react';

import { MotionOutlet } from '../animation-kit';

// import Footer from './private/Footer';

// import Header from './private/Header';

// import Menu from './private/Menu';

import ScrollToTopButton from '../components/scroll-to-top/ScrollToTopButton';

import useGoToNavigation from '../hooks/useGoToNavigation';

import { useModal } from '../hooks/useModal';

import { authCheck } from '../utils/authCheck';
import { reissueAccessToken } from '../utils/authToken';

import Header from './private/Header';

import Menu from './private/Menu';

// import { Outlet } from 'react-router-dom';

import { useQueryClient } from '@tanstack/react-query';

import { GET_MY_QUERY_KEY } from '../../hooks/내정보/useGetMy';

import { useLocation } from 'react-router-dom';
import Footer from './private/Footer';

const PrivateLayout = () => {
  const location = useLocation();

  const queryClient = useQueryClient();

  const { handleModal } = useModal();

  const { goToNavigation } = useGoToNavigation();

  const authCheckResult = authCheck();

  useEffect(() => {
    const verifySession = async () => {
      if (authCheckResult === 1) {
        goToNavigation('login', {}, true);
        return;
      }
      if (authCheckResult === 2) {
        goToNavigation('login', {}, true);
        return;
      }
      if (!authCheckResult) {
        goToNavigation('login', {}, true);
        return;
      }

      // accessToken 만료 시 refresh 쿠키로 자동 재발급 시도
      if (authCheckResult.exp < Date.now() / 1000) {
        try {
          await reissueAccessToken();
          return;
        } catch {
          handleModal({
            isOpen: true,
            type: 'alert',
            title: '❗️토큰 만료',
            contents: '로그인 시간이 만료되었습니다.\n다시 로그인해 주세요.',
            closeAction: () => goToNavigation('login', {}, true),
          });
        }
      }
    };

    verifySession();
  }, []);

  // configUrl 방식은 ctl_backend GET /api/chatbot/embed-config + JWT 헤더 구현 후 사용
  // (상대경로 /api/... 는 Vite(2603)로 가서 404, credentials:include 는 JWT 인증과 무관)
  useEffect(() => {
    (window as any).ChatbotMon?.init({
      apiKey:
        '9014b9e8fcf140fa4e0e4d9c921e5ff334d7ad62853d88eca6d5e5639e350a8f',
      tenantId: 2,
      projectId: 2,
      title: 'AI 챗봇',

      /** apiBaseUrl -> 기본 값은 https://api.chatbotmon.com 이고 차후에 도메인 변경되면 수정 가능 */
      // apiBaseUrl: 'https://api.chatbotmon.com',

      // configUrl: '/api/chatbot/embed-config',
      // configFetchInit: { credentials: 'include' },

      /** 챗봇 가리기 -> 기본값 true */
      disabled: true,
      /** 챗봇 애니메이션 효과 가리기 -> 기본값 true */
      // enableAnimations: false

      /** 시작 좌표 지정 */
      // 기본값과 동일 (생략 가능)
      // position: { corner: 'bottom-right', x: '10', y: '80' },
      // 왼쪽 하단에서 20px, 80px 안쪽
      // position: { corner: 'bottom-left', x: '20', y: '80' },
      // 오른쪽 상단
      // position: { corner: 'top-right', x: '10', y: '20' },
      // 왼쪽 상단
      // position: { corner: 'top-left', x: '20', y: '20' },

      /** 문의하기 열람 -> 기본값 true */
      // showInquiry: false,
      /** FAQ 열람 -> 기본값 true */
      // showFaq: false,
    });
    return () => {
      (window as any).ChatbotMon?.destroy();
    };
  }, []);

  // 페이지 이동 시에만 getMy 재조회 — 최초·새로고침은 RequireAuth 단일 fetch

  const prevPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    if (prevPathnameRef.current === null) {
      prevPathnameRef.current = location.pathname;

      return;
    }

    if (prevPathnameRef.current === location.pathname) {
      return;
    }

    prevPathnameRef.current = location.pathname;

    queryClient.invalidateQueries({ queryKey: GET_MY_QUERY_KEY });
  }, [location.pathname, queryClient]);

  return (
    <>
      <div className='private_wrap'>
        <Menu />

        <div className='right_wrap'>
          <Header />

          <main>
            <div className='main_contents_sec'>
              <div className='maxw-1680px'>
                <MotionOutlet />
              </div>
            </div>
            <Footer />
          </main>
        </div>
      </div>

      <ScrollToTopButton />
    </>
  );
};

export default PrivateLayout;
