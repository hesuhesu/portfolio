import { Outlet, useLocation } from 'react-router-dom';
import Menu from './Menu';
import Header from './Header';
import { authCheck } from '../utils/authCheck';
import { useEffect } from 'react';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { gymInfo, jwtInfo, showToastAtom } from '../state';
import {
  modal_state_atom1,
  modal_state_atom2,
  modal_state_atom3,
  modal_state_atom4,
  modal_state_atom5,
} from '../components/modal/state';
import { CustomModal } from '../components/modal/CustomModal';
import useGoToNavigation from '../hooks/useGoToNavigation';
import AdminMenu from './AdminMenu';
import AdminHeader from './AdminHeader';
import { useQueryClient } from '@tanstack/react-query';

const PrivateLayout = () => {
  const location = useLocation();
  const { goToNavigation } = useGoToNavigation();
  const showToast = useSetAtom(showToastAtom);
  const modalState1 = useAtomValue(modal_state_atom1);
  const modalState2 = useAtomValue(modal_state_atom2);
  const modalState3 = useAtomValue(modal_state_atom3);
  const modalState4 = useAtomValue(modal_state_atom4);
  const modalState5 = useAtomValue(modal_state_atom5);
  const authCheckResult = authCheck();
  const [jwt, setJwt] = useAtom(jwtInfo);
  const [, setGym] = useAtom(gymInfo);

  useEffect(() => {
    if (authCheckResult === 1) {
      showToast({
        string: '로그인 후 접근해주세요!',
        type: 1, // 0: success, 1: error
      });
      goToNavigation('intro', {}, true);
    } else if (authCheckResult === 2) {
      showToast({
        string: '잘못된 접근입니다.',
        type: 1, // 0: success, 1: error
      });
      goToNavigation('intro', {}, true);
    } else {
      if (authCheckResult?.exp < Date.now() / 1000) {
        showToast({
          string: '토큰 만료! 재 로그인 해주세요.',
          type: 1, // 0: success, 1: error
        });
        goToNavigation('intro', {}, true);
        return;
      }
      if (authCheckResult?.auth === 'ROLE_G_MASTER') {
        setJwt(authCheckResult);
        const stored = localStorage.getItem('t-nectGym');
        const gym = JSON.parse(stored);
        setGym(gym);
      }
      else if (authCheckResult?.auth === 'ROLE_MANAGER') {
        setJwt({...authCheckResult, sub: localStorage.getItem('t-nectMaster')});
        localStorage.setItem('t-nectAdm', authCheckResult.sub);
      }
    }
  }, []);

  return (
    <>
      <CustomModal modalState={modalState1} />
      <CustomModal modalState={modalState2} />
      <CustomModal modalState={modalState3} />
      <CustomModal modalState={modalState4} />
      <CustomModal modalState={modalState5} />

      <div id="page_container" className="bootstrap_wrapper">
        {jwt?.auth === 'ROLE_MANAGER' && <AdminMenu location={location} />}
        {jwt?.auth === 'ROLE_G_MASTER' && <Menu location={location} />}
        <div id="main-container" className="main-container">
          {jwt?.auth === 'ROLE_G_MASTER' && <Header location={location} />}
          {jwt?.auth === 'ROLE_MANAGER' && <AdminHeader location={location}/>}
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default PrivateLayout;
