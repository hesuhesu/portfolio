import { useEffect, useLayoutEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { jwtInfo, printAuthorityListInfo } from '../state';
import { useAtom, useSetAtom } from 'jotai';
import { Header } from './Header';
import { Menu } from './Menu';
import { useGetPageInfo } from '../hooks/useGetPageInfo';
import { authCheck } from '../utils/authCheck';
import { hasRefreshCredential } from '../utils/authTokenRefresh';
import Footer from './Footer';
import { useAuthReissue } from '../hooks/useAuthReissue';
import useGoToNavigation from '../hooks/useGoNavigation';
import { HqHeader } from './HqHeader';
import Toast from '../component/toast/Toast';
import Drawer from '../component/Drawer/Drawer';
import { TermsChecker } from '../component/terms/TermsChecker';
import { PostLoginModalGate } from '../component/survey/PostLoginModalGate';
import { RoleBasedRouteGuard } from './RoleBasedRouteGuard';

export default function PrivateLayout() {
  const location = useLocation();
  const authCheckResult = authCheck();
  const [jwt, setJwt] = useAtom(jwtInfo);
  const setPrintAuthorityList = useSetAtom(printAuthorityListInfo);
  const pageInfo = useGetPageInfo(location.pathname);
  const { mutate: authReissue } = useAuthReissue();
  const { goToNavigation } = useGoToNavigation();

  const [isAlarm, setIsAlarm] = useState(0);
  const [showDrawer, setShowDrawer] = useState(true);

  useEffect(() => {
    if (authCheckResult === 1) {
      setJwt(null);
      localStorage.removeItem('hanahearing_accessToken');
      goToNavigation(
        'login',
        {
          modal: {
            title: '오류',
            contents: '로그인이 되지 않은 사용자입니다.',
            type: 'error',
          },
        },
        true,
      );
      return;
    } else if (authCheckResult === 2) {
      setJwt(null);
      localStorage.removeItem('hanahearing_accessToken');
      goToNavigation(
        'login',
        {
          modal: {
            title: '오류',
            contents: '잘못된 접근입니다. 임의로 조작되었습니다.',
            type: 'error',
          },
        },
        true,
      );
      return;
    } else {
      if (authCheckResult?.exp < Date.now() / 1000) {
        if (!hasRefreshCredential()) {
          setJwt(null);
          localStorage.removeItem('hanahearing_accessToken');
          goToNavigation(
            'login',
            {
              modal: {
                title: '오류',
                contents:
                  '로그인 유효시간이 만료되었습니다. 다시 로그인 해주세요.',
                type: 'error',
              },
            },
            true,
          );
          return;
        }
        setJwt(authCheckResult?.claims);
        setPrintAuthorityList(authCheckResult?.printAuthorityList || []);
        authReissue(undefined, {
          onSuccess: () => {
            setJwt(authCheckResult?.claims);
            setPrintAuthorityList(authCheckResult?.printAuthorityList || []);
          },
        });
        return;
      }
      setJwt(authCheckResult?.claims);
      setPrintAuthorityList(authCheckResult?.printAuthorityList || []);
    }
  }, []);

  useEffect(() => {
    // 시도 1: window 스크롤
    window.scrollTo(0, 0);

    // 시도 2: 내부 스크롤 (예: .content_body)
    const contentBody = document.querySelector('.content_body');
    if (contentBody) {
      contentBody.scrollTop = 0;
    }

    // 시도 3: 더 바깥쪽 스크롤 (예: .content_wrapper)
    const contentWrapper = document.querySelector('.content_wrapper');
    if (contentWrapper) {
      contentWrapper.scrollTop = 0;
    }
  }, [location.pathname]);

  return (
    <>
      <Toast setIsAlarm={setIsAlarm} />
      {jwt && <TermsChecker />}
      {jwt && <PostLoginModalGate />}
      <div className="page_wrapper">
        <div className="menu_hover_zone">
          <div className="gnb_side_item" />
        </div>
        <div className="menu_container">
          {jwt?.role === '1' ? (
            <Link
              to={'order/search'}
              className="menu_logo_container type2"
            ></Link>
          ) : jwt?.role === '4' ? (
            <Link
              to={'order/search'}
              className="menu_logo_container type3"
            ></Link>
          ) : (
            <Link to={'dashboard'} className="menu_logo_container"></Link>
          )}
          {jwt?.role === '4' && (jwt?.manufacturerNames || jwt?.name) && (
            <div className="mf_text">
              {jwt?.manufacturerNames
                ? jwt.manufacturerNames
                    .split(',')
                    .map((name, idx) => <div key={idx}>{name.trim()}</div>)
                : jwt?.name}
            </div>
          )}
          <Menu />
        </div>
        <div className="content_container">
          {jwt?.role === '1' ? (
            <HqHeader
              location={jwt?.role !== '1' && jwt?.role !== '4' && location}
              breadcrumb={true}
              b_title={pageInfo.b_title}
              b_text1={pageInfo.b_text1}
              b_text2={pageInfo.b_text2}
              b_text3={pageInfo.b_text3}
              isAlarm={isAlarm}
              setIsAlarm={setIsAlarm}
              showDrawer={showDrawer}
              setShowDrawer={setShowDrawer}
            />
          ) : (
            <Header
              location={jwt?.role !== '1' && jwt?.role !== '4' && location}
              breadcrumb={true}
              b_title={pageInfo.b_title}
              b_text1={pageInfo.b_text1}
              b_text2={pageInfo.b_text2}
              b_text3={pageInfo.b_text3}
              isAlarm={isAlarm}
              setIsAlarm={setIsAlarm}
              showDrawer={showDrawer}
              setShowDrawer={setShowDrawer}
            />
          )}

          <div className="content_wrapper">
            <div
              className={jwt?.role === '1' ? 'content_body' : 'content_body_2'}
            >
              <Drawer showDrawer={showDrawer} />
              <RoleBasedRouteGuard>
                <Outlet />
              </RoleBasedRouteGuard>
            </div>

            <Footer />
            {/*{jwt?.role !== '1' && <Footer />}*/}
          </div>
        </div>
      </div>
    </>
  );
}
