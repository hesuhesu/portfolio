import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useModal } from '../../hooks/useModal';
import TotalBtn from '../basic/TotalBtn';
import { ModalStateType } from './interface';
import ReusableModal, { ModalHeader } from './ReusableModal';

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
    type,
    depth = 1,
    callback,
    closeAction,
    className,
    headerClassName,
    titleClassName,
    bodyClassName,
    footerClassName,
    title = '',
    subTitle,
    noHeader,
    noCloseBtn,
    width,
    closeIconSrc = '',
    modalSize = 'sm',
    backdrop = 'static',
    btnText = '확인',
    btnText2 = '취소',
    selectSwap = false,
    notCloseAction = false,
  } = modalState;

  const location = useLocation();
  const modalRef = useRef<HTMLDivElement | null>(null);
  const modalWrapRef = useRef<HTMLDivElement | null>(null);
  const isEnterClosingRef = useRef(false);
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
              : '9999';
  const {
    resetModal,
    modalState: modalState1,
    modalState2,
    modalState3,
    modalState4,
    modalState5,
  } = useModal();

  useEffect(() => {
    if (isOpen) {
      resetModal(depth);
    }
  }, [location.pathname]);

  const getTopOpenDepth = () => {
    const states = [
      modalState1,
      modalState2,
      modalState3,
      modalState4,
      modalState5,
    ];
    return states.reduce(
      (max, state, index) => (state.isOpen ? Math.max(max, index + 1) : max),
      0,
    );
  };

  const isEnterCloseKey = (e: KeyboardEvent) =>
    e.key === 'Enter' || e.key === 'NumpadEnter';

  const shouldSkipEnterClose = (target: EventTarget | null) => {
    if (!(target instanceof HTMLElement)) return false;
    if (target.tagName === 'TEXTAREA') return true;
    if (target.isContentEditable) return true;
    return false;
  };

  const releaseBackgroundFocus = () => {
    const active = document.activeElement;
    if (
      active instanceof HTMLElement &&
      active !== document.body &&
      modalWrapRef.current &&
      !modalWrapRef.current.contains(active)
    ) {
      active.blur();
    }
  };

  const focusAlertModal = () => {
    releaseBackgroundFocus();
    modalWrapRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!isOpen || type !== 'alert') return;

    const rafId = requestAnimationFrame(() => {
      focusAlertModal();
    });

    return () => cancelAnimationFrame(rafId);
  }, [isOpen, type, contents]);

  useEffect(() => {
    if (!isOpen || type !== 'alert') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isEnterCloseKey(e) || e.isComposing) return;
      if (shouldSkipEnterClose(e.target)) return;
      if (depth !== getTopOpenDepth()) return;

      // form submit·배경 페이지 Enter 동작 차단 후 모달만 닫기
      e.preventDefault();
      e.stopImmediatePropagation();

      isEnterClosingRef.current = true;
      releaseBackgroundFocus();

      closeAction?.();
      resetModal(depth);

      // 포커스 초기화
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (!isEnterCloseKey(e) || !isEnterClosingRef.current) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      isEnterClosingRef.current = false;
    };

    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('keyup', handleKeyUp, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('keyup', handleKeyUp, true);
      isEnterClosingRef.current = false;
    };
  }, [
    isOpen,
    type,
    depth,
    closeAction,
    resetModal,
    modalState1,
    modalState2,
    modalState3,
    modalState4,
    modalState5,
  ]);

  useEffect(() => {
    if (modalRef?.current) {
      modalRef.current.scrollTo(0, 0); // 스크롤을 (0,0)으로 설정
    }
  }, [contents]);

  const confirm = () => {
    callback && callback();
    resetModal(depth);
  };

  const close = () => {
    // X 버튼 클릭 시에는 closeAction을 실행하지 않고 모달만 닫기
    resetModal(depth);
  };

  const closeWithAction = () => {
    // "아니요" 버튼 클릭 시에만 closeAction 실행
    closeAction && closeAction();
    resetModal(depth);
  };

  const headerClose = () => {
    closeAction && notCloseAction && closeAction();
    resetModal(depth);
  };

  const getTitle =
    title ?? (type === 'alert' ? '확인' : type === 'select' ? '선택' : '');

  return (
    <>
      {isOpen && type !== '' && (
        <div
          ref={type === 'alert' ? modalWrapRef : undefined}
          className='modal_wrap'
          style={{ zIndex }}
          tabIndex={type === 'alert' ? -1 : undefined}
          role={type === 'alert' ? 'dialog' : undefined}
          aria-modal={type === 'alert' ? true : undefined}
        >
          <div
            className={`modal_contents ${className || ''}`}
            ref={modalRef}
            style={{ width }}
          >
            {!noHeader && (
              <div className={`modal_header ${headerClassName || ''}`}>
                <h3 className={titleClassName}>{title}</h3>
                {subTitle && (
                  <p style={{ overflowY: 'scroll' }} className='modal_subtitle'>
                    {subTitle}
                  </p>
                )}
                {!noCloseBtn && (
                  <button className='modal_closed' onClick={headerClose}>
                    <img
                      alt='closed icon'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon.svg`}
                      className='intro_logo_img'
                    />
                  </button>
                )}
              </div>
            )}
            {typeof contents === 'string' ? (
              <p
                className={`modal_text ${bodyClassName || ''}`}
                style={{ overflowY: 'scroll' }}
              >
                {contents}
              </p>
            ) : (
              contents
            )}
            {type === 'alert' && (
              <TotalBtn
                btnText={btnText}
                onClick={closeWithAction}
                className='w-92px'
              />
            )}
            {type === 'select' && (
              <div
                className={`modal_bottom_btns_wrap ${footerClassName || ''}`}
              >
                {selectSwap ? (
                  <>
                    <TotalBtn
                      className='color1'
                      onClick={confirm}
                      btnText={btnText2}
                    />
                    <TotalBtn
                      className='line'
                      onClick={closeWithAction}
                      btnText={btnText}
                    />
                  </>
                ) : (
                  <>
                    <TotalBtn
                      className='line'
                      onClick={closeWithAction}
                      btnText={btnText2}
                    />
                    <TotalBtn
                      className='color1'
                      onClick={confirm}
                      btnText={btnText}
                    />
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      {/** 타입이 없다면 자유로운 컴포넌트 */}
      {isOpen && type === '' && (
        <div className='modal_wrap reusable' style={{ zIndex }}>
          <div
            className={`modal_contents ${className ? className : ''}`}
            style={{ width }}
          >
            <div className={`modal_header ${headerClassName || ''}`}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <h3>{title}</h3>
                {subTitle && (
                  <p className='modal_subtitle color-18afba bold mb-7px ml-20px'>
                    {subTitle}
                  </p>
                )}
              </div>

              <button className='modal_closed' onClick={headerClose}>
                {closeIconSrc ? (
                  <img
                    alt='closed icon'
                    src={closeIconSrc}
                    className='intro_logo_img'
                  />
                ) : (
                  <img
                    alt='closed icon'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon.svg`}
                    className='intro_logo_img'
                  />
                )}
              </button>
            </div>
            {contents}
          </div>
        </div>
      )}
      {isOpen && type === 'custom' && contents}
    </>
  );
};
