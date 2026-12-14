import Modal from 'react-bootstrap/Modal';
import React from 'react';

interface Props {
  show: boolean;
  handleClose: () => void;
}

export const SendOkModal = (props: Props) => {
  const { show, handleClose } = props;
  return (
    <Modal className="modal_alert" show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>확인</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <img
          className="icon_malert"
          src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_next.svg'}
          alt=""
        />
        <p className="p_malert">전송완료</p>
      </Modal.Body>
      <Modal.Footer className="p-0">
        <button
          className="btn btn-primary btn_malert_single btn_alert_full"
          onClick={handleClose}
        >
          확인
        </button>
      </Modal.Footer>
    </Modal>
  );
};
