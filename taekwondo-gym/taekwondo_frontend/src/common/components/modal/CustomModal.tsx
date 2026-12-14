import { useEffect, useRef } from 'react';
import Modal from 'react-bootstrap/Modal';
import { ModalStateType } from './interface';
import { useLocation } from 'react-router-dom';
import { useModal } from '../../hooks/useModal';

/*
handleModal({
  isOpen: true,
  contents: 'CRM ID연동에 실패했습니다.',
  title: '경고',
  type: 'alert',
});
* */

type Props = {
  modalState: ModalStateType;
};

const iconSrcMap: Record<string, string> = {
  confirm: '/assets/icons/alert_icon_ok.svg',
  warning: '/assets/icons/alert_icon_warning.svg',
  error: '/assets/icons/alert_icon_x.svg',
  alert: '/assets/icons/alert_icon_x.svg',
  next: '/assets/icons/alert_icon_next.svg',
};

export const CustomModal = (props: Props) => {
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
    title,
    noHeader,
    noCloseBtn,
    modalSize = 'sm',
  } = props.modalState;

  const location = useLocation();
  const modalRef = useRef<HTMLDivElement | null>(null);
  const zIndex =
    depth === 1
      ? 1050
      : depth === 2
        ? 1060
        : depth === 3
          ? 1070
          : depth === 4
            ? 1080
            : depth === 5
              ? 1090
              : 9999;
  const { resetModal } = useModal();

  useEffect(() => {
    if (isOpen) {
      resetModal(depth);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (modalRef?.current) {
      modalRef?.current?.scrollTo(0, 0); // 스크롤을 (0, 0)으로 설정
    }
  }, [contents]);

  const confirm = () => {
    callback && callback();
    resetModal(depth);
  };

  const close = () => {
    closeAction && closeAction();
    resetModal(depth);
  };

  const bootstrapModalSize: 'xl' | 'lg' | 'sm' | undefined =
    modalSize === 'xxl' || modalSize === 'md' ? undefined : modalSize;

  const getTitle =
    type === 'alert'
      ? '알림'
      : type === 'warning'
        ? '확인'
        : type === 'error'
          ? '오류'
          : type === 'confirm'
            ? '확인'
            : type === 'next'
              ? '다음'
              : type === ''
                ? title
                : title;

  return (
    isOpen && (
      <Modal
        className={`${type === '' ? className : 'modal_alert'} z-index-${zIndex}`}
        backdropClassName={`backdrop-z-index-${zIndex}`}
        backdrop="static"
        show={isOpen}
        onHide={close}
        centered
        size={bootstrapModalSize}
      >
        {!noHeader && (
          <Modal.Header className={headerClassName} closeButton={!noCloseBtn}>
            <Modal.Title className={titleClassName}>
              {!title ? getTitle : title}
            </Modal.Title>
          </Modal.Header>
        )}

        {type !== '' ? (
          <Modal.Body className={bodyClassName}>
            <img
              className="icon_malert"
              src={import.meta.env.VITE_URL_PATH + iconSrcMap[type]}
              alt=""
            />
            <p className="p_malert">{contents}</p>
          </Modal.Body>
        ) : (
          contents
        )}

        {type !== '' && (
          <Modal.Footer className={type === 'warning' ? 'alert_footer' : 'p-0'}>
            {(type === 'alert' ||
              type === 'confirm' ||
              type === 'next' ||
              type === 'error') && (
              <button
                type="button"
                className="btn btn-primary btn_malert_single btn_alert_full"
                onClick={close}
              >
                확인
              </button>
            )}
            {type === 'warning' && (
              <>
                <button
                  className="btn btn-light btn_malert_single w-50 m-0"
                  onClick={close}
                >
                  취소
                </button>
                <button
                  className="btn btn-primary btn_malert_single w-50 m-0"
                  onClick={confirm}
                >
                  확인
                </button>
              </>
            )}
          </Modal.Footer>
        )}
        {/*
        <Modal.Footer className={footerClassName}>
            {typeof footerContents === 'function' &&
              footerContents({ close, confirm })}
          </Modal.Footer>
        * */}
      </Modal>
    )
  );
};
