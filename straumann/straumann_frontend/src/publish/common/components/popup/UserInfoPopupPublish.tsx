import TotalBtnPublish from '../button/TotalBtnPublish';

const UserInfoPopupPublish = ({ onClose }: { onClose?: () => void }) => {
  return (
    <>
      <div className='popup_wrap'>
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
              <b>홍길동</b>님 안녕하세요.
            </p>
            <div className='user_info_wrap'>
              <p className='user-id'>abcde1234</p>
              <p className='user-company'>지구소프트</p>
              <p className='user-phone'>010-1234-5678</p>
              <p className='user-email'>hongildong@gmail.com</p>
            </div>
            <div className='flex_end'>
              <TotalBtnPublish className='color1' btnText='비밀번호 변경' />
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default UserInfoPopupPublish;
