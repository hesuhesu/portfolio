import { Outlet } from 'react-router-dom';
import { isLoading_atom } from '../state';
import { useAtomValue } from 'jotai';
import Spinner from '../component/Spinner';
import { CustomModal } from '../component/modal/CustomModal';
import {
  modal_state_atom1,
  modal_state_atom2,
  modal_state_atom3,
  modal_state_atom4,
  modal_state_atom5,
} from '../component/modal/state';
import IosPwaBanner, { AosPwaBanner, usePwa } from '../hooks/usePwa';
import { useState } from 'react';

export default function PublicLayout() {
  const { deviceType, isRunningAsPwa, promptInstall, userAgent } = usePwa();
  const isDev = !window.location.origin?.includes('anos');

  const isLoading = useAtomValue(isLoading_atom);
  const modalState1 = useAtomValue(modal_state_atom1);
  const modalState2 = useAtomValue(modal_state_atom2);
  const modalState3 = useAtomValue(modal_state_atom3);
  const modalState4 = useAtomValue(modal_state_atom4);
  const modalState5 = useAtomValue(modal_state_atom5);

  const [showPwaBanner, setShowPwaBanner] = useState(true);
  const closePwaBanner = () => setShowPwaBanner(false);

  if (
    !isDev &&
    !isRunningAsPwa &&
    (deviceType === 'aos' || deviceType === 'aos-tablet')
  ) {
    return (
      <>
        <div className="pwa_install_wrapper">
          <div className="login_logo" />
          <div className="pwa_install_message pwa-banner">
            <p className="pwa_install_message_title">앱 설치 후 이용해주세요</p>
            <p className="pwa_install_message_desc">
              브라우저에서는 서비스를 이용할 수 없습니다.
              <br />
              하단의 설치하기 버튼을 눌러 앱을 설치해주세요.
            </p>
          </div>
        </div>
        <AosPwaBanner onInstall={promptInstall} onClose={closePwaBanner} />;
      </>
    );
  } else if (!isDev && !isRunningAsPwa && deviceType.includes('ios')) {
    const isSafari = deviceType === 'ios-safari';

    return (
      <>
        <div className="pwa_install_wrapper pwa_install_wrapper--ios">
          <div className="login_logo" />
          <div className="pwa_install_message pwa-banner">
            <p className="pwa_install_message_title">앱 설치 후 이용해주세요</p>
            {isSafari && (
              <p className="pwa_install_message_desc">
                브라우저에서는 서비스를 이용할 수 없습니다.
                <br />
                하단 안내에 따라 앱을 설치해주세요.
              </p>
            )}
            {!isSafari && (
              <p className="pwa_install_message_desc">
                사파리(Safari) 브라우저 외에서는 앱을 설치할 수 없습니다.
                <br />
                사파리 브라우저에서 앱을 설치해주세요.
              </p>
            )}
          </div>
        </div>
        {isSafari && <IosPwaBanner onClose={closePwaBanner} />}
      </>
    );
  } else {
    return (
      <>
        {isLoading && <Spinner />}

        <CustomModal modalState={modalState1} />
        <CustomModal modalState={modalState2} />
        <CustomModal modalState={modalState3} />
        <CustomModal modalState={modalState4} />
        <CustomModal modalState={modalState5} />

        {isLoading && <Spinner />}

        <Outlet />
      </>
    );
  }
}
