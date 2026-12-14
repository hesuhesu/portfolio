import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';

export const FindIdPublish = () => {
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
            src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_next.svg'}
            alt=""
          />
          <p className="p_malert">이메일로 인증번호를 보냈습니다.</p>
        </Modal.Body>
        <Modal.Footer className="p-0">
          <button className="btn btn-primary btn_malert_single btn_alert_full">
            확인
          </button>
        </Modal.Footer>
      </Modal>
      <div className="login_container pg_findid">
        <div className="card card_box">
          <div className="card-body">
            <div className="login_logo"></div>
            <div className="logo_subheading">아이디 찾기</div>

            <div className="form-group mb-25px">
              <label className="mb-10px" htmlFor="">
                이름<span className="required">*</span>
              </label>
              <div className="input-group my_inputgroup mb-3px">
                <input
                  type="text"
                  className="form-control"
                  placeholder="이름을 입력해주세요."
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
                이름을 입력해주세요.
              </small>
            </div>
            <div className="form-group mb-25px">
              <label className="mb-10px" htmlFor="">
                이메일<span className="required">*</span>
              </label>
              <div className="d-flex">
                <div className="input-group my_inputgroup mb-3px">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="이메일을 입력해주세요."
                  />
                  <div className="input-group-append">
                    <span className="input-group-text">
                      <img
                        src={
                          process.env.PUBLIC_URL + '/assets/icons/icon_mail.svg'
                        }
                        alt=""
                      />
                    </span>
                  </div>
                </div>
                <button className="btn btn-primary w-80px btn_lg ms-5px">
                  인증
                </button>
              </div>
              <small id="" className="form-text text-danger f-14 f-regular">
                이메일을 입력해주세요.
              </small>
            </div>
            <div className="form-group my_inputgroup mb-40px">
              <label className="mb-10px" htmlFor="">
                인증번호<span className="required">*</span>
              </label>
              <div className="input-group my_inputgroup mb-3px">
                <input
                  type="text"
                  className="form-control"
                  placeholder="인증번호를 입력해주세요."
                />
                <div className="input-group-append">
                  <span className="input-group-text">
                    <img
                      src={
                        process.env.PUBLIC_URL + '/assets/icons/ico_number.svg'
                      }
                      alt=""
                    />
                  </span>
                </div>
              </div>
              <small id="" className="form-text text-danger f-14 f-regular">
                인증번호를 입력해주세요.{' '}
                <span className="text_timeleft">
                  인증완료까지 2분 41초 남음
                </span>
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
      </div>
    </>
  );
};
