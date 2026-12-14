import { Modal } from 'react-bootstrap';
import { useModal } from '../../../../../common/hooks/useModal';

const HearingAidModal = ({ remove }: { remove: () => void }) => {
  const { resetModal } = useModal();

  const handleConfirm = () => {
    remove();
    resetModal(1);
  };

  const handleClose = () => resetModal(1);

  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>확인</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <img
          className="icon_malert"
          src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'}
          alt=""
        />
        <p className="p_malert">선택한 보청기를 삭제하시겠습니까?</p>
      </Modal.Body>
      <Modal.Footer className="alert_footer">
        <button
          className="btn btn-light btn_malert_single w-50 m-0"
          onClick={handleClose}
        >
          취소
        </button>
        <button
          className="btn btn-primary btn_malert_single w-50 m-0"
          onClick={handleConfirm}
        >
          확인
        </button>
      </Modal.Footer>
    </>
  );
};

export default HearingAidModal;
