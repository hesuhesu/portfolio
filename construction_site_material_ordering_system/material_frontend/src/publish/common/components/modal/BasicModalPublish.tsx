import { useEffect, useState, type ReactNode } from 'react';
import ModalBtnPublish from '../button/ModalBtnPublish';

const BasicModalPublish = ({
  modalClass,
  modalTitle,
  modalText,
  onConfirm,
  showOneBtn = true,
  showTwoBtns = false,
  TwoBtnsText1,
  TwoBtnsText2,
  isOpen: externalIsOpen,
  onClose,
}: {
  modalClass?: string;
  modalTitle?: string | ReactNode;
  modalText?: string | ReactNode;
  onConfirm?: () => void;
  showOneBtn?: boolean;
  showTwoBtns?: boolean;
  TwoBtnsText1?: string;
  TwoBtnsText2?: string;
  isOpen?: boolean;
  onClose?: () => void;
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(true);

  // 외부 제어와 내부 제어 구분
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.position = '';
      document.body.style.width = '';
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, [isOpen]);

  const handleClose = () => {
    if (onClose) {
      onClose(); // 외부 콜백 호출
    } else {
      setInternalIsOpen(false); // 내부 상태 업데이트
    }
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
      <div className='modal_wrap z-index-1090'>
        <div className={`modal_contents m_sm ${modalClass}`}>
          <div className='modal_header'>
            {modalTitle && <h3>{modalTitle}</h3>}
            <button className='modal_closed' onClick={handleClose}>
              <img
                alt='closed icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed.svg`}
                className='closed button'
              />
            </button>
          </div>
          <p className='modal_text'>{modalText}</p>
          {showOneBtn && (
            <ModalBtnPublish
              btnText='확인'
              onClick={handleConfirm}
              className='color1'
            />
          )}

          {showTwoBtns && (
            <div className='modal_bottom_btns_wrap'>
              <ModalBtnPublish
                btnText={TwoBtnsText1 || '취소'}
                className='line'
                onClick={handleClose}
              />
              <ModalBtnPublish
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
