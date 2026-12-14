import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { CustomModal } from '../components/modal/CustomModal';
import {
  modal_state_atom1,
  modal_state_atom2,
  modal_state_atom3,
  modal_state_atom4,
  modal_state_atom5,
} from '../components/modal/state';
import { useFullscreen } from '../hooks/useFullScreen';
import useGoToNavigation from '../hooks/useGoToNavigation';
import { useModal } from '../hooks/useModal';
import { kioJwtInfo, kioSchoolInfo } from '../state';
import { authCheck } from '../utils/authCheck';
import KioSideBar from './kio/KioSideBar';
import { usePostAuthReissue } from '../../hooks/auth/usePostAuthReissue';

const KioLayout = () => {
  const [kioJwt, setKioJwt] = useAtom(kioJwtInfo);
  const setKioSchool = useSetAtom(kioSchoolInfo);
  const location = useLocation();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const modalState1 = useAtomValue(modal_state_atom1);
  const modalState2 = useAtomValue(modal_state_atom2);
  const modalState3 = useAtomValue(modal_state_atom3);
  const modalState4 = useAtomValue(modal_state_atom4);
  const modalState5 = useAtomValue(modal_state_atom5);
  const authCheckResult = authCheck('kio');

  const { isFullscreen, enterFullscreen, exitFullscreen } = useFullscreen();

  const { mutate: postAuthReissue } = usePostAuthReissue(true);

  // const { setCommCodeByCategory } = useSetCommCodeInfo();

  // API에서 데이터 받아오고
  // const { data: getCommCode } = useGetCommcode(null);

  // // 카테고리별로 분리 저장
  // setCommCodeByCategory(getCommCode);

  useEffect(() => {
    if (authCheckResult === 1) {
      // showToast({
      //   string: '로그인 후 접근해주세요!',
      //   type: 1, // 0: success, 1: error
      // });
      goToNavigation('kio', {}, true);
    } else if (authCheckResult === 2) {
      // showToast({
      //   string: '잘못된 접근입니다.',
      //   type: 1, // 0: success, 1: error
      // });
      goToNavigation('kio', {}, true);
    } else {
      // if (authCheckResult?.exp < Date.now() / 1000) {
      //   goToNavigation('kio', {}, true);
      // handleModal({
      //   isOpen: true,
      //   type: 'alert',
      //   contents: '토큰 만료! 재 로그인 해주세요.',
      //   closeAction: () => goToNavigation('kio', {}, true),
      // });
      //   return;
      // }
      setKioJwt(authCheckResult?.claims);
      // console.log(
      //   'authCheckResult',
      //   authCheckResult?.claims?.schoolList?.find(
      //     (school: any) => school.oid === localStorage.getItem('kio_schoolOid'),
      //   ) ?? null,
      //   authCheckResult?.claims,
      // );
      setKioSchool(
        authCheckResult?.claims?.schoolList?.find(
          (school: any) => school.oid === localStorage.getItem('kio_schoolOid'),
        ) ?? null,
      );
    }
  }, []);

  useEffect(() => {
    const hasAuth =
      localStorage.getItem('kio_angel_accessToken') &&
      localStorage.getItem('kio_schoolOid');
    if (!hasAuth) goToNavigation('kio', {}, true);
  }, [location.pathname]);

  const handleLogout = () => {
    handleModal({
      isOpen: true,
      type: 'select',
      title: '알림',
      contents: '로그아웃 하시겠습니까?',
      callback: () => {
        localStorage.removeItem('kio_angel_accessToken');
        localStorage.removeItem('kio_authId');
        localStorage.removeItem('kio_authPw');
        localStorage.removeItem('kio_autoLogin');
        localStorage.removeItem('kio_schoolOid');
        localStorage.removeItem('autoLogin');
        setKioJwt(null);
        setKioSchool(null);
        goToNavigation('kio', {}, false);
      },
    });
  };

  const layoutRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={layoutRef}
      style={{ backgroundColor: isFullscreen ? '#fff' : undefined }}
    >
      <CustomModal modalState={modalState1} />
      <CustomModal modalState={modalState2} />
      <CustomModal modalState={modalState3} />
      <CustomModal modalState={modalState4} />
      <CustomModal modalState={modalState5} />

      <div
        style={{
          position: 'fixed',
          top: '10px',
          right: '20px',
          zIndex: 1000,
        }}
      >
        {localStorage.getItem('kio_angel_accessToken') && (
          <div
            className='bold'
            style={{ display: 'flex', alignItems: 'center' }}
          >
            {/* <span>{kioJwt?.name}님 환영합니다!</span> */}
            <button
              className='logout-btn ml-10px color-18afba'
              onClick={handleLogout}
            >
              로그아웃
            </button>
          </div>
        )}
      </div>

      <div className='healthcheck_wrap no-drag'>
        {location.pathname.includes('kio/') && (
          <KioSideBar
            isFullscreen={isFullscreen}
            onToggleFullscreen={() => {
              isFullscreen
                ? exitFullscreen()
                : enterFullscreen(layoutRef.current);
            }}
          />
        )}
        <Outlet />
      </div>
    </div>
  );
};

export default KioLayout;
