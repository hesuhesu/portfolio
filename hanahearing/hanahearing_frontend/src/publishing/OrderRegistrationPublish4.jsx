import { useState } from 'react';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';

export const OrderRegistrationPublish4 = () => {
  const [show, setShow] = useState(true);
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
          <Modal.Title>후입금 결제</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="pymt_box1">
            <div>총 결제 금액</div>
            <div>700,000원</div>
          </div>
          <div className="pymt_datam container">
            <div className="row">
              <div className="col-6">후입금 결제 금액</div>
              <div className="col-6 text-end">750,000원</div>
            </div>
          </div>

          <div className="d-flex align-items-center justify-content-center mb-15px">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id="flexRadioCheckDefault1"
                checked
              />
              <label
                className="form-check-label"
                htmlFor="flexRadioCheckDefault1"
              >
                세금계산서 발생하기
              </label>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer className="alert_footer">
          <button className="btn btn-light btn_malert_single w-50 m-0">
            취소
          </button>
          <button className="btn btn-primary btn_malert_single w-50 m-0">
            결제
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
          <Modal.Title>예치금 결제</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="pymt_box1">
            <div>총 결제 금액</div>
            <div>700,000원</div>
          </div>
          <div className="pymt_datam container">
            <div className="row">
              <div className="col-6">현재 보유 예치금</div>
              <div className="col-6 text-end">750,000원</div>
            </div>
            <div className="row mt-13px">
              <div className="col-6">결제 후 잔여 예치금</div>
              <div className="col-6 text-end">120,000원</div>
            </div>
          </div>

          <div className="d-flex align-items-center justify-content-center mb-15px">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id="flexRadioCheckDefault1"
                checked
              />
              <label
                className="form-check-label"
                htmlFor="flexRadioCheckDefault1"
              >
                세금계산서 발생하기
              </label>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer className="alert_footer">
          <button className="btn btn-light btn_malert_single w-50 m-0">
            취소
          </button>
          <button className="btn btn-primary btn_malert_single w-50 m-0">
            결제
          </button>
        </Modal.Footer>
      </Modal>

      <Modal
        className="modal_payment"
        show={show}
        onHide={handleClose}
        centered
      >
        <Modal.Body>
          <div className="pmt_left">
            <div className="pmt_topsection">결제 화면</div>
            <div className="pmt_caption">총 결제 금액</div>
            <div className="pmt_amount">630,000원</div>

            <div className="pmt_btns_caption">결제 방법 선택</div>

            <button className="btn btn-dark btn_pmt mt-16px">
              <span>
                <img
                  className="me-12px"
                  src={
                    process.env.PUBLIC_URL + '/assets/icons/icon_pmt_method.svg'
                  }
                  alt=""
                />
                신용카드
              </span>
              <img
                src={
                  process.env.PUBLIC_URL + '/assets/icons/icon_pmt_arrow.svg'
                }
                alt=""
              />
            </button>

            <button className="btn btn-dark btn_pmt mt-16px">
              <span>
                <img
                  className="me-12px"
                  src={
                    process.env.PUBLIC_URL + '/assets/icons/icon_pmt_method.svg'
                  }
                  alt=""
                />
                후입금 결제
              </span>
              <img
                src={
                  process.env.PUBLIC_URL + '/assets/icons/icon_pmt_arrow.svg'
                }
                alt=""
              />
            </button>

            <div className="pay_note">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/img_pop01.svg'}
                alt=""
              />
              <div>
                예치금 결제는 신한은행과 중개 모듈사를
                <br />
                이용해 처리 예정, PG결제 시스템 사용하지 않음
              </div>
            </div>
          </div>
          <div className="pmt_right">
            <div className="pmt_heading">
              주문 내역
              <button className="btn-close btn_close_banner_wht my_pmt_heading_closebtn" />
            </div>
            <div className="pmt_data container">
              <div className="row">
                <div className="col-7">제품명</div>
                <div className="col-5">금액</div>
              </div>
              <div className="row">
                <div className="col-7">Starkey 3 Series 1</div>
                <div className="col-5">250,000</div>
              </div>
              <div className="row">
                <div className="col-7">Starkey 3 Series 1</div>
                <div className="col-5">250,000</div>
              </div>
              <div className="row">
                <div className="col-7">Starkey 3 Series 1</div>
                <div className="col-5">250,000</div>
              </div>
            </div>
            <div className="pmt_total container">
              <div className="row align-items-center">
                <div className="col-6">총 결제 금액</div>
                <div className="col-6">630,000원</div>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          <MenuPublish />
        </div>
        <div className="content_container">
          <HeaderPublish
            location={true}
            breadcrumb={true}
            b_title={'주문관리'}
            b_text1={'주문관리'}
            b_text2={'주문등록'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">주문등록</h3>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading">기본정보</h3>
                  </div>

                  <div className="table_scroll mt-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '200px' }} />
                        <col />
                        <col style={{ width: '200px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>발주번호</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control"
                              disabled
                            />
                          </td>
                          <th>고객명</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control"
                              value={'강지라'}
                              disabled
                            />
                          </td>
                        </tr>
                        <tr>
                          <th>발주 일시</th>
                          <td>2024.01.03</td>
                          <th>상태</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control"
                              disabled
                            />
                          </td>
                        </tr>
                        <tr>
                          <th>지점명</th>
                          <td>하나히어링 강남점</td>
                          <th>담당자</th>
                          <td>홍길동</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between">
                    <h3 className="card_heading">주문 내역</h3>
                    <button className="btn btn_xs w-80px btn-light color-3 px-0">
                      상품 추가
                    </button>
                  </div>
                  <div className="table_scroll mt-20px">
                    <table
                      className="table table-bordered my_table"
                      style={{ minWidth: '1610px' }}
                    >
                      <colgroup>
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '100px' }} />
                        <col />
                        <col style={{ width: '183px' }} />
                        <col style={{ width: '126px' }} />
                        <col style={{ width: '126px' }} />
                        <col style={{ width: '126px' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '94px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>상품코드</th>
                          <th>제조사</th>
                          <th>분류</th>
                          <th>종류</th>
                          <th>상품명</th>
                          <th>방향</th>
                          <th>단가</th>
                          <th>주문수량</th>
                          <th>구매 금액(원)</th>
                          <th>현 재고</th>
                          <th>주문서 작성</th>
                          <th>삭제</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-center">SK1029</td>
                          <td className="text-center">Starkey</td>
                          <td className="text-center">보청기</td>
                          <td className="text-center">귀걸이형</td>
                          <td>Starkey 3 Series 1</td>
                          <td className="text-center">
                            <div className="d-flex justify-content-between px-2">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioCheckDefault1"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioCheckDefault1"
                                >
                                  Rt
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioCheckDefault2"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioCheckDefault2"
                                >
                                  Lt
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioChecked3"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioChecked3"
                                >
                                  Au
                                </label>
                              </div>
                            </div>
                          </td>
                          <td className="text-end">250,000원</td>
                          <td>
                            <div className="input-group input_controller">
                              <span className="input-group-text">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/icon_minus.svg'
                                  }
                                  alt=""
                                />
                              </span>
                              <input
                                type="text"
                                className="form-control"
                                value={1}
                              />
                              <span className="input-group-text">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/icon_plus.svg'
                                  }
                                  alt=""
                                />
                              </span>
                            </div>
                          </td>
                          <td className="text-end">250,000원</td>
                          <td className="text-center">0</td>
                          <td className="text-center">-</td>
                          <td className="text-center">
                            <button className="btn btn-danger w-60px btn_sm m-auto">
                              삭제
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="text-center">SK1029</td>
                          <td className="text-center">Starkey</td>
                          <td className="text-center">보청기</td>
                          <td className="text-center">귀걸이형</td>
                          <td>Starkey 3 Series 1</td>
                          <td className="text-center">
                            <div className="d-flex justify-content-between px-2">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioCheckDefault1"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioCheckDefault1"
                                >
                                  Rt
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioCheckDefault2"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioCheckDefault2"
                                >
                                  Lt
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioChecked3"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioChecked3"
                                >
                                  Au
                                </label>
                              </div>
                            </div>
                          </td>
                          <td className="text-end">250,000원</td>
                          <td>
                            <div className="input-group input_controller">
                              <span className="input-group-text">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/icon_minus.svg'
                                  }
                                  alt=""
                                />
                              </span>
                              <input
                                type="text"
                                className="form-control"
                                value={1}
                              />
                              <span className="input-group-text">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/icon_plus.svg'
                                  }
                                  alt=""
                                />
                              </span>
                            </div>
                          </td>
                          <td className="text-end">250,000원</td>
                          <td className="text-center">1</td>
                          <td className="text-center">
                            <button className="btn btn-light color-2 w-54px btn_xs m-auto">
                              수정
                            </button>
                          </td>
                          <td className="text-center">
                            <button className="btn btn-danger w-60px btn_sm m-auto">
                              삭제
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="text-center">SK1029</td>
                          <td className="text-center">Starkey</td>
                          <td className="text-center">배터리</td>
                          <td className="text-center">-</td>
                          <td>Starkey 3 Series 1</td>
                          <td className="text-center">
                            <div className="d-flex justify-content-between px-2">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioCheckDefault1"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioCheckDefault1"
                                >
                                  Rt
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioCheckDefault2"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioCheckDefault2"
                                >
                                  Lt
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioChecked3"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioChecked3"
                                >
                                  Au
                                </label>
                              </div>
                            </div>
                          </td>
                          <td className="text-end">250,000원</td>
                          <td>
                            <div className="input-group input_controller">
                              <span className="input-group-text">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/icon_minus.svg'
                                  }
                                  alt=""
                                />
                              </span>
                              <input
                                type="text"
                                className="form-control"
                                value={1}
                              />
                              <span className="input-group-text">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/icon_plus.svg'
                                  }
                                  alt=""
                                />
                              </span>
                            </div>
                          </td>
                          <td className="text-end">250,000원</td>
                          <td className="text-center">0</td>
                          <td className="text-center">-</td>
                          <td className="text-center">
                            <button className="btn btn-danger w-60px btn_sm m-auto">
                              삭제
                            </button>
                          </td>
                        </tr>
                        <tr className="sum">
                          <td className="text-center f-semibold" colSpan={7}>
                            합계
                          </td>
                          <td className="text-center f-medium">3</td>
                          <td className="text-end f-medium">650,000원</td>
                          <td className="text-center f-medium" colSpan={3}></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="d-flex align-items-center justify-content-end mt-20px">
                    <button className="btn btn-primary color-3 w-90px btn_md">
                      결제
                    </button>
                    <button className="btn btn-light color-4 w-90px btn_md ms-5px">
                      취소
                    </button>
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
