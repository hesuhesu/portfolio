import { MenuPublish } from './common/MenuPublish';
import { HeaderPublish } from './common/HeaderPublish';
import { FooterPublish } from './common/FooterPublish';
import Modal from 'react-bootstrap/Modal';
import { useState } from 'react';

export const MedicalDeviceClaimFormPublish = () => {
  const [showModal1, setShowModal1] = useState(false);
  const handleCloseModal1 = () => setShowModal1(false);
  const handleShowModal1 = () => setShowModal1(true);
  const [showModal2, setShowModal2] = useState(false);
  const handleCloseModal2 = () => setShowModal2(false);
  const handleShowModal2 = () => setShowModal2(true);

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [show2, setShow2] = useState(false);
  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  const [show3, setShow3] = useState(false);
  const handleClose3 = () => setShow3(false);
  const handleShow3 = () => setShow3(true);
  return (
    <>
      <Modal
        className="modal_alert"
        show={show3}
        onHide={handleClose3}
        centered
      >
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
            onClick={handleClose3}
          >
            확인
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="modal_alert"
        show={show2}
        onHide={handleClose2}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>확인</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_x.svg'}
            alt=""
          />
          <p className="p_malert">취소되었습니다.</p>
        </Modal.Body>
        <Modal.Footer className="p-0">
          <button
            className="btn btn-primary btn_malert_single btn_alert_full"
            onClick={handleClose2}
          >
            확인
          </button>
        </Modal.Footer>
      </Modal>
      <Modal className="modal_alert" show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>확인</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={
              process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'
            }
            alt=""
          />
          <p className="p_malert">팩스를 보내시겠습니까?</p>
        </Modal.Body>
        <Modal.Footer className="alert_footer">
          <button
            className="btn btn-light btn_malert_single w-50 m-0"
            onClick={() => {
              handleClose();
              handleShow2();
            }}
          >
            취소
          </button>
          <button
            className="btn btn-primary btn_malert_single w-50 m-0"
            onClick={() => {
              handleClose();
              handleShow3();
            }}
          >
            전송
          </button>
        </Modal.Footer>
      </Modal>

      <Modal
        className="my_modal modal_bill"
        size="md"
        show={showModal1}
        onHide={handleCloseModal1}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>서명하기</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="sign_section">서명</div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary btn_sm w-60px">저장</button>
          <button
            className="btn btn-light color-4 btn_sm w-60px ms-5px"
            onClick={() => handleCloseModal1()}
          >
            취소
          </button>
        </Modal.Footer>
      </Modal>

      <Modal
        className="my_modal my_modal_950"
        size="lg"
        show={showModal2}
        onHide={handleCloseModal2}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>정보 수정하기</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px">기본정보</div>
          <div className="d-flex gap-15px mb-20px">
            <div className="w-50">
              <table className="table table-bordered my_table table_detail mw-unset">
                <colgroup>
                  <col style={{ width: '200px' }} />
                  <col />
                </colgroup>
                <tbody className="med-modal">
                  <tr>
                    <th>급여수여자</th>
                    <td className="p-5px">
                      <input
                        type="text"
                        className="form-control"
                        value={'이점순'}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>주민등록번호</th>
                    <td className="p-5px">
                      <input
                        type="text"
                        className="form-control"
                        value={'640831-1234567'}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>연락처</th>
                    <td className="p-5px">
                      <input
                        type="text"
                        className="form-control"
                        value={'강지원'}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>장애정도</th>
                    <td className="p-5px">
                      <select className="form-select">
                        <option>심하지 않은 장애</option>
                      </select>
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
                    <th>구매날짜</th>
                    <td className="p-5px">
                      <input type="datetime-local" className="form-control" />
                    </td>
                  </tr>
                  <tr>
                    <th>제조일자</th>
                    <td className="p-5px">
                      <input type="datetime-local" className="form-control" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="w-50">
              <table className="table table-bordered my_table table_detail mw-unset">
                <colgroup>
                  <col style={{ width: '200px' }} />
                  <col />
                </colgroup>
                <tbody className="med-modal">
                  <tr>
                    <th>청구인</th>
                    <td className="p-5px">
                      <input
                        type="text"
                        className="form-control"
                        value={'판매업자'}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>제출 기관</th>
                    <td className="p-5px">
                      <input
                        type="text"
                        className="form-control"
                        value={'일반(건강보험공단)'}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>이름</th>
                    <td className="p-5px">
                      <input
                        type="text"
                        className="form-control"
                        value={'강지원'}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>주민등록번호</th>
                    <td className="p-5px">
                      <input
                        type="text"
                        className="form-control"
                        value={'640831-1234567'}
                      />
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
                    <th>구매날짜</th>
                    <td className="p-5px">
                      <input type="datetime-local" className="form-control" />
                    </td>
                  </tr>
                  <tr>
                    <th>제조일자</th>
                    <td className="p-5px">
                      <input type="datetime-local" className="form-control" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 btn_sm w-60px">
            저장
          </button>
          <button className="btn btn-light color-4 btn_sm w-60px ms-5px">
            취소
          </button>
        </Modal.Footer>
      </Modal>

      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          <MenuPublish />
        </div>
        <div className="content_container med_header">
          <HeaderPublish
            location={true}
            breadcrumb={true}
            b_title={'의료보험 급여 현황'}
            b_text1={'의료보험 급여 현황'}
            b_text2={'보조기기 급여 지급 청구 작성'}
          />
          <div className="content_wrapper">
            <div className="content_body">
              <div className="row-content">
                <div className="left_content">
                  <h3 className="page_title mb-20px">
                    보조기기 급여 지급 청구 작성
                  </h3>
                  <div className="card mycard">
                    <div className="card-body">
                      <div className="d-flex align-items-start justify-content-between">
                        <h3 className="card_heading">지급 청구서</h3>
                        <button
                          className="btn btn-fix w-110p btn_md ms-20px"
                          onClick={handleShowModal2}
                        >
                          정보 수정하기
                        </button>
                      </div>

                      <div className="document-wrapper mt-15px mb-20px">
                        <div className="document_upload_area">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/images/claim_1.png'
                            }
                            alt="claim image"
                          />
                        </div>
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
                                    '/assets/icons/pg_prev_disabled.png'
                                  }
                                  alt="Previous Page"
                                  className=""
                                />
                              </li>
                              <li className="med-list">
                                <span>1</span>/<span>3</span>
                              </li>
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
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="row mt-20px med-fbtn-wrap">
                        <div className="col-md-6 col-12">
                          <button className="btn btn-success btn_md w-60px">
                            출력
                          </button>
                        </div>
                        <div className="col-md-6 col-12 d-flex align-items-center justify-content-end">
                          <button
                            className="btn btn-primary btn_md w-75px ms-5px"
                            onClick={() => {
                              handleCloseModal1();
                              handleShowModal1();
                            }}
                          >
                            서명하기
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="right_wrapper_content"></div>

                <div className="right-content">
                  <div className="right-header f-semibold">
                    <p>L: Beltone IMP962-DRWC RIE (14ch:116/58(MP)-충전형)</p>
                    <span className="f-15">
                      {' '}
                      <img
                        className="me-5px"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/customer_icon.svg'
                        }
                        alt="customer icon"
                      />
                      김상철 고객님
                    </span>
                  </div>
                  <div className="rightbar-content f-18">
                    <button className="rightbar-btn">
                      <p>처방전</p>
                      <span className="color-1">등록완료</span>
                    </button>
                    <button className="rightbar-btn">
                      <p>처방전 검사지</p>
                      <span className="color-1">등록완료</span>
                    </button>
                    <button className="rightbar-btn">
                      <p>본인부담 영수증</p>
                      <span className="color-1">등록완료</span>
                    </button>
                    <button className="rightbar-btn">
                      <p>세금계산서(선택)</p>
                      <span>미등록</span>
                    </button>
                    <button className="rightbar-btn">
                      <p>보청기 바코드</p>
                      <span>미등록</span>
                    </button>
                    <button className="rightbar-btn active">
                      <p>지급 청구서</p>
                      <span>미등록</span>
                    </button>
                    <button className="rightbar-btn">
                      <p className="color-2">표준계약서</p>
                      <span>미등록</span>
                    </button>
                    <button className="rightbar-btn">
                      <p className="color-2">위임장(선택)</p>
                      <span>미등록</span>
                    </button>
                    <button className="rightbar-btn">
                      <p>신분증</p>
                      <span>미등록</span>
                    </button>
                    <button className="rightbar-btn">
                      <p>검수 확인서</p>
                      <span>미등록</span>
                    </button>
                    <div className="div_btn_phone mb-0">
                      <label className="form-label m-0 p-0 d-flex align-items-center text-nowrap">
                        <i className="icon_call"></i>발송번호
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
                            alt="edit icon"
                          />
                        </button>
                      </div>
                    </div>

                    <div className="rightbar-footer">
                      <button className="btn btn-light w-90px btn_md">
                        목록
                      </button>
                      <div className="rightbtn-wrap">
                        <button className="btn btn-primary w-90px btn_md">
                          전체선택
                        </button>
                        <button
                          className="btn btn-primary color-3 btn_md ms-5px"
                          onClick={handleShow}
                        >
                          선택 건 팩스 보내기
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="row-content">
              <div className="content_body">
                <div className="left_content">
                  <h3 className="page_title mb-20px">
                    보조기기 급여 지급 청구 작성
                  </h3>
                  <div className="card mycard">
                    <div className="card-body">
                      <div className="d-flex align-items-start justify-content-between">
                        <h3 className="card_heading">지급 청구서</h3>
                        <button
                          className="btn btn-fix w-110p btn_md ms-20px"
                          onClick={handleShowModal2}
                        >
                          정보 수정하기
                        </button>
                      </div>

                      <div className="document-wrapper mt-15px mb-20px">
                        <div className="document_upload_area">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/images/claim_1.png'
                            }
                            alt="claim image"
                          />
                        </div>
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
                                    '/assets/icons/pg_prev_disabled.png'
                                  }
                                  alt="Previous Page"
                                  className=""
                                />
                              </li>
                              <li className="med-list">
                                <span>1</span>/<span>3</span>
                              </li>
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
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="row mt-20px med-fbtn-wrap">
                        <div className="col-md-6 col-12">
                          <button className="btn btn-success btn_md w-60px">
                            출력
                          </button>
                        </div>
                        <div className="col-md-6 col-12 d-flex align-items-center justify-content-end">
                          <button
                            className="btn btn-primary btn_md w-75px ms-5px"
                            onClick={() => {
                              handleCloseModal1();
                              handleShowModal1();
                            }}
                          >
                            서명하기
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="right-content">
                <div className="right-header f-semibold">
                  <p>L: Beltone IMP962-DRWC RIE (14ch:116/58(MP)-충전형)</p>
                  <span className="f-15">
                    {' '}
                    <img
                      className="me-5px"
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/customer_icon.svg'
                      }
                      alt="customer icon"
                    />
                    김상철 고객님
                  </span>
                </div>
                <div className="rightbar-content f-18">
                  <button className="rightbar-btn">
                    <p>처방전</p>
                    <span className="color-1">등록완료</span>
                  </button>
                  <button className="rightbar-btn">
                    <p>처방전 검사지</p>
                    <span className="color-1">등록완료</span>
                  </button>
                  <button className="rightbar-btn">
                    <p>본인부담 영수증</p>
                    <span className="color-1">등록완료</span>
                  </button>
                  <button className="rightbar-btn">
                    <p>세금계산서(선택)</p>
                    <span>미등록</span>
                  </button>
                  <button className="rightbar-btn">
                    <p>보청기 바코드</p>
                    <span>미등록</span>
                  </button>
                  <button className="rightbar-btn active">
                    <p>지급 청구서</p>
                    <span>미등록</span>
                  </button>
                  <button className="rightbar-btn">
                    <p className="color-2">표준계약서</p>
                    <span>미등록</span>
                  </button>
                  <button className="rightbar-btn">
                    <p className="color-2">위임장(선택)</p>
                    <span>미등록</span>
                  </button>
                  <button className="rightbar-btn">
                    <p>신분증</p>
                    <span>미등록</span>
                  </button>
                  <button className="rightbar-btn">
                    <p>검수 확인서</p>
                    <span>미등록</span>
                  </button>
                  <div className="div_btn_phone mb-0">
                    <label className="form-label m-0 p-0 d-flex align-items-center text-nowrap">
                      <i className="icon_call"></i>발송번호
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
                          alt="edit icon"
                        />
                      </button>
                    </div>
                  </div>

                  <div className="rightbar-footer">
                    <button className="btn btn-light w-90px btn_md">
                      목록
                    </button>
                    <div className="rightbtn-wrap">
                      <button className="btn btn-primary w-90px btn_md">
                        전체선택
                      </button>
                      <button
                        className="btn btn-primary color-3 btn_md ms-5px"
                        onClick={handleShow}
                      >
                        선택 건 팩스 보내기
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
