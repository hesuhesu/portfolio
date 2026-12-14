import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Spinner from '../components/spinner/Spinner';
import useGoToNavigation from '../hooks/useGoToNavigation';
import { useModal } from '../hooks/useModal';
import { useResetData } from '../hooks/useResetData';
import { isLoading_atom } from '../state';

export default function PublicLayout() {
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  const isLoading = useAtomValue(isLoading_atom);
  // const modalState1 = useAtomValue(modal_state_atom1);
  // const modalState2 = useAtomValue(modal_state_atom2);
  // const modalState3 = useAtomValue(modal_state_atom3);
  // const modalState4 = useAtomValue(modal_state_atom4);
  // const modalState5 = useAtomValue(modal_state_atom5);

  const { resetData } = useResetData();

  useEffect(() => {
    if (localStorage.getItem('flagHealthCheck') === 'Y') {
      handleModal({
        isOpen: true,
        type: 'alert',
        title: '보안 조치 안내',
        contents:
          '보안 조치를 위해 문진표를 방문한 후 이용이 제한됩니다.\n1. 동시에 탭을 켜놓고 새로고침 했을 경우\n2. 탭을 닫았다 다시 home 혹은 login 창으로 방문했을 경우',
        closeAction: () => {
          localStorage.removeItem('flagHealthCheck');
          localStorage.removeItem('autoLogin');
          localStorage.removeItem('authId');
          localStorage.removeItem('authPw');
          resetData();
        },
      });
      return;
    }
  }, []);

  const handleGoToLogin = () => goToNavigation('login', {}, false);

  return (
    <>
      {isLoading && <Spinner fullscreen />}

      {/* <CustomModal modalState={modalState1} />
      <CustomModal modalState={modalState2} />
      <CustomModal modalState={modalState3} />
      <CustomModal modalState={modalState4} />
      <CustomModal modalState={modalState5} /> */}
      <div className='intro_page_wrap'>
        <div className='intro_contents_sec'>
          <div className='logo_wrap pointer' onClick={handleGoToLogin}>
            <img
              alt='logo'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo.svg`}
              className='intro_logo_img'
            />
            <span>학교 보건 기록 시스템</span>
          </div>
          <Outlet />
        </div>
        <div className='customer_info_wrap'>
          <span>고객센터</span>
          <span>1004bangnet@naver.com</span>
          <span>070-7725-1007 </span>
        </div>
      </div>
    </>
  );
}
