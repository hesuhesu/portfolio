import { useEffect, useRef, useState, type ReactNode } from 'react';

// 전역 모달 카운터 - 모든 모달이 공유
let globalModalCount = 0;

interface ModalProps {
  className?: string;
  title?: string | ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: string;
  isOpen?: boolean;
  closeButtonColor?: 'white';
  onClose?: () => void;
}

const CommonModalPublish = ({
  title,
  children,
  footer,
  className,
  isOpen: externalIsOpen,
  closeButtonColor,
  onClose,
}: ModalProps) => {
  const [internalIsOpen, setInternalIsOpen] = useState(true);
  const hasOpenedRef = useRef(false);

  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;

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
      onClose(); // 외부 콜백 호출
    } else {
      setInternalIsOpen(false); // 내부 상태 업데이트
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`modal_wrap`}>
      <div className={`modal_contents ${className}`}>
        <header className="modal_header">
          <h3>{title}</h3>
          <button className="modal_closed" onClick={handleClose}>
            <img
              alt="closed icon"
              src={`${import.meta.env.BASE_URL}assets/icons/modal_closed${
                closeButtonColor === 'white' ? '-white' : ''
              }.svg`}
              className="closed button"
            />
          </button>
        </header>
        <section className="modal_body scroll">{children}</section>
        {footer && <footer className="modal_footer">{footer}</footer>}
      </div>
    </div>
  );
};

export default CommonModalPublish;
