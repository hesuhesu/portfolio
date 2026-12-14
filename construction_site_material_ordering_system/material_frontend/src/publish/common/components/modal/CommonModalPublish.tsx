import { useEffect, useState } from 'react';

interface ModalProps {
  modalClass?: string;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: string;
  isPosTop?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
}

const CommonModalPublish = ({
  title,
  children,
  footer,
  modalClass,
  isPosTop = false,
  isOpen: externalIsOpen,
  onClose,
}: ModalProps) => {
  const [internalIsOpen, setInternalIsOpen] = useState(true);

  // 외부에서 isOpen을 제어하는 경우와 내부에서 제어하는 경우 구분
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

  if (!isOpen) return null;

  return (
    <div className={`modal_wrap ${isPosTop ? 'pos_top' : ''}`}>
      <div className={`modal_contents cm_mod ${modalClass}`}>
        <header className='modal_header'>
          <h3>{title}</h3>
          <button className='modal_closed' onClick={handleClose}>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed.svg`}
              className='closed button'
            />
          </button>
        </header>
        <section className='modal_body'>{children}</section>
        {footer && <footer className='modal_footer'>{footer}</footer>}
      </div>
    </div>
  );
};

export default CommonModalPublish;
