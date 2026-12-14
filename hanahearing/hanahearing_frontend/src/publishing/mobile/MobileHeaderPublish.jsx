import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';

export const MobileHeaderPublish = (props) => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [show2, setShow2] = useState(false);
  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  return (
    <>
      <Modal
        className="my_modal modal_alarm"
        show={show2}
        onHide={handleClose2}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>내 알람</Modal.Title>
        </Modal.Header>
        <Modal.Body className="pe-5px">
          <div className="row_profile">
            <div>
              <img
                className="me-10px"
                src={process.env.PUBLIC_URL + '/assets/icons/ico_profile.svg'}
                alt=""
              />
            </div>
            <div>
              <div className="line1">hongkilldong</div>
              <div className="line2">
                <span>홍길동</span>님 안녕하세요.
              </div>
            </div>
          </div>
          <div className="deposit_info">
            <div>보유 예치금</div>
            <div>
              <span>1,000,000</span>원
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            className="btn btn-light color-2 w-120px btn_sm"
            onClick={handleClose2}
          >
            회원정보수정
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal modal_alarm"
        show={show}
        onHide={handleClose}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>내 알람</Modal.Title>
        </Modal.Header>
        <Modal.Body className="pe-5px">
          <div className="alarms_wrap">
            <ul>
              <li>
                <div className="alarm_lft">
                  <div className="line1">공지사항 제목1</div>
                  <div className="line2">2024-10-29 02:15:00</div>
                </div>
                <div className="alarm_right">
                  <button className="btn btn-default p-0 mb-10px">
                    <img
                      className="me-10px"
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/icon_del_alarm.svg'
                      }
                      alt=""
                    />
                  </button>
                  <button className="btn btn-default p-0">
                    바로가기
                    <img
                      className="ms-10px"
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/icon_arrow_alarm.png'
                      }
                      alt=""
                    />
                  </button>
                </div>
              </li>
              <li>
                <div className="alarm_lft">
                  <div className="line1">공지사항 제목1</div>
                  <div className="line2">2024-10-29 02:15:00</div>
                </div>
                <div className="alarm_right">
                  <button className="btn btn-default p-0 mb-10px">
                    <img
                      className="me-10px"
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/icon_del_alarm.svg'
                      }
                      alt=""
                    />
                  </button>
                  <button className="btn btn-default p-0">
                    바로가기
                    <img
                      className="ms-10px"
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/icon_arrow_alarm.png'
                      }
                      alt=""
                    />
                  </button>
                </div>
              </li>
              <li>
                <div className="alarm_lft">
                  <div className="line1">공지사항 제목1</div>
                  <div className="line2">2024-10-29 02:15:00</div>
                </div>
                <div className="alarm_right">
                  <button className="btn btn-default p-0 mb-10px">
                    <img
                      className="me-10px"
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/icon_del_alarm.svg'
                      }
                      alt=""
                    />
                  </button>
                  <button className="btn btn-default p-0">
                    바로가기
                    <img
                      className="ms-10px"
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/icon_arrow_alarm.png'
                      }
                      alt=""
                    />
                  </button>
                </div>
              </li>
            </ul>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            className="btn btn-primary w-60px btn_sm"
            onClick={handleClose}
          >
            확인
          </button>
        </Modal.Footer>
      </Modal>
      <div className="mobile_header_container">
        <div className="mobile_header_left">
          <nav>
            <input type="checkbox" id="icon" />
            <label for="icon">
              <span></span>
              <span></span>
              <span></span>
            </label>
            <div id="header" className="nav-list">
              <img
                src={process.env.PUBLIC_URL + '/assets/images/logo_wh.svg'}
                alt="logo image"
                className="logo-mobile"
              />
              <ul>
                <li>
                  <a href="#">
                    <div className="menu menu1a">대시보드</div>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <div className="menu menu1d">주문 조회</div>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <div className="menu menu1m">청구서 조회</div>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="header_right">
          <div className="header_buttons">
            <button className="nav-link" onClick={handleShow}>
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/ico_alarm.svg'}
                alt=""
              />
            </button>
            <button className="nav-link" onClick={handleShow2}>
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/ico_mypage.svg'}
                alt=""
              />
            </button>
            <button className="nav-link">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/ico_mail.svg'}
                alt=""
              />
            </button>
            <button className="nav-link">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/ico_logout.svg'}
                alt=""
              />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
