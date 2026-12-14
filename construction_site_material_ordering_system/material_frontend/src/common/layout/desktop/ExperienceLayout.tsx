import { useAtom, useSetAtom } from 'jotai';
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import {
  getExperienceDemoSiteRow,
  isExperienceDemoMode,
  rehydrateExperienceDemoAtoms,
} from '../../experience/prepareExperienceDemoSession';
import { useGetMyPage } from '../../../hooks/mypage/useGetMyPage';
import useGoToNavigation from '../../hooks/useGoToNavigation';
import { useModal } from '../../hooks/useModal';
import { useRole } from '../../hooks/useRole';
import { jwtInfo, siteInfo, siteListInfo } from '../../state';
import { authCheck } from '../../utils/authCheck';
import Footer from './private/Footer';
import Header from './private/Header';
import Menu from './private/Menu';

const ExperienceLayout = () => {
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
  const isExpDemo = isExperienceDemoMode();

  const { data: getMyPage, refetch } = useGetMyPage({ enabled: !isExpDemo });
  // const { data: getMyPageRoleList, refetch } = useGetMyPageRoleList();

  useEffect(() => {
    /** 체험 데모: 실서비스 현장(site)이 atom에 남지 않도록 데모 현장으로 고정 */
    if (isExpDemo) {
      rehydrateExperienceDemoAtoms();
      setSite(getExperienceDemoSiteRow());
      return;
    }

    const storedSite = localStorage.getItem('site');
    if (storedSite) {
      try {
        const parsedSite = JSON.parse(storedSite);
        setSite(parsedSite);
      } catch {
        localStorage.removeItem('site');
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
    if (isExpDemo) return;
    refetch();
  }, [location.pathname, refetch, isExpDemo]);

  useEffect(() => {
    if (isExpDemo) return;
    if (getMyPage) {
      setJwt(getMyPage);
      setSiteList(getMyPage?.sites?.list ?? []);
      setSite(getMyPage?.sites?.list ? getMyPage.sites.list[0] : null);
    }
  }, [getMyPage, setJwt, setSiteList, setSite, isExpDemo]);

  useEffect(() => {
    if (isExpDemo) return;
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
  }, [site, siteList, role, isExpDemo]);

  return (
    <>
      <div className='private_wrap'>
        <Menu experience={true} />
        <div className='right_wrap'>
          <Header experience={true} />
          <main>
            <Outlet />
            <Footer />
          </main>
        </div>
      </div>
    </>
  );
};

export default ExperienceLayout;
