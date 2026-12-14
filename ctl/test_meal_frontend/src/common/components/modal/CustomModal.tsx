/**
 * @file CustomModal — useModal 상태에 따른 모달 렌더
 * @description alert/error/select는 BasicModalPublish(퍼블) 마크업·클래스와 동일
 * @see publish/common/components/modal/BasicModalPublish.tsx
 */
import React, { useEffect, useRef } from 'react';
import { useModal } from '../../hooks/useModal';
import ModalBtn from '../basic/ModalBtn';
import { ModalStateType } from './interface';
import { getModalZIndex } from './modalUtils';

type Props = {
  modalState: ModalStateType & {
    contents: string | React.ReactNode;
  };
};

/** BasicModalPublish와 동일 레이아웃 — alert · error · select · error-select */
const BASIC_ALERT_MODAL_TYPES = new Set<ModalStateType['type']>([
  'alert',
  'error',
  'select',
  'error-select',
]);

const isBasicAlertModalType = (modalType: ModalStateType['type']) =>
  BASIC_ALERT_MODAL_TYPES.has(modalType);

const renderModalContents = (contents: string | React.ReactNode) => {
  if (typeof contents !== 'string') {
    return contents;
  }

  return <p className='modal_text'>{contents}</p>;
};

/** 퍼블 BasicModalPublish — modal_contents m_sm alert_modal */
const buildBasicModalContentsClass = (extra?: string) =>
  ['modal_contents', 'm_sm', 'alert_modal', extra].filter(Boolean).join(' ');

export const CustomModal = ({ modalState }: Props) => {
  const {
    isOpen,
    contents,
    type,
    depth = 1,
    callback,
    closeAction,
    closeAction2,
    cancelAction,
    title = null,
    width,
    className,
    isPosTop = false,
    btnText = '확인',
    btnText2 = '취소',
    noHeader = false,
    noCloseBtn = false,
  } = modalState;

  const modalRef = useRef<HTMLDivElement | null>(null);
  const zIndex = getModalZIndex(depth);

  const { resetModal, closeModal } = useModal();

  useEffect(() => {
    if (modalRef?.current) {
      modalRef.current.scrollTo(0, 0);
    }
  }, [contents, type]);

  // callback에서 상위 depth+1 모달을 열 때 resetModal이 하위 depth까지 지우지 않도록 closeModal 사용
  const confirm = () => {
    callback?.();
    closeAction?.();
    closeModal(depth);
  };

  const close = () => {
    closeAction?.();
    cancelAction?.();
    resetModal(depth);
  };

  const close2 = () => {
    closeAction2?.();
    resetModal(depth);
  };

  if (!isOpen) {
    return null;
  }

  if (type === 'custom') {
    return <>{contents}</>;
  }

  // alert · error · select · error-select — BasicModalPublish 퍼블 스타일
  if (isBasicAlertModalType(type)) {
    const showTwoBtns = type === 'select' || type === 'error-select';
    const showOneBtn = !showTwoBtns;
    const modalTitle =
      title === null ? undefined : title === '' ? undefined : title;

    return (
      <div className={`modal_wrap z-index-${zIndex}`} style={{ zIndex }}>
        <div
          className={buildBasicModalContentsClass(className)}
          style={{ width }}
        >
          {!noHeader && (
            <div className='modal_header'>
              {modalTitle ? <h3>{modalTitle}</h3> : <h3>확인</h3>}
              {!noCloseBtn && (
                <button type='button' className='modal_closed' onClick={close}>
                  <img
                    alt='closed icon'
                    src={`${import.meta.env.VITE_BASE_URL}/assets/icons/modal_closed.svg`}
                    className='closed button'
                  />
                </button>
              )}
            </div>
          )}
          <div className='modal_body'>
            {renderModalContents(contents)}
            {showOneBtn && (
              <ModalBtn btnText='확인' onClick={confirm} className='color1' />
            )}
            {showTwoBtns && (
              <div className='modal_bottom_btns_wrap'>
                <ModalBtn
                  btnText={btnText2 || '취소'}
                  className='lightgrey'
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
      </div>
    );
  }

  if (type !== '') {
    return null;
  }

  return (
    <div
      className={`modal_wrap ${isPosTop ? 'pos_top' : ''} z-index-${zIndex}`}
      style={{ zIndex }}
    >
      <div className={`modal_contents cm_mod ${className ?? ''}`}>
        <header className='modal_header'>
          <h3>{title === null ? '확인' : title === '' ? '' : title}</h3>
          <button type='button' className='modal_closed' onClick={close}>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_BASE_URL}/assets/icons/modal_closed.svg`}
              className='closed button'
            />
          </button>
        </header>
        {typeof contents === 'string' ? (
          <div className='modal_body_preline'>{contents}</div>
        ) : (
          contents
        )}
      </div>
    </div>
  );
};
