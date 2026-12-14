import { useAtom, useSetAtom } from 'jotai';
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from './private/Footer';
import Header from './private/Header';
import Menu from './private/Menu';
// import {
//   modal_state_atom1,
//   modal_state_atom2,
//   modal_state_atom3,
//   modal_state_atom4,
//   modal_state_atom5,
// } from '../components/modal/state';
// import { CustomModal } from '../components/modal/CustomModal';
import { useGetMyPage } from '../../../hooks/mypage/useGetMyPage';
import useGoToNavigation from '../../hooks/useGoToNavigation';
import { useModal } from '../../hooks/useModal';
import { useRole } from '../../hooks/useRole';
import { jwtInfo, siteInfo, siteListInfo } from '../../state';
import { authCheck } from '../../utils/authCheck';

const PrivateLayout = () => {
  // const modalState1 = useAtomValue(modal_state_atom1);
  // const modalState2 = useAtomValue(modal_state_atom2);
  // const modalState3 = useAtomValue(modal_state_atom3);
  // const modalState4 = useAtomValue(modal_state_atom4);
  // const modalState5 = useAtomValue(modal_state_atom5);
  const setJwt = useSetAtom(jwtInfo);
  const [site, setSite] = useAtom(siteInfo);
  const [siteList, setSiteList] = useAtom(siteListInfo);

  const location = useLocation();

  const { role } = useRole();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const authCheckResult = authCheck();

  const { data: getMyPage, refetch } = useGetMyPage();
  // const { data: getMyPageRoleList, refetch } = useGetMyPageRoleList();

  useEffect(() => {
    const storedSite = localStorage.getItem('site');

    // 역직렬화
    if (storedSite) {
      try {
        const parsedSite = JSON.parse(storedSite);
        setSite(parsedSite); // ✅ 객체 그대로 atom에 저장
      } catch (e) {
        localStorage.removeItem('site'); // 깨진 데이터 방어
      }
    }

    if (authCheckResult === 1) {
      // showToast({
      //   string: '로그인 후 접근해주세요!',
      //   type: 1, // 0: success, 1: error
      // });
      goToNavigation('landing', {}, true);
    } else if (authCheckResult === 2) {
      // showToast({
      //   string: '잘못된 접근입니다.',
      //   type: 1, // 0: success, 1: error
      // });
      goToNavigation('landing', {}, true);
    } else {
      if (authCheckResult?.exp < Date.now() / 1000) {
        // showToast({
        //   string: '토큰 만료! 재 로그인 해주세요.',
        //   type: 1, // 0: success, 1: error
        // });
        handleModal({
          isOpen: true,
          type: 'alert',
          title: '❗️토큰 만료',
          contents: '토큰 만료!\n재 로그인 해주세요.',
          closeAction: () => goToNavigation('landing', {}, true),
        });
        return;
      }
      // setJwt(authCheckResult?.sub);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [location.pathname, refetch]);

  useEffect(() => {
    if (getMyPage) {
      if (Number(getMyPage?.uid) === 99999999999) {
        goToNavigation('landing', {}, true);
        return;
      }
      setJwt(getMyPage);
      const nextList = getMyPage?.sites?.list ?? [];
      setSiteList(nextList);
      // 권한/팀 변경 후에도 localStorage site 가 오래되면 teamName 이 비어 요청팀에 null 이 저장됨
      if (site?.siteId != null) {
        const matched =
          nextList.find(
            (s) =>
              Number(s.siteId) === Number(site.siteId) &&
              (s.teamId != null || !!s.teamName),
          ) ??
          nextList.find((s) => Number(s.siteId) === Number(site.siteId));
        if (matched) {
          setSite(matched);
          localStorage.setItem('site', JSON.stringify(matched));
        }
      }
    }
  }, [getMyPage, setJwt, setSiteList, setSite, site?.siteId]);

  useEffect(() => {
    if (!site || siteList?.length === 0) return;
    if (
      role !== 2 &&
      siteList?.find((s) => s.siteId === site.siteId)?.status !== '2'
    ) {
      handleModal({
        isOpen: true,
        type: 'alert',
        title: '❗️접근 불가',
        contents: '현장에 대한 권한이 사라졌습니다.\n 마이페이지로 이동합니다.',
        closeAction: () => {
          setSite(null);
          localStorage.removeItem('site');
          goToNavigation('mypage', {}, true);
        },
      });
    }
  }, [site, siteList, role]);

  return (
    <>
      {/* <CustomModal modalState={modalState1} />
      <CustomModal modalState={modalState2} />
      <CustomModal modalState={modalState3} />
      <CustomModal modalState={modalState4} />
      <CustomModal modalState={modalState5} /> */}

      <div className='private_wrap'>
        <Menu />
        <div className='right_wrap'>
          <Header />
          <main>
            <Outlet />
            <Footer />
          </main>
        </div>
      </div>
    </>
  );
};

export default PrivateLayout;
