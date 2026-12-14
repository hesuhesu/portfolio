import React, { useState } from 'react';
import TotalBtnPublish from '../button/TotalBtnPublish';

const BasicModal2Publish = ({
  modalText,
  onConfirm,
}: {
  modalText?: string;
  onConfirm?: () => void;
}) => {
  const [isOpen, setIsOpen] = useState(true);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
    handleClose();
  };

  if (!isOpen) return null;
  return (
    <>
      <div className='modal_wrap modal2'>
        <div className='modal_contents w-400px'>
          <div className='modal_header'>
            <h3>확인</h3>
            <button className='modal_closed' onClick={handleClose}>
              <img
                alt='closed icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon.svg`}
                className='intro_logo_img'
              />
            </button>
          </div>
          {/* <p className="modal_text">{modalText}</p> */}
          <div className='modal_text_wrap'>
            <p className='modal_text'>
              천사일지에 가입할 수 없는 계정입니다.
              <br />
              <span className='point'>고객센터</span>로 문의해주세요.
              <br />
              <br />
              1004bangnet@naver.com
              <br />
              T.070-7725-1007
            </p>
            {/* <p className="modal_text">
              1004bangnet@naver.com
              <br />
              T.070-7725-1007
            </p> */}
          </div>

          <TotalBtnPublish btnText='확인' onClick={handleConfirm} />
        </div>
      </div>
    </>
  );
};

export default BasicModal2Publish;
