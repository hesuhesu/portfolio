import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';

export const FindPasswordPublish2 = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Modal className="modal_alert" show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>인증번호 전송 완료</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={process.env.PUBLIC_URL + '/assets/icons/img-O.svg'}
            alt=""
          />
          <p className="p_malert">
            비밀번호가 변경 되었습니다.
            <br />
            로그인 페이지로 이동합니다.
          </p>
        </Modal.Body>
        <Modal.Footer className="p-0">
          <button className="btn btn-primary btn_malert_single btn_alert_full">
            확인
          </button>
        </Modal.Footer>
      </Modal>
      <div className="login_container">
        <div className="card card_box px-85px">
          <div className="card-body p-0 mb-45px">
            <div className="login_logo"></div>
            <div className="logo_subheading">비밀번호 찾기</div>
          </div>
          <div className="form-group mb-25px">
            <label className="mb-10px" htmlFor="">
              아이디
            </label>
            <div className="input-group my_inputgroup mb-3px">
              <input
                type="text"
                className="form-control"
                placeholder="아이디를 입력해주세요."
                value={'aweer13'}
              />
              <div className="input-group-append">
                <span className="input-group-text"></span>
              </div>
            </div>
            {/* <small id="" className="form-text text-danger f-14 f-regular">
                아이디를 입력해주세요.
              </small> */}
          </div>
          <div className="form-group mb-25px">
            <label className="mb-10px" htmlFor="">
              비밀번호<span className="required">*</span>
            </label>
            <div className="input-group my_inputgroup mb-3px">
              <input
                type="text"
                className="form-control"
                placeholder="비밀번호를 입력해주세요."
              />
              <div className="input-group-append">
                <span className="input-group-text">
                  <img
                    src={process.env.PUBLIC_URL + '/assets/icons/ico_pw.svg'}
                    alt=""
                  />
                </span>
              </div>
            </div>
            <small id="" className="form-text text-danger f-14 f-regular">
              비밀번호를 입력해주세요.
            </small>
          </div>
          <div className="form-group mb-25px">
            <label className="mb-10px" htmlFor="">
              비밀번호 확인<span className="required">*</span>
            </label>
            <div className="input-group my_inputgroup mb-3px">
              <input
                type="text"
                className="form-control"
                placeholder="비밀번호 확인 입력"
              />
              <div className="input-group-append">
                <span className="input-group-text">
                  <img
                    src={process.env.PUBLIC_URL + '/assets/icons/ico_pw.svg'}
                    alt=""
                  />
                </span>
              </div>
            </div>
            <small id="" className="form-text text-danger f-14 f-regular">
              비밀번호 확인을 입력해주세요.
            </small>
          </div>
          <button
            className="btn btn-primary btn_xl w-100"
            onClick={() => handleShow()}
          >
            완료
          </button>
        </div>
      </div>
    </>
  );
};
