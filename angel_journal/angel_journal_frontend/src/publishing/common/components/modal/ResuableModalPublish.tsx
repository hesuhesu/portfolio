import React, { ReactNode } from 'react';

interface ReusableModalPublishProps {
  isOpen: boolean;
  onClose: () => void;
  width?: string;
  className?: string;
  children: ReactNode;
}

// 모달 헤더 컴포넌트 (내부에서 사용)
const ModalHeader: React.FC<{
  title?: ReactNode;
  onClose?: () => void;
  children?: ReactNode;
  className?: string;
  closeIconSrc?: string;
}> = ({ title, onClose, children, className = '', closeIconSrc }) => {
  const defaultCloseIcon = `${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon.svg`;
  const iconSrc = closeIconSrc || defaultCloseIcon;
  return (
    <div className={`modal_header ${className}`}>
      {children ? (
        children
      ) : (
        <>
          <h3>{title}</h3>
          {onClose && (
            <button className='modal_closed' onClick={onClose}>
              <img alt='closed icon' src={iconSrc} className='intro_logo_img' />
            </button>
          )}
        </>
      )}
    </div>
  );
};

// 모달 바디 컴포넌트 (내부에서 사용)
const ModalBody: React.FC<{
  children: ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  return <div className={`modal_body ${className}`}>{children}</div>;
};

// 모달 푸터 컴포넌트 (내부에서 사용)
const ModalFooter: React.FC<{
  children: ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  return <div className={`modal_footer ${className}`}>{children}</div>;
};

// 메인 모달 컴포넌트
const ReusableModalPublish = ({
  isOpen,
  onClose,
  width = '400px',
  className = '',
  children,
}: ReusableModalPublishProps) => {
  if (!isOpen) return null;

  return (
    <>
      <div className='modal_wrap reusable'>
        <div className={`modal_contents ${className}`} style={{ width }}>
          {children}
        </div>
      </div>
    </>
  );
};

// named exports로 내부 컴포넌트들도 외부에서 사용 가능하게
export { ModalHeader, ModalBody, ModalFooter };
export default ReusableModalPublish;
