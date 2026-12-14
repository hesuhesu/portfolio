import { useEffect, useRef, useState, type ReactNode } from 'react';
import ModalBtnPublish from '../button/ModalBtnPublish';

let globalModalCount = 0;

const BasicModalPublish = ({
  className,
  modalTitle,
  modalText,
  onConfirm,
  showTwoBtns = false,
  TwoBtnsText1,
  TwoBtnsText2,
  isOpen: externalIsOpen,
  modalType = 'alert',
  onClose,
}: {
  className?: string;
  modalTitle?: string | ReactNode;
  modalText?: string | ReactNode;
  onConfirm?: () => void;
  showTwoBtns?: boolean;
  TwoBtnsText1?: string;
  TwoBtnsText2?: string;
  isOpen?: boolean;
  onClose?: () => void;
  modalType?: 'alert' | 'error';
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(true);
  const hasOpenedRef = useRef(false);

  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;

  // showTwoBtns가 true면 showOneBtn은 자동으로 false
  const showOneBtn = !showTwoBtns;

  useEffect(() => {
    if (isOpen && !hasOpenedRef.current) {
      globalModalCount++;
      hasOpenedRef.current = true;
    } else if (!isOpen && hasOpenedRef.current) {
      globalModalCount = Math.max(0, globalModalCount - 1);
      hasOpenedRef.current = false;
    }

    if (globalModalCount > 0) {
      document.body.style.overflow = 'hidden';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.position = '';
      document.body.style.width = '';
    }

    return () => {
      if (hasOpenedRef.current) {
        globalModalCount = Math.max(0, globalModalCount - 1);
        hasOpenedRef.current = false;
      }

      if (globalModalCount === 0) {
        document.body.style.overflow = 'unset';
        document.body.style.position = '';
        document.body.style.width = '';
      }
    };
  }, [isOpen]);

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      setInternalIsOpen(false);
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
        <div className={`modal_contents m_sm ${className}`}>
          <div className='modal_header'>
            {modalTitle && <h3>{modalTitle}</h3>}
            <button className='modal_closed' onClick={handleClose}>
              <img
                alt='closed icon'
                src={`${import.meta.env.VITE_BASE_URL}/assets/icons/modal_closed.svg`}
                className='closed button'
              />
            </button>
          </div>
          <div className='modal_body'>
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
                  className='lightgrey'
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
      </div>
    </>
  );
};

export default BasicModalPublish;
