import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useModal } from '../../hooks/useModal';
import ModalBtn from '../basic/ModalBtn';
import { ModalStateType } from './interface';

{
  /* <section className="modal_body"></section>;
<footer className="modal_footer"></footer>; */
}

// 전역 모달 카운터 - 모든 모달이 공유
let globalModalCount = 0;

type Props = {
  modalState: ModalStateType & {
    // contents를 문자열 또는 ReactNode로 허용
    contents: string | React.ReactNode;
  };
};

export const CustomModal = ({ modalState }: Props) => {
  const {
    isOpen,
    contents,
    footer,
    type,
    depth = 1,
    callback,
    closeAction,
    closeAction2,
    cancelAction,
    headerCloseAction,
    title = '',
    width,
    className,
    isPosTop = false,
    headerClassName,
    titleClassName,
    bodyClassName,
    footerClassName,
    noHeader,
    noCloseBtn,
    closeIconSrc = '',
    modalSize = 'sm',
    backdrop = 'static',
    btnText = '확인',
    btnText2 = '취소',
    selectSwap = false,
  } = modalState;

  const location = useLocation();
  const modalRef = useRef<HTMLDivElement | null>(null);
  const hasOpenedRef = useRef(false);
  const zIndex =
    depth === 1
      ? '1050'
      : depth === 2
        ? '1060'
        : depth === 3
          ? '1070'
          : depth === 4
            ? '1080'
            : depth === 5
              ? '1090'
              : depth === 6
                ? '1100'
                : depth === 7
                  ? '1110'
                  : depth === 8
                    ? '1120'
                    : depth === 9
                      ? '1130'
                      : depth === 10
                        ? '1140'
                        : '9999';

  const { resetModal } = useModal();

  useEffect(() => {
    if (isOpen) {
      resetModal(depth);
    }
  }, [location.pathname]);

  // useEffect(() => {
  //   if (isOpen && !hasOpenedRef.current) {
  //     globalModalCount++;
  //     hasOpenedRef.current = true;
  //   } else if (!isOpen && hasOpenedRef.current) {
  //     globalModalCount = Math.max(0, globalModalCount - 1);
  //     hasOpenedRef.current = false;
  //   }

  //   if (globalModalCount > 0) {
  //     document.body.style.overflow = 'hidden';
  //     document.body.style.width = '100%';
  //   } else {
  //     document.body.style.overflow = 'unset';
  //     document.body.style.position = '';
  //     document.body.style.width = '';
  //   }

  //   return () => {
  //     if (hasOpenedRef.current) {
  //       globalModalCount = Math.max(0, globalModalCount - 1);
  //       hasOpenedRef.current = false;
  //     }

  //     if (globalModalCount === 0) {
  //       document.body.style.overflow = 'unset';
  //       document.body.style.position = '';
  //       document.body.style.width = '';
  //     }
  //   };
  // }, [isOpen]);

  useEffect(() => {
    if (isOpen && !hasOpenedRef.current) {
      globalModalCount++;
      hasOpenedRef.current = true;
    } else if (!isOpen && hasOpenedRef.current) {
      globalModalCount = Math.max(0, globalModalCount - 1);
      hasOpenedRef.current = false;
    }

    if (globalModalCount > 0) {
      // 스크롤바가 사라지기 전에 너비를 잡아야 한다. (overflow 적용 후에는 0으로 잡혀 화면이 좌우로 밀림)
      const scrollbarW =
        window.innerWidth - document.documentElement.clientWidth;

      document.body.style.overflow = 'hidden';
      if (scrollbarW > 0) {
        document.body.style.paddingRight = `${scrollbarW}px`;
      }
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.paddingRight = '';
      document.documentElement.style.overflow = '';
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
        document.body.style.paddingRight = '';
        document.documentElement.style.overflow = '';
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // 막고 싶은 키들

      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true); // capture 단계에서 차단

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isOpen]);

  useEffect(() => {
    if (modalRef?.current) {
      modalRef.current.scrollTo(0, 0); // 스크롤을 (0,0)으로 설정
    }
  }, [contents]);

  const confirm = () => {
    callback && callback();
    closeAction && closeAction();
    resetModal(depth);
  };

  const close = () => {
    closeAction && closeAction();
    cancelAction && cancelAction();
    resetModal(depth);
  };

  const close2 = () => {
    closeAction2 && closeAction2();
    resetModal(depth);
  };

  // const getTitle =
  //   title ?? (type === 'alert' ? '확인' : type === 'select' ? '선택' : '');

  return (
    <>
      {isOpen && type !== '' && (
        <div
          className={`modal_wrap z-index-${zIndex}`}
          style={{ zIndex: zIndex }}
        >
          <div
            className={`modal_contents m_sm ${className} z-index-${zIndex} alert_modal`}
            style={{ width }}
          >
            <div className='modal_header'>
              {title && typeof title === 'string' ? <h3>{title}</h3> : title}
              <button className='modal_closed' onClick={close}>
                <img
                  alt='closed icon'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed.svg`}
                  className='closed button'
                />
              </button>
            </div>
            <p className='modal_text'>{contents}</p>
            {type === 'alert' && (
              <ModalBtn btnText='확인' onClick={confirm} className='color1' />
            )}

            {type === 'select' && (
              <div className='modal_bottom_btns_wrap'>
                <ModalBtn
                  btnText={btnText2 || '취소'}
                  className='line'
                  onClick={closeAction2 ? close2 : close}
                />
                <ModalBtn
                  btnText={btnText || '확인'}
                  className='color1'
                  onClick={confirm}
                />
              </div>
            )}
          </div>
        </div>
      )}
      {isOpen && type === '' && (
        <div
          className={`modal_wrap ${isPosTop ? 'pos_top' : ''} z-index-${zIndex}`}
          style={{ zIndex: zIndex }}
        >
          <div className={`modal_contents cm_mod ${className}`}>
            <header className='modal_header'>
              <h3>{title}</h3>
              <button className='modal_closed' onClick={close}>
                <img
                  alt='closed icon'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed.svg`}
                  className='closed button'
                />
              </button>
            </header>
            {contents}
          </div>
        </div>
      )}

      {/* CUSTOM 모달 */}
      {isOpen && type === 'custom' && contents}
    </>
  );
};
