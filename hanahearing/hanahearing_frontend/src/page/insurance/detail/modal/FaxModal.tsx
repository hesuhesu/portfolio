import Modal from 'react-bootstrap/Modal';
import React from 'react';
import { usePostInsuranceIdFranchiseId } from '../hooks/usePostInsuranceIdFranchiseId';

interface Props {
  show: boolean;
  handleClose: () => void;
}

export const FaxModal = (props: Props) => {
  const { show, handleClose } = props;
  const { mutate: postInsuranceIdFranchiseIdMutation } =
    usePostInsuranceIdFranchiseId();

  const handleSend = () => {
    // postInsuranceIdFranchiseIdMutation({ fileKeys, resendReason });
    handleClose();
  };

  return (
    <Modal className="modal_alert" show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>확인</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <img
          className="icon_malert"
          src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'}
          alt=""
        />
        <p className="p_malert">팩스를 보내시겠습니까?</p>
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
          onClick={handleSend}
        >
          전송
        </button>
      </Modal.Footer>
    </Modal>
  );
};
