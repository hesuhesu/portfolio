import React, { ReactNode, useState } from 'react';
import TotalBtnPublish from '../button/TotalBtnPublish';

const BasicModalPublish = ({
  modalClass,
  modalText,
  onConfirm,
  showOneBtn = true,
  showTwoBtns = false,
  TwoBtnsText1,
  TwoBtnsText2,
}: {
  modalClass?: string;
  modalText?: string | ReactNode;
  onConfirm?: () => void;
  showOneBtn?: boolean;
  showTwoBtns?: boolean;
  TwoBtnsText1?: string;
  TwoBtnsText2?: string;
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
      <div className='modal_wrap'>
        <div className={`modal_contents ${modalClass}`}>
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
          <p className='modal_text'>{modalText}</p>
          {showOneBtn && (
            <TotalBtnPublish btnText='확인' onClick={handleConfirm} />
          )}

          {showTwoBtns && (
            <div className='modal_bottom_btns_wrap'>
              <TotalBtnPublish
                btnText={TwoBtnsText1 || '취소'}
                className='line'
                onClick={handleClose}
              />
              <TotalBtnPublish
                btnText={TwoBtnsText2 || '확인'}
                className='color1'
                onClick={handleConfirm}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default BasicModalPublish;
