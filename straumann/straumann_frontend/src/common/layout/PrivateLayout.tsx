import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
// import Footer from './private/Footer';
// import Header from './private/Header';
// import Menu from './private/Menu';
import { CustomModal } from '../components/modal/CustomModal';
import {
  modal_state_atom1,
  modal_state_atom10,
  modal_state_atom2,
  modal_state_atom3,
  modal_state_atom4,
  modal_state_atom5,
  modal_state_atom6,
  modal_state_atom7,
  modal_state_atom8,
  modal_state_atom9,
} from '../components/modal/state';
import useGoToNavigation from '../hooks/useGoToNavigation';
import { useModal } from '../hooks/useModal';
import { useResetData } from '../hooks/useResetData';
import { jwtInfo } from '../state';
import { authCheck } from '../utils/authCheck';
import Footer from './private/Footer';
import Header from './private/Header';
import Menu from './private/Menu';

const PrivateLayout = () => {
  const modalState1 = useAtomValue(modal_state_atom1);
  const modalState2 = useAtomValue(modal_state_atom2);
  const modalState3 = useAtomValue(modal_state_atom3);
  const modalState4 = useAtomValue(modal_state_atom4);
  const modalState5 = useAtomValue(modal_state_atom5);
  const modalState6 = useAtomValue(modal_state_atom6);
  const modalState7 = useAtomValue(modal_state_atom7);
  const modalState8 = useAtomValue(modal_state_atom8);
  const modalState9 = useAtomValue(modal_state_atom9);
  const modalState10 = useAtomValue(modal_state_atom10);
  const setJwt = useSetAtom(jwtInfo);

  const location = useLocation();

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { resetData } = useResetData();
  const authCheckResult = authCheck();

  const goLogin = () => {
    resetData();
    goToNavigation('login', {}, true);
  };

  useEffect(() => {
    if (authCheckResult === 1) {
      // showToast({
      //   string: '로그인 후 접근해주세요!',
      //   type: 1, // 0: success, 1: error
      // });
      goLogin();
    } else if (authCheckResult === 2) {
      // showToast({
      //   string: '잘못된 접근입니다.',
      //   type: 1, // 0: success, 1: error
      // });
      goLogin();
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
          closeAction: goLogin,
        });
        return;
      }
      setJwt(authCheckResult);
    }
  }, []);

  return (
    <>
      <CustomModal modalState={modalState1} />
      <CustomModal modalState={modalState2} />
      <CustomModal modalState={modalState3} />
      <CustomModal modalState={modalState4} />
      <CustomModal modalState={modalState5} />
      <CustomModal modalState={modalState6} />
      <CustomModal modalState={modalState7} />
      <CustomModal modalState={modalState8} />
      <CustomModal modalState={modalState9} />
      <CustomModal modalState={modalState10} />

      <div className='private_wrap'>
        <Menu />
        <div className='right_wrap'>
          <Header />
          <main>
            <div className='main_contents_sec'>
              <Outlet />
            </div>
            <Footer />
          </main>
        </div>
      </div>
    </>
  );
};

export default PrivateLayout;
