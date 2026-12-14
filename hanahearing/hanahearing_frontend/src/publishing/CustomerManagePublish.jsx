import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import { useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal';
import { Toast, ToastContainer } from 'react-bootstrap';

export const CustomerManagePublish = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [show2, setShow2] = useState(false);
  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  const [show3, setShow3] = useState(false);
  const handleClose3 = () => setShow3(false);
  const handleShow3 = () => setShow3(true);

  const [show4, setShow4] = useState(false);
  const handleClose4 = () => setShow4(false);
  const handleShow4 = () => setShow4(true);

  const [showNotice, setShowNotice] = useState(false);

  const showNotification = () => {
    setShowNotice(true);
    // Auto close after 3s
    // setTimeout(() => setShowNotice(false), 3000);
  };

  useEffect(() => showNotification(), []);

  return (
    <>
      {/* 가장 앞에 있는 메세지창이 .msg_1으로 style bottom 0으로 들어가고 그 뒤로 bottom이 +2px씩 늘어나는 구조입니다. 창을 지워도 항상 제일 앞이 .msg_1(혹은 bottom 0)이 되게 구조를 어떻게 잡아야 할 지 감이 안와서 프론트 붙이실 때 참고하시라고 주석 작성해 둡니다 */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item, idx) => (
        <ToastContainer className={`p-3 msg msg_${9 - item}`}>
          <Modal.Dialog className="my_notification">
            <Modal.Header closeButton>
              <Modal.Title>메세지 알림창</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p>
                메시지 내용
                <br />
                메시지 내용
                <br />
                메시지 내용
                <br />
                메시지 내용
                <br />
                메시지 내용
                <br />
              </p>
            </Modal.Body>
          </Modal.Dialog>
        </ToastContainer>
      ))}
      {/* <ToastContainer position="bottom-end" className="p-3">
        <Modal.Dialog className="my_notification">
          <Modal.Header closeButton>
            <Modal.Title>메세지 알림창</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>
              메시지 내용
              <br />
              메시지 내용
              <br />
              메시지 내용
              <br />
              메시지 내용
              <br />
              메시지 내용
              <br />
            </p>
          </Modal.Body>
        </Modal.Dialog>
      </ToastContainer> */}
      <Modal
        className="my_modal"
        size="md"
        show={show4}
        onHide={handleClose4}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>고객 검색</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="filter_wrap filter_modal mh-unset">
            <div className="row">
              <div className="col-12">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    검색어
                  </label>
                  <input
                    type="text"
                    className="form-control w-100 "
                    placeholder={'고객명/고객번호'}
                  />
                  <button className="btn btn-success color-2 btn_sm w-80px ms-5px">
                    <img
                      src={
                        process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'
                      }
                      alt=""
                    />
                    검색
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="divider_modal" />
          <div className="table_stats">
            검색 결과 <span>18</span>건
          </div>
          <div className="table_scroll">
            <table className="table table-bordered my_table mw-unset">
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '60px' }} />
                <col />
                <col style={{ width: '140px' }} />
                <col style={{ width: '110px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value=""
                      id=""
                    />
                  </th>
                  <th>No.</th>
                  <th>고객명</th>
                  <th>휴대폰 번호</th>
                  <th>생년월일</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
                  <tr>
                    <td className="text-center">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id=""
                      />
                    </td>
                    <td className="text-center">{item}</td>
                    <td className="text-center">강지라</td>
                    <td className="text-center">010-1234-5678</td>
                    <td className="text-center">1999.11.11</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="row mt-15px">
            <div className="col-12">
              <div className="pagination-container">
                <ul>
                  <li className="pg_nav disabled">
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/pg_first_disabled.png'
                      }
                      alt="First Page"
                      className=""
                    />
                  </li>
                  <li className="pg_nav disabled">
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/pg_prev_disabled.png'
                      }
                      alt="Previous Page"
                      className=""
                    />
                  </li>
                  <li className="active">1</li>
                  <li className="">2</li>
                  <li className="">3</li>
                  <li className="">4</li>
                  <li className="">5</li>
                  <li className="pg_nav">
                    <img
                      src={process.env.PUBLIC_URL + '/assets/icons/pg_next.png'}
                      alt="Next Page"
                      className=""
                    />
                  </li>
                  <li className="pg_nav">
                    <img
                      src={process.env.PUBLIC_URL + '/assets/icons/pg_last.png'}
                      alt="Last Page"
                      className=""
                    />
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-light color-3 w-60px btn_sm">추가</button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal modal_845px"
        size="xl"
        show={show3}
        onHide={handleClose3}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>저장된 문구</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-md-6 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  유형
                </label>
                <select className="form-select w-180px">
                  <option>상담</option>
                </select>
              </div>
            </div>
            <div className="col-md-6 col-12">
              <div className="frm_row d-flex justify-content-end">
                <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
                  <img
                    src={
                      process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'
                    }
                    alt=""
                  />
                  검색
                </button>
              </div>
            </div>
          </div>
          <div className="divider my-15px" />
          <div className="svdphrases_wrap">
            <div className="svdphrases_section">
              <div className="svdphrases_header">
                <div className="svdphrases_title">상담 발송 1</div>
                <div className="svdphrases_toolbar">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value=""
                      id="flexCheckDefault5"
                      checked
                    />
                    <label
                      className="form-check-label"
                      htmlFor="flexCheckDefault5"
                    >
                      선택
                    </label>
                  </div>
                  <button className="btn btn-default p-0">
                    <img
                      className="m-0"
                      src={
                        process.env.PUBLIC_URL + '/assets/icons/icon_gear.png'
                      }
                      alt=""
                    />
                  </button>
                </div>
              </div>
              <div className="svdphrases_content">
                <div className="svdphrases_body">
                  홍길동님 안녕하세요.
                  <br />
                  오늘 상담 일정을 잡고싶어서 연락드렸습니다.
                  <br />
                  벨톤 ITC 인데 블루투스 되는 모델입니다,
                  <br />
                  전용 어플인 히어맥스와 연결이 잘 안된다고 방문하신다고 <br />
                  해서 블루투스 연결과 어플 한번 확인해주세요!
                  <br />
                  <br />
                </div>
              </div>
            </div>
            <div className="svdphrases_section">
              <div className="svdphrases_header">
                <div className="svdphrases_title">상담 발송 2</div>
                <div className="svdphrases_toolbar">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value=""
                      id="flexCheckDefault5"
                      checked
                    />
                    <label
                      className="form-check-label"
                      htmlFor="flexCheckDefault5"
                    >
                      선택
                    </label>
                  </div>
                  <button className="btn btn-default p-0">
                    <img
                      className="m-0"
                      src={
                        process.env.PUBLIC_URL + '/assets/icons/icon_gear.png'
                      }
                      alt=""
                    />
                  </button>
                </div>
              </div>
              <div className="svdphrases_content">
                <div className="svdphrases_body">
                  홍길동님 안녕하세요.
                  <br />
                  오늘 상담 일정을 잡고싶어서 연락드렸습니다.
                  <br />
                  벨톤 ITC 인데 블루투스 되는 모델입니다,
                  <br />
                  전용 어플인 히어맥스와 연결이 잘 안된다고 방문하신다고 <br />
                  해서 블루투스 연결과 어플 한번 확인해주세요!
                  <br />
                  <br />
                </div>
              </div>
            </div>
          </div>
          <div className="svdphrases_wrap mt-20px">
            <div className="svdphrases_section">
              <div className="svdphrases_header">
                <div className="svdphrases_title">상담 발송 1</div>
                <div className="svdphrases_toolbar">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value=""
                      id="flexCheckDefault5"
                      checked
                    />
                    <label
                      className="form-check-label"
                      htmlFor="flexCheckDefault5"
                    >
                      선택
                    </label>
                  </div>
                  <button className="btn btn-default p-0">
                    <img
                      className="m-0"
                      src={
                        process.env.PUBLIC_URL + '/assets/icons/icon_gear.png'
                      }
                      alt=""
                    />
                  </button>
                </div>
              </div>
              <div className="svdphrases_content">
                <div className="svdphrases_body">
                  홍길동님 안녕하세요.
                  <br />
                  오늘 상담 일정을 잡고싶어서 연락드렸습니다.
                  <br />
                  벨톤 ITC 인데 블루투스 되는 모델입니다,
                  <br />
                  전용 어플인 히어맥스와 연결이 잘 안된다고 방문하신다고 <br />
                  해서 블루투스 연결과 어플 한번 확인해주세요!
                  <br />
                  <br />
                </div>
              </div>
            </div>
            <div className="svdphrases_section">
              <div className="svdphrases_header">
                <div className="svdphrases_title">상담 발송 2</div>
                <div className="svdphrases_toolbar">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value=""
                      id="flexCheckDefault5"
                      checked
                    />
                    <label
                      className="form-check-label"
                      htmlFor="flexCheckDefault5"
                    >
                      선택
                    </label>
                  </div>
                  <button className="btn btn-default p-0">
                    <img
                      className="m-0"
                      src={
                        process.env.PUBLIC_URL + '/assets/icons/icon_gear.png'
                      }
                      alt=""
                    />
                  </button>
                </div>
              </div>
              <div className="svdphrases_content">
                <div className="svdphrases_body">
                  홍길동님 안녕하세요.
                  <br />
                  오늘 상담 일정을 잡고싶어서 연락드렸습니다.
                  <br />
                  벨톤 ITC 인데 블루투스 되는 모델입니다,
                  <br />
                  전용 어플인 히어맥스와 연결이 잘 안된다고 방문하신다고 <br />
                  해서 블루투스 연결과 어플 한번 확인해주세요!
                  <br />
                  <br />
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary w-60px btn_sm">확인</button>
        </Modal.Footer>
      </Modal>

      <Modal
        className="my_modal"
        size="md"
        show={show2}
        onHide={handleClose2}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>문자 사진 첨부</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_stats">기본정보</div>
          <table className="table table-bordered my_table w-100 mw-unset">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>이름</th>
                <td className="p-5px">
                  <input type="text" className="form-control" />
                </td>
              </tr>
              <tr>
                <th>생년월일</th>
                <td className="p-5px">
                  <input type="date" className="form-control" />
                </td>
              </tr>
              <tr>
                <th>연락처</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    value={'010-1234-5678'}
                  />
                </td>
              </tr>
              <tr>
                <th>성별</th>
                <td className="p-5px">
                  <div className="d-flex gap-20px">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        value=""
                        id="flexRadioCheckDefault1"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexRadioCheckDefault1"
                      >
                        남성
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        value=""
                        id="flexRadioCheckDefault2"
                        checked
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexRadioCheckDefault2"
                      >
                        여성
                      </label>
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <th>상담목적</th>
                <td className="p-5px">
                  <div className="d-flex gap-20px">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        value=""
                        id="flexRadioCheckDefault3"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexRadioCheckDefault3"
                      >
                        전화상담
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        value=""
                        id="flexRadioCheckDefault4"
                        checked
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexRadioCheckDefault4"
                      >
                        방문상담
                      </label>
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <th>가입경로</th>
                <td className="p-5px">
                  <select className="form-select">
                    <option>선택</option>
                  </select>
                </td>
              </tr>
              <tr>
                <th>장애정도</th>
                <td className="p-5px">
                  <select className="form-select">
                    <option>선택</option>
                  </select>
                </td>
              </tr>
              <tr>
                <th>상세 내용</th>
                <td className="p-5px">
                  <textarea className="form-control h-74px"></textarea>
                </td>
              </tr>
            </tbody>
          </table>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 w-60px btn_sm">
            저장
          </button>
          <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
            취소
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal send_text"
        size="xl"
        show={show}
        onHide={handleClose}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>문자 발송</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="send_text_content">
            <div>
              <div className="flex-center-between">
                <div className="send_heading">
                  전송 대상 <span>36</span>명
                </div>
                <button
                  className="btn btn-light color-3 w-54px btn_xs"
                  onClick={() => {
                    handleClose();
                    handleShow4();
                  }}
                >
                  추가
                </button>
              </div>
              <div className="list_phones_wrapper">
                <ul>
                  <li>
                    <div>
                      이영희 <span>010-1111-2222</span>
                    </div>
                    <button className="btn btn-default p-0">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/btn_del_phone.png'
                        }
                        alt=""
                      />
                    </button>
                  </li>
                  <li>
                    <div>
                      이영희 <span>010-1111-2222</span>
                    </div>
                    <button className="btn btn-default p-0">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/btn_del_phone.png'
                        }
                        alt=""
                      />
                    </button>
                  </li>
                  <li>
                    <div>
                      이영희 <span>010-1111-2222</span>
                    </div>
                    <button className="btn btn-default p-0">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/btn_del_phone.png'
                        }
                        alt=""
                      />
                    </button>
                  </li>
                  <li>
                    <div>
                      이영희 <span>010-1111-2222</span>
                    </div>
                    <button className="btn btn-default p-0">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/btn_del_phone.png'
                        }
                        alt=""
                      />
                    </button>
                  </li>
                </ul>
              </div>
              <div className="div_btn_phone">
                <label className="form-label m-0 p-0 d-flex align-items-center text-nowrap">
                  <i className="icon_call"></i>발신번호
                </label>
                <div className="btn_phone_field">
                  <input
                    type="text"
                    className="form-control txt_phone"
                    value={'02-567-1234'}
                  />
                  <button className="btn btn-default p-0 ms-8px">
                    <img
                      className="m-0"
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/icon_edit_phone.png'
                      }
                      alt=""
                    />
                  </button>
                </div>
              </div>
            </div>
            <div>
              <div className="d-flex align-items-end justify-content-between">
                <div className="send_heading">전송 내용</div>
                <div className="d-flex">
                  <button
                    className="btn btn-light color-2 w-80px btn_xs"
                    onClick={() => {
                      handleClose();
                      handleShow2();
                    }}
                  >
                    사진첨부
                  </button>
                  <button
                    className="btn btn-light color-3 w-80px btn_xs ms-5px"
                    onClick={() => {
                      handleClose();
                      handleShow3();
                    }}
                  >
                    불러오기
                  </button>
                </div>
              </div>
              <div className="send_content">
                홍길동님 안녕하세요.
                <br />
                2025.03.13(목) 수리예약으로 예약이 예정되어있습니다.
                <br />
                <br />
                길안내
                <br />
                경기 광명시 오리로 973 광천빌딩 3층
                <br />
                광명사거리역 2번 출구 앞, 인디안메이드 건물 3층에 있습니다.
                <br />
                <br />
                전화문의 02-2616-0058
                <br />
                <br />
                무료 수신거부 080-1234-5678
              </div>

              <div className="list_send_img_wrap">
                <ul className="list_send_img">
                  <li>
                    <img
                      src={
                        process.env.PUBLIC_URL + '/assets/images/send_img80.png'
                      }
                      alt=""
                    />
                    <button className="btn btn-default p-0 btn_del_send">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/btn_del_send2.png'
                        }
                        alt=""
                      />
                    </button>
                  </li>
                  <li>
                    <img
                      src={
                        process.env.PUBLIC_URL + '/assets/images/send_img80.png'
                      }
                      alt=""
                    />
                    <button className="btn btn-default p-0 btn_del_send">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/btn_del_send2.png'
                        }
                        alt=""
                      />
                    </button>
                  </li>
                  <li>
                    <img
                      src={
                        process.env.PUBLIC_URL + '/assets/images/send_img80.png'
                      }
                      alt=""
                    />
                    <button className="btn btn-default p-0 btn_del_send">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/btn_del_send2.png'
                        }
                        alt=""
                      />
                    </button>
                  </li>
                  <li>
                    <img
                      src={
                        process.env.PUBLIC_URL + '/assets/images/send_img80.png'
                      }
                      alt=""
                    />
                    <button className="btn btn-default p-0 btn_del_send">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/btn_del_send2.png'
                        }
                        alt=""
                      />
                    </button>
                  </li>
                  <li>
                    <img
                      src={
                        process.env.PUBLIC_URL + '/assets/images/send_img80.png'
                      }
                      alt=""
                    />
                    <button className="btn btn-default p-0 btn_del_send">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/btn_del_send2.png'
                        }
                        alt=""
                      />
                    </button>
                  </li>
                </ul>
              </div>

              <div className="current_items_wrap">
                <div className="current_item_title">현재 발송 가능한 건수</div>
                <div className="current_items_list">
                  <div>
                    단문
                    <div>
                      <span>10,526</span>건
                    </div>
                  </div>
                  <div>
                    장문
                    <div>
                      <span>3,571</span>건
                    </div>
                  </div>
                  <div>
                    그림
                    <div>
                      <span>1,000</span>건
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-warning btn_sm w-90px">문자 발송</button>
        </Modal.Footer>
      </Modal>

      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          {/* <div className="menu_logo_container type2"></div> */}
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish
            location={true}
            breadcrumb={true}
            b_title={'고객관리'}
            b_text1={'고객관리'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">고객관리</h3>

              <div className="filter_wrap lbl_120">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="row w-87">
                    <div className="col-md-4 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          고객분류
                        </label>
                        <div className="d-flex gap-18px">
                          <div className="form-check p-0">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexCheckDefault1"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexCheckDefault1"
                            >
                              구매
                            </label>
                          </div>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexCheckDefault1"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexCheckDefault1"
                            >
                              미구매
                            </label>
                          </div>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexCheckDefault1"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexCheckDefault1"
                            >
                              체험착용
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          고객코드
                        </label>
                        <input type="text" className="form-control w-200px" />
                      </div>
                    </div>
                    <div className="col-md-3 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          이름
                        </label>
                        <input type="text" className="form-control w-200px" />
                      </div>
                    </div>
                  </div>
                  <div className="frm_row d-flex justify-content-between">
                    <div className="d-flex">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckDefault1"
                          checked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault1"
                        >
                          활성 고객만 조회
                        </label>
                      </div>
                    </div>

                    <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
                      <img
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/icon_search.svg'
                        }
                        alt=""
                      />
                      검색
                    </button>
                  </div>
                </div>
              </div>

              <div className="card mycard">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">고객 목록</h3>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col />
                        <col style={{ width: '280px' }} />
                        <col style={{ width: '280px' }} />
                        <col style={{ width: '280px' }} />
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '160px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>센터명</th>
                          <th>고객명</th>
                          <th>고객 생년월일</th>
                          <th>고객 분류</th>
                          <th>담당자</th>
                          <th>활성여부</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr>
                            <td className="text-center">{item + 1}</td>
                            <td>하나히어링 강남점</td>
                            <td className="text-center">강지라</td>
                            <td className="text-center">1987.01.01</td>
                            <td className="text-center">구매</td>
                            <td className="text-center">김태식</td>
                            <td className="text-center">
                              {item < 7 && (
                                <span className="pill_status color-4">
                                  활성
                                </span>
                              )}
                              {item >= 7 && (
                                <span className="pill_status color-3">
                                  비활성
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="row mt-25px">
                    <div className="col-4"></div>
                    <div className="col-4">
                      <div className="pagination-container">
                        <ul>
                          <li className="pg_nav">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_first_disabled.png'
                              }
                              alt="First Page"
                              className=""
                            />
                          </li>
                          <li className="pg_nav">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_prev_disabled.png'
                              }
                              alt="Previous Page"
                              className=""
                            />
                          </li>
                          <li className="active">1</li>
                          <li className="">2</li>
                          <li className="">3</li>
                          <li className="">4</li>
                          <li className="">5</li>
                          <li className="pg_nav">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_next.png'
                              }
                              alt="Next Page"
                              className=""
                            />
                          </li>
                          <li className="pg_nav">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_last.png'
                              }
                              alt="Last Page"
                              className=""
                            />
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-4 d-flex align-items-center justify-content-end">
                      <button className="btn btn-light color-3 w-120px btn_md">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/ico_download.svg'
                          }
                          alt=""
                          className="me-5px"
                        />
                        엑셀 다운로드
                      </button>
                      <button
                        className="btn btn-warning color-2 w-90px btn_md ms-5px"
                        onClick={handleShow}
                      >
                        문자 발송
                      </button>
                      <button className="btn btn-primary color-2 w-90px btn_md ms-5px">
                        고객 등록
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
