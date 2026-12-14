import { Link } from 'react-router-dom';

import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';

export const VerificationNumberPublish = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Modal className="modal_alert" show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>검색 실패</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_x.svg'}
            alt=""
          />
          <p className="p_malert">일치하는 이름 혹은 이메일이 없습니다.</p>
        </Modal.Body>
        <Modal.Footer className="p-0">
          <button className="btn btn-primary btn_malert_single btn_alert_full">
            확인
          </button>
        </Modal.Footer>
      </Modal>
      <div className="login_container">
        <div className="card card_box">
          <div className="card-body p-0">
            <div className="login_logo"></div>
            <div className="logo_subheading">인증번호</div>
            <div className="logo_caption f-15">인증번호를 전달하였습니다.</div>
          </div>
          <div className="verify_textbox">
            <div>
              <span>아이디</span> test123
            </div>
            <div>
              <span>인증번호</span> Ayodo3skk
            </div>
          </div>
          <div className="d-flex align-items-center">
            <button className="btn btn-back btn_xl w-100" onClick={handleShow}>
              <img
                className="icon_malert me-8px"
                src={process.env.PUBLIC_URL + '/assets/icons/icon_prev.svg'}
                alt=""
              />
              뒤로가기
            </button>
            <button
              className="btn btn-primary btn_xl w-100 ms-5px"
              onClick={handleShow}
            >
              로그인
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
