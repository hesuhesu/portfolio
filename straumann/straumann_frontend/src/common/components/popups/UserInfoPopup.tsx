import { useAtomValue } from 'jotai';
import { useModal } from '../../hooks/useModal';
import PasswordChangeModal from '../../mod/PasswordChangeModal';
import { jwtInfo } from '../../state';
import { formatPhoneNumber } from '../../utils/formatPhoneNumber';
import {
  getRoleLabel,
  isInternalUser,
  isManager,
  isSalesStaff,
  isVendor,
} from '../../utils/role';
import TotalBtn from '../button/TotalBtn';

const UserInfoPopup = ({ onClose }: { onClose?: () => void }) => {
  const jwt = useAtomValue(jwtInfo);

  const { handleModal } = useModal();

  const handlePasswordChange = () => {
    handleModal({
      isOpen: true,
      title: '비밀번호 변경',
      className: 'w-370px',
      contents: <PasswordChangeModal depth={1} />,
      type: '',
      depth: 1,
    });
  };
  return (
    <>
      <div className='popup_wrap z-index-999'>
        <div className='popup_contents'>
          <header className='popup_header'>
            <button className='modal_closed' onClick={onClose}>
              <img
                alt='closed icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed.svg`}
                className='closed button'
              />
            </button>
          </header>
          <main className='popup_main'>
            <p className='user_name'>
              <b>
                {isManager(jwt?.role) ? getRoleLabel(jwt?.role) : jwt?.name}
              </b>
              님 안녕하세요.
            </p>
            <div className='user_info_wrap'>
              <p className='user-id'>
                {isManager(jwt?.role) ? 'admin' : jwt?.sub}
              </p>
              <p className='user-company'>
                {isInternalUser(jwt?.role) ? '스트라우만' : jwt?.name}
              </p>
              {isSalesStaff(jwt?.role) && (
                <p className='user-company'>{getRoleLabel(jwt?.role)}</p>
              )}
              {isVendor(jwt?.role) && (
                <>
                  <p className='user-phone'>
                    {jwt?.contact ? formatPhoneNumber(jwt.contact) : '-'}
                  </p>
                  <p className='user-email'>{jwt?.uemail}</p>
                </>
              )}
            </div>
            <div className='flex_end'>
              {!isManager(jwt?.role) && (
                <TotalBtn
                  className='color1'
                  btnText='비밀번호 변경'
                  onClick={handlePasswordChange}
                />
              )}
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default UserInfoPopup;
