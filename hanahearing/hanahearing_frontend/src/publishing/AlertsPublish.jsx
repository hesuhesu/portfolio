import Modal from 'react-bootstrap/Modal';

export const AlertsPublish = () => {
  return (
    <>
      <div className="content_wrapper bg_alert">
        <div
          className="modal show"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '30px',
            position: 'initial',
            flexWrap: 'wrap',
          }}
        >
          <Modal.Dialog className="modal_alert">
            <Modal.Header closeButton>
              <Modal.Title>아이디 확인</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img
                className="icon_malert"
                src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_ok.svg'}
                alt=""
              />
              <p className="p_malert">OOO 아이디는 사용 가능합니다.</p>
            </Modal.Body>
            <Modal.Footer className="p-0">
              <button className="btn btn-primary btn_malert_single btn_alert_full">
                확인
              </button>
            </Modal.Footer>
          </Modal.Dialog>
          <Modal.Dialog className="modal_alert">
            <Modal.Header closeButton>
              <Modal.Title>경고</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img
                className="icon_malert"
                src={
                  process.env.PUBLIC_URL +
                  '/assets/icons/alert_icon_warning.svg'
                }
                alt=""
              />
              <p className="p_malert">삭제하시겠습니까?</p>
            </Modal.Body>
            <Modal.Footer className="alert_footer">
              <button className="btn btn-light btn_malert_single w-50 m-0">
                취소
              </button>
              <button className="btn btn-primary btn_malert_single w-50 m-0">
                확인
              </button>
            </Modal.Footer>
          </Modal.Dialog>
          <Modal.Dialog className="modal_alert">
            <Modal.Header closeButton>
              <Modal.Title>회원가입 확인</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img
                className="icon_malert"
                src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_x.svg'}
                alt=""
              />
              <p className="p_malert">인증코드가 일치하지 않습니다.</p>
            </Modal.Body>
            <Modal.Footer className="p-0">
              <button className="btn btn-primary btn_malert_single btn_alert_full">
                확인
              </button>
            </Modal.Footer>
          </Modal.Dialog>
          <Modal.Dialog className="modal_alert">
            <Modal.Header closeButton>
              <Modal.Title>인증코드 확인</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img
                className="icon_malert"
                src={
                  process.env.PUBLIC_URL + '/assets/icons/alert_icon_next.svg'
                }
                alt=""
              />
              <p className="p_malert">인증 코드를 전송하였습니다.</p>
            </Modal.Body>
            <Modal.Footer className="p-0">
              <button className="btn btn-primary btn_malert_single btn_alert_full">
                확인
              </button>
            </Modal.Footer>
          </Modal.Dialog>
        </div>
      </div>
    </>
  );
};
