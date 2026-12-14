import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';

export const SMSManagePublish2 = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <>
      <Modal
        className="my_modal"
        size="md"
        show={show}
        onHide={handleClose}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>문구 관리</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="filter_wrap filter_modal mh-unset">
            <div className="row">
              <div className="col-12">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    주문번호
                  </label>
                  <select className="form-select">
                    <option>하나히어링 강남점</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-12">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    유형
                  </label>
                  <select className="form-select">
                    <option>상담</option>
                  </select>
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

          <div className="table_stats">문구 내용</div>

          <div className="modal_text_section with_hdr">
            <div>
              홍길동님 안녕하세요.
              <br />
              2025.03.13(목) 수리예약으로 예약이 예정되어있습니다.
              <br />
              <ul>
                <li>길안내</li>
              </ul>
              경기 광명시 오리로 973 광천빌딩 3층
              <br />
              광명사거리역 2번 출구 앞, 인디안메이드 건물 3층에 있습니다.
              <br />
              <ul>
                <li>전화문의 02-2616-0058</li>
              </ul>
              무료 수신거부 080-1234-5678
              <br />
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 btn_sm w-60px ms-5px">
            저장
          </button>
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
            b_title={'SMS 관리'}
            b_text1={'SMS 관리'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">SMS 관리</h3>

              <div className="filter_wrap lbl_120">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="row w-100">
                    <div className="col-md-4 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          센터명
                        </label>
                        <select className="form-select w-300px">
                          <option>하나히어링 강남점</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-4 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          유형
                        </label>
                        <select className="form-select w-300px">
                          <option>상담</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-4 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          검색어
                        </label>
                        <input
                          type="text"
                          className="form-control w-300px"
                          placeholder="문구 제목"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-items-center justify-content-between">
                    <button className="btn btn-success color-2 w-80px btn_sm ms-20px px-0">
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
                  <h3 className="card_heading mb-20px">SMS 저장된 문구 목록</h3>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="sms_boxes_wrapper">
                    <div className="sms_box_outer">
                      <div className="sms_box_header">
                        <div className="sms_box_title">상담 발송 1</div>
                        <button
                          className="btn btn-default p-0"
                          onClick={handleShow}
                        >
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/sms_box_btn.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                      <div className="sms_box_body">
                        <div className="sms_box_content">
                          홍길동님 안녕하세요. <br />
                          오늘 상담 일정을 잡고싶어서 연락드렸습니다. <br />
                          벨톤 ITC 인데 블루투스 되는 모델입니다, <br />
                          전용 어플인 히어맥스와 연결이 잘 안된다고 방문하신다고{' '}
                          <br />
                          해서 블루투스 연결과 어플 한번 확인해주세요! <br />
                        </div>
                      </div>
                    </div>

                    <div className="sms_box_outer">
                      <div className="sms_box_header">
                        <div className="sms_box_title">상담 발송 2</div>
                        <button
                          className="btn btn-default p-0"
                          onClick={handleShow}
                        >
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/sms_box_btn.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                      <div className="sms_box_body">
                        <div className="sms_box_content">
                          홍길동님 안녕하세요. <br />
                          오늘 상담 일정을 잡고싶어서 연락드렸습니다. <br />
                          벨톤 ITC 인데 블루투스 되는 모델입니다, <br />
                          전용 어플인 히어맥스와 연결이 잘 안된다고 방문하신다고{' '}
                          <br />
                          해서 블루투스 연결과 어플 한번 확인해주세요! <br />
                        </div>
                      </div>
                    </div>

                    <div className="sms_box_outer">
                      <div className="sms_box_header">
                        <div className="sms_box_title">상담 발송 3</div>
                        <button
                          className="btn btn-default p-0"
                          onClick={handleShow}
                        >
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/sms_box_btn.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                      <div className="sms_box_body">
                        <div className="sms_box_content">
                          홍길동님 안녕하세요. <br />
                          오늘 상담 일정을 잡고싶어서 연락드렸습니다. <br />
                          벨톤 ITC 인데 블루투스 되는 모델입니다, <br />
                          전용 어플인 히어맥스와 연결이 잘 안된다고 방문하신다고{' '}
                          <br />
                          해서 블루투스 연결과 어플 한번 확인해주세요! <br />
                        </div>
                      </div>
                    </div>

                    <div className="sms_box_outer">
                      <div className="sms_box_header">
                        <div className="sms_box_title">상담 발송 4</div>
                        <button
                          className="btn btn-default p-0"
                          onClick={handleShow}
                        >
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/sms_box_btn.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                      <div className="sms_box_body">
                        <div className="sms_box_content">
                          홍길동님 안녕하세요. <br />
                          오늘 상담 일정을 잡고싶어서 연락드렸습니다. <br />
                          벨톤 ITC 인데 블루투스 되는 모델입니다, <br />
                          전용 어플인 히어맥스와 연결이 잘 안된다고 방문하신다고{' '}
                          <br />
                          해서 블루투스 연결과 어플 한번 확인해주세요! <br />
                        </div>
                      </div>
                    </div>

                    <div className="sms_box_outer">
                      <div className="sms_box_header">
                        <div className="sms_box_title">상담 발송 5</div>
                        <button
                          className="btn btn-default p-0"
                          onClick={handleShow}
                        >
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/sms_box_btn.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                      <div className="sms_box_body">
                        <div className="sms_box_content">
                          홍길동님 안녕하세요. <br />
                          오늘 상담 일정을 잡고싶어서 연락드렸습니다. <br />
                          벨톤 ITC 인데 블루투스 되는 모델입니다, <br />
                          전용 어플인 히어맥스와 연결이 잘 안된다고 방문하신다고{' '}
                          <br />
                          해서 블루투스 연결과 어플 한번 확인해주세요! <br />
                        </div>
                      </div>
                    </div>

                    <div className="sms_box_outer">
                      <div className="sms_box_header">
                        <div className="sms_box_title">상담 발송 6</div>
                        <button
                          className="btn btn-default p-0"
                          onClick={handleShow}
                        >
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/sms_box_btn.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                      <div className="sms_box_body">
                        <div className="sms_box_content">
                          홍길동님 안녕하세요. <br />
                          오늘 상담 일정을 잡고싶어서 연락드렸습니다. <br />
                          벨톤 ITC 인데 블루투스 되는 모델입니다, <br />
                          전용 어플인 히어맥스와 연결이 잘 안된다고 방문하신다고{' '}
                          <br />
                          해서 블루투스 연결과 어플 한번 확인해주세요! <br />
                        </div>
                      </div>
                    </div>

                    <div className="sms_box_outer">
                      <div className="sms_box_header">
                        <div className="sms_box_title">상담 발송 7</div>
                        <button
                          className="btn btn-default p-0"
                          onClick={handleShow}
                        >
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/sms_box_btn.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                      <div className="sms_box_body">
                        <div className="sms_box_content">
                          홍길동님 안녕하세요. <br />
                          오늘 상담 일정을 잡고싶어서 연락드렸습니다. <br />
                          벨톤 ITC 인데 블루투스 되는 모델입니다, <br />
                          전용 어플인 히어맥스와 연결이 잘 안된다고 방문하신다고{' '}
                          <br />
                          해서 블루투스 연결과 어플 한번 확인해주세요! <br />
                        </div>
                      </div>
                    </div>

                    <div className="sms_box_outer">
                      <div className="sms_box_header">
                        <div className="sms_box_title">상담 발송 8</div>
                        <button
                          className="btn btn-default p-0"
                          onClick={handleShow}
                        >
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/sms_box_btn.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                      <div className="sms_box_body">
                        <div className="sms_box_content">
                          홍길동님 안녕하세요. <br />
                          오늘 상담 일정을 잡고싶어서 연락드렸습니다. <br />
                          벨톤 ITC 인데 블루투스 되는 모델입니다, <br />
                          전용 어플인 히어맥스와 연결이 잘 안된다고 방문하신다고{' '}
                          <br />
                          해서 블루투스 연결과 어플 한번 확인해주세요! <br />
                        </div>
                      </div>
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
