import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';
import { SearchBarPublish } from './common/SearchBarPublish';

export const SMSManagePublish = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  //
  const [show2, setShow2] = useState(false);
  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);
  //
  const [show3, setShow3] = useState(false);
  const handleClose3 = () => setShow3(false);
  const handleShow3 = () => setShow3(true);
  //
  const [show4, setShow4] = useState(false);
  const handleClose4 = () => setShow4(false);
  const handleShow4 = () => setShow4(true);
  return (
    <>
      <Modal
        className="modal_alert modal_setting"
        show={show4}
        onHide={handleClose4}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>발신번호 추가</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  발신번호
                </label>
                <input type="text" className="form-control w-200px" />
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer className="py-0 h-65px">
          <button
            className="btn btn-light color-2 w-110px btn_xs px-0"
            onClick={handleClose4}
          >
            발신번호 수정
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="modal_alert modal_setting"
        show={show3}
        onHide={handleClose3}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>발신번호 추가</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  발신번호
                </label>
                <input type="text" className="form-control w-200px" />
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer className="py-0 h-65px">
          <button
            className="btn btn-light color-3 w-110px btn_xs px-0"
            onClick={handleClose3}
          >
            발신번호 추가
          </button>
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
          <Modal.Title>발신번호 목록 조회</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading_modal">기본정보</div>
          <div className="mb-15px">
            <table className="table table-bordered my_table mb-20px w-100 mw-unset">
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '60px' }} />
                <col />
                <col style={{ width: '139px' }} />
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
                  <th>센터명</th>
                  <th>휴대폰 번호</th>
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
                    <td>하나히어링 강남점</td>
                    <td className="text-center">010-1234-5678</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="row">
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
          <button
            className="btn btn-light color-3 btn_xs w-110px px-0"
            onClick={handleShow3}
          >
            발신번호 추가
          </button>
          <button
            className="btn btn-danger btn_xs w-110px ms-5px px-0"
            onClick={handleShow4}
          >
            발신번호 삭제
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal"
        size="md"
        show={show}
        onHide={handleClose}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>예약 설정</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="box_send_consult">
            <div>상담 만족도 자동 발송</div>
            <div>상담 24시간 후</div>
          </div>

          <div className="d-flex align-items-center justify-content-between mb-15px">
            <div className="f-15 color-000">전송 내용</div>
            <button
              className="btn btn-light color-3 w-80px btn_xs"
              onClick={handleShow2}
            >
              불러오기
            </button>
          </div>

          <div className="modal_text_section">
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
                    process.env.PUBLIC_URL + '/assets/icons/icon_edit_phone.png'
                  }
                  alt=""
                />
              </button>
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

              <SearchBarPublish />

              <div className="sms_box">
                <div className="sms_box_title">현재 발송 가능한 건수</div>
                <div className="sms_stats">
                  <div className="stat">
                    단문
                    <div>
                      10,526<span>건</span>
                    </div>
                  </div>
                  <div className="stat">
                    장문
                    <div>
                      3,571<span>건</span>
                    </div>
                  </div>
                  <div className="stat">
                    그림
                    <div>
                      1,000<span>건</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-flex align-items-center justify-content-between">
                <Tabs defaultActiveKey="예약 확인" className="my_tabs mb-20px">
                  <Tab eventKey="예약 확인" title="예약 확인"></Tab>
                  <Tab eventKey="상담 만족도" title="상담 만족도"></Tab>
                  <Tab eventKey="기기 점검 안내" title="기기 점검 안내"></Tab>
                  <Tab eventKey="보증 만료 안내" title="보증 만료 안내"></Tab>
                </Tabs>
                <button
                  className="btn btn-dark w-90px btn_md mb-10px"
                  onClick={handleShow}
                >
                  예약 설정
                </button>
              </div>

              <div className="card mycard">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">SMS 목록</h3>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '80px' }} />
                        <col />
                        <col style={{ width: '180px' }} />
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '249px' }} />
                        <col style={{ width: '249px' }} />
                        <col style={{ width: '151px' }} />
                        <col style={{ width: '151px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th className="text-center">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id=""
                            />
                          </th>
                          <th>No.</th>
                          <th>센터명</th>
                          <th>고객명</th>
                          <th>연락처</th>
                          <th>등록일시</th>
                          <th>발송 예정일시</th>
                          <th>처리</th>
                          <th>해당건</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr className={item == 0 ? 'grey' : ''}>
                            <td className="text-center">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id=""
                                checked={item == 0 ? true : false}
                              />
                            </td>
                            <td className="text-center">{item + 1}</td>
                            <td>하나히어링 강남점</td>
                            <td className="text-center">강지라</td>
                            <td className="text-center">010-1234-5678</td>
                            <td className="text-center">2025.03.09 12:00</td>
                            <td className="text-center">2025.03.09 12:00</td>
                            <td className="text-center">예정</td>
                            <td className="text-center">
                              <button className="btn btn-light w-80px btn_xs m-auto">
                                상세보기
                              </button>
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
                      <button className="btn btn-light color-4 w-90px btn_md ms-5px">
                        발송 취소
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
