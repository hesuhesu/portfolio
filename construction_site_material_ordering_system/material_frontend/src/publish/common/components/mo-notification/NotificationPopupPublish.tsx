interface NotificationPopupPublishProps {
  onClose?: () => void;
}

const NotificationPopupPublish = ({
  onClose,
}: NotificationPopupPublishProps) => {
  return (
    <>
      <div className='popup_wrap'>
        <div className='popup_contents'>
          <header className='popup_header'>
            <h3>알림</h3>
            <button className='modal_closed' onClick={onClose}>
              <img
                alt='closed icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed.svg`}
                className='closed button'
              />
            </button>
          </header>
          <main className='popup_main'>
            <ul className='alert_list'>
              {Array.from({ length: 16 }, (_, i) => (
                <li key={i}>
                  <div className='flex_row_between align_start g-8px mb-10px'>
                    <p>
                      요청하신 품목이 반려되었습니다. 카테고리123
                      품목품목품목품목품목품목품목품목품목품목품목품목품목품목품목품목
                    </p>
                    <button className='alert_closed'>
                      <img
                        alt='closed icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/list_closed_icon.svg`}
                        className='closed button mt-3px'
                      />
                    </button>
                  </div>
                  <div className='flex_row_between_center'>
                    <span className='date'>2025.10.13</span>
                    <button className='shortcut'>확인하기</button>
                  </div>
                </li>
              ))}
            </ul>
          </main>
        </div>
      </div>
    </>
  );
};

export default NotificationPopupPublish;
