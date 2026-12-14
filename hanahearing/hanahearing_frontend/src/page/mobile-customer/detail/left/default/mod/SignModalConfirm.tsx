import { Modal } from 'react-bootstrap';
import { useModal } from '../../../../../../common/hooks/useModal';

const SignModalConfirm = () => {
  const { handleModal, resetModal } = useModal();

  const handleRetry = () => {
    resetModal(3);

    setTimeout(() => {
      handleModal({
        isOpen: true,
        noHeader: true,
        className: 'modal_alert',
        contents: <SignModalConfirm />,
        type: '',
        depth: 3,
      });
    }, 50); // 50~100ms 를 딜레이 시켜서 모달이 재전송 되듯이 구현
  };

  const handleClose = () => resetModal(3);

  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>개인정보 동의 요청 링크 전송</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <img
          className="icon_malert"
          src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_next.svg'}
          alt=""
        />
        <p className="p_malert">링크가 전송되었습니다.</p>
      </Modal.Body>
      <Modal.Footer className="alert_footer">
        <button
          className="btn btn-light btn_malert_single w-50 m-0"
          onClick={handleRetry}
        >
          재전송
        </button>
        <button
          className="btn btn-primary btn_malert_single w-50 m-0"
          onClick={handleClose}
        >
          확인
        </button>
      </Modal.Footer>
    </>
  );
};

export default SignModalConfirm;
