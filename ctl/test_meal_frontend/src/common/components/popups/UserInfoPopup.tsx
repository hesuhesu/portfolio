import { useAtomValue } from 'jotai';
import { useModal } from '../../hooks/useModal';
import PasswordChangeModal from '../../mod/PasswordChangeModal';
import { jwtInfo } from '../../state';
import { getJwtDisplayName } from '../../utils/authCheck';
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
                src={`${import.meta.env.VITE_BASE_URL}/assets/icons/modal_closed.svg`}
                className='closed button'
              />
            </button>
          </header>
          <main className='popup_main'>
            <p className='user_name'>
              <b>{getJwtDisplayName(jwt)}</b>님 안녕하세요.
            </p>
            <div className='user_info_wrap'>
              <p className='user-id'>{jwt?.sub ?? '-'}</p>
            </div>
            <div className='flex_end'>
              {jwt?.role !== '2' && (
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
