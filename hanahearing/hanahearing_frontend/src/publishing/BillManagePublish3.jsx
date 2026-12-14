import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';
import SingleDatepicker from '../common/component/datepicker/SingleDatepicker';

export const BillManagePublish3 = () => {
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

  const [show5, setShow5] = useState(false);
  const handleClose5 = () => setShow5(false);
  const handleShow5 = () => setShow5(true);

  const [show6, setShow6] = useState(false);
  const handleClose6 = () => setShow6(false);
  const handleShow6 = () => setShow6(true);

  return (
    <>
      <Modal
        className="modal_alert"
        show={show5}
        onHide={handleClose5}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>확인</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_ok.svg'}
            alt=""
          />
          <p className="p_malert">성공적으로 발행되었습니다.</p>
        </Modal.Body>
        <Modal.Footer className="p-0">
          <button
            className="btn btn-primary btn_malert_single btn_alert_full"
            onClick={() => {
              handleClose5();
              handleShow6();
            }}
          >
            확인
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="modal_alert"
        show={show6}
        onHide={handleClose6}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>오류</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={
              process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'
            }
            alt=""
          />
          <p className="p_malert">
            <b>발행실패</b>
          </p>
          <p className="p_malert">
            발행에 필요한 공동인증서가
            <br />
            등록되어 있지 않습니다.
          </p>
        </Modal.Body>
        <Modal.Footer className="alert_footer">
          <button
            className="btn btn-light btn_malert_single w-50 m-0"
            onClick={() => {
              handleClose6();
            }}
          >
            취소
          </button>
          <button
            className="btn btn-primary btn_malert_single w-50 m-0"
            onClick={() => {
              handleClose6();
            }}
          >
            확인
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
          <Modal.Title>청구 등록</Modal.Title>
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
                <th>가맹점</th>
                <td className="p-5px ps-10px">하나히어링 강남점</td>
              </tr>
              <tr>
                <th>구분 / 일자</th>
                <td className="p-5px">
                  <div className="my_bills_table_flex">
                    <select className="form-select w-133px">
                      <option>기타</option>
                    </select>
                    <span>/</span>
                    <input type="date" className="form-control w-133px" />
                  </div>
                </td>
              </tr>
              <tr>
                <th>브랜드</th>
                <td className="p-5px">
                  <select className="form-select" disabled>
                    <option></option>
                  </select>
                </td>
              </tr>
              <tr>
                <th>내용(모델)</th>
                <td className="p-5px">
                  <div className="my_bills_table_flex">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="마케팅 및 광고비"
                    />
                    <button className="btn btn-success color-2 w-80px btn_sm">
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
                </td>
              </tr>
              <tr>
                <th>수량</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control text-end"
                    value={'2'}
                  />
                </td>
              </tr>
              <tr>
                <th>금액</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control text-end"
                    value={'150,000'}
                  />
                </td>
              </tr>
              <tr>
                <th>비고</th>
                <td className="p-5px">
                  <input type="text" className="form-control" />
                </td>
              </tr>
              <tr>
                <th rowSpan={2}>세금계산서</th>
                <td className="p-5px ps-10px">
                  <span className="color-3">미발행</span>
                </td>
              </tr>
              <tr>
                <td className="p-5px ps-10px">
                  <div className="d-flex gap-20px">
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
                        영세
                      </label>
                    </div>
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
                        과세
                      </label>
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <th>납부</th>
                <td className="p-5px">
                  <div className="my_bills_table_flex">
                    <span className="pill_status color-1 h-30px">완료</span>
                    <span>2024.01.01</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 w-107px btn_sm">
            저장 및 발행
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
          <Modal.Title>청구 등록</Modal.Title>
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
                <th>가맹점</th>
                <td className="p-5px ps-10px">하나히어링 강남점</td>
              </tr>
              <tr>
                <th>구분 / 일자</th>
                <td className="p-5px">
                  <div className="my_bills_table_flex">
                    <select className="form-select w-133px">
                      <option>기타</option>
                    </select>
                    <span>/</span>
                    <input type="date" className="form-control w-133px" />
                  </div>
                </td>
              </tr>
              <tr>
                <th>브랜드</th>
                <td className="p-5px">
                  <select className="form-select" disabled>
                    <option></option>
                  </select>
                </td>
              </tr>
              <tr>
                <th>내용(모델)</th>
                <td className="p-5px">
                  <div className="my_bills_table_flex">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="마케팅 및 광고비"
                    />
                    <button className="btn btn-success color-2 w-80px btn_sm">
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
                </td>
              </tr>
              <tr>
                <th>수량</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control text-end"
                    value={'2'}
                  />
                </td>
              </tr>
              <tr>
                <th>금액</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control text-end"
                    value={'150,000'}
                  />
                </td>
              </tr>
              <tr>
                <th>비고</th>
                <td className="p-5px">
                  <input type="text" className="form-control" />
                </td>
              </tr>
              <tr>
                <th rowSpan={2}>세금계산서</th>
                <td className="p-5px ps-10px">
                  <span className="color-3">미발행</span>
                </td>
              </tr>
              <tr>
                <td className="p-5px ps-10px">
                  <div className="d-flex gap-20px">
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
                        영세
                      </label>
                    </div>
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
                        과세
                      </label>
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <th>납부</th>
                <td className="p-5px">
                  <div className="my_bills_table_flex">
                    <span className="pill_status color-3 h-30px">미완료</span>
                    <span>2024.01.01</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </Modal.Body>
        <Modal.Footer>
          <button
            className="btn btn-primary color-3 w-107px btn_sm"
            onClick={() => {
              handleClose2();
              handleShow();
            }}
          >
            저장 및 발행
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal"
        size="md"
        show={show3}
        onHide={handleClose3}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>청구 상세</Modal.Title>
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
                <th>가맹점</th>
                <td className="p-5px ps-10px">하나히어링 강남점</td>
              </tr>
              <tr>
                <th>구분 / 일자</th>
                <td className="p-5px ps-10px">주문 / 2024-01-01</td>
              </tr>
              <tr>
                <th>브랜드</th>
                <td className="p-5px">
                  <select className="form-select">
                    <option>시그니아</option>
                  </select>
                </td>
              </tr>
              <tr>
                <th>내용(모델)</th>
                <td className="p-5px">
                  <div className="my_bills_table_flex">
                    <input
                      type="text"
                      className="form-control"
                      value="시그니아 이어몰드"
                    />
                    <button className="btn btn-success color-2 w-80px btn_sm">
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
                </td>
              </tr>
              <tr>
                <th>수량</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control text-end"
                    value={'2'}
                  />
                </td>
              </tr>
              <tr>
                <th>금액</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control text-end"
                    value={'150,000'}
                  />
                </td>
              </tr>
              <tr>
                <th>비고</th>
                <td className="p-5px">
                  <input type="text" className="form-control" />
                </td>
              </tr>
              <tr>
                <th rowSpan={2}>세금계산서</th>
                <td className="p-5px ps-10px">
                  <span className="color-2">발행</span>
                  <span className="my_height_line">|</span>
                  <span>2024.01.01</span>
                </td>
              </tr>
              <tr>
                <td className="p-5px ps-10px">
                  <div className="my_bills_table_flex_between">
                    <div className="d-flex gap-20px">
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
                          영세
                        </label>
                      </div>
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
                          과세
                        </label>
                      </div>
                    </div>
                    <button
                      className="btn btn-primary w-63px h-30px btn_md ms-5px"
                      onClick={() => {
                        handleClose3();
                        handleShow5();
                      }}
                    >
                      재발행
                    </button>
                    <button className="btn btn-light color-4 w-75px h-30px btn_md">
                      발행취소
                    </button>
                  </div>
                </td>
              </tr>
              <tr>
                <th>납부</th>
                <td className="p-5px">
                  <div className="my_bills_table_flex">
                    <span className="pill_status color-3 h-30px">미완료</span>
                    <span>2024.01.01</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </Modal.Body>
        <Modal.Footer className="flex-center-between py-0">
          <button className="btn btn-light btn_sm w-120px">
            상세 페이지로
          </button>
          <div className="flex-center-end">
            <button className="btn btn-primary color-3 w-60px btn_sm">
              저장
            </button>
          </div>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal"
        size="md"
        show={show4}
        onHide={handleClose4}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>청구 상세</Modal.Title>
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
                <th>가맹점</th>
                <td className="p-5px ps-10px">하나히어링 강남점</td>
              </tr>
              <tr>
                <th>구분 / 일자</th>
                <td className="p-5px ps-10px">주문 / 2024-01-01</td>
              </tr>
              <tr>
                <th>브랜드</th>
                <td className="p-5px">
                  <select className="form-select">
                    <option>시그니아</option>
                  </select>
                </td>
              </tr>
              <tr>
                <th>내용(모델)</th>
                <td className="p-5px">
                  <div className="my_bills_table_flex">
                    <input
                      type="text"
                      className="form-control"
                      value="시그니아 이어몰드"
                    />
                    <button className="btn btn-success color-2 w-80px btn_sm">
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
                </td>
              </tr>
              <tr>
                <th>수량</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control text-end"
                    value={'2'}
                  />
                </td>
              </tr>
              <tr>
                <th>금액</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control text-end"
                    value={'150,000'}
                  />
                </td>
              </tr>
              <tr>
                <th>비고</th>
                <td className="p-5px">
                  <input type="text" className="form-control" />
                </td>
              </tr>
              <tr>
                <th rowSpan={2}>세금계산서</th>
                <td className="p-5px ps-10px">
                  <span className="color-3">미발행</span>
                </td>
              </tr>
              <tr>
                <td className="p-5px ps-10px">
                  <div className="my_bills_table_flex_between">
                    <div className="d-flex gap-20px">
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
                          영세
                        </label>
                      </div>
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
                          과세
                        </label>
                      </div>
                    </div>
                    <button
                      className="btn btn-primary w-63px h-30px btn_md ms-5px"
                      onClick={() => {
                        handleClose4();
                        handleShow5();
                      }}
                    >
                      발행
                    </button>
                  </div>
                </td>
              </tr>
              <tr>
                <th>납부</th>
                <td className="p-5px">
                  <div className="my_bills_table_flex">
                    <span className="pill_status color-3 h-30px">미완료</span>
                    <span>2024.01.01</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </Modal.Body>
        <Modal.Footer className="flex-center-between py-0">
          <button className="btn btn-light btn_sm w-120px">
            상세 페이지로
          </button>
          <div className="flex-center-end">
            <button className="btn btn-primary color-3 w-60px btn_sm">
              저장
            </button>
          </div>
        </Modal.Footer>
      </Modal>

      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container type2"></div>
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish
            breadcrumb={true}
            b_title={'청구서관리'}
            b_text1={'청구서관리'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <div className="flex-start-between">
                <h3 className="page_title mb-20px">청구서관리</h3>
                <div className="title_right_wrap flex-center-between">
                  <div className="frm_row">
                    <label htmlFor="" className="form-label frm_label">
                      가맹점
                    </label>
                    <select className="form-select w-135px">
                      <option>선택</option>
                    </select>
                  </div>
                  <div className="frm_row">
                    <label htmlFor="" className="form-label frm_label ">
                      기간
                    </label>
                    {/* <input type="date" className="form-control w-135px" /> */}
                    <SingleDatepicker
                      className="form-control w-135px"
                      format={'date'}
                    />
                  </div>
                  <button className="btn btn-primary w-107px h-34px btn_md ms-20px">
                    청구서 발행
                  </button>
                </div>
              </div>
              {/* <h3 className="page_title mb-20px">청구서관리</h3> */}

              <div className="filter_wrap">
                <div className="row">
                  <div className="col-md-3 col-12 my_filter_2_5">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        센터명
                      </label>
                      <select className="form-select w-200px">
                        <option>하나히어링 강남점</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-2 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        구분
                      </label>
                      <select className="form-select w-135px">
                        <option>전체</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-3 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        일자
                      </label>
                      <RangeDatepicker
                        className={'w-135px'}
                        classNameEnd={'w-135px'}
                      />
                    </div>
                  </div>
                  <div className="col-md-3 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        검색어
                      </label>
                      <input
                        type="text"
                        className="form-control ms-5px w-232px"
                        placeholder="브랜드/내용"
                      />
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
                          납부 완료 제외
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3 col-12 my_filter_19">
                    <div className="frm_row d-flex justify-content-end">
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
              </div>

              <div className="card mycard">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading mb-20px">청구서 목록</h3>
                  </div>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '190px' }} />
                        <col style={{ width: '110px' }} />
                        <col style={{ width: '130px' }} />
                        <col style={{ width: '300px' }} />
                        <col style={{ width: '110px' }} />
                        <col style={{ width: '150px' }} />
                        <col style={{ width: '150px' }} />
                        <col style={{ width: '110px' }} />
                        <col style={{ width: '110px' }} />
                        <col />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>센터명</th>
                          <th>구분</th>
                          <th>브랜드</th>
                          <th>내용</th>
                          <th>수량</th>
                          <th>금액</th>
                          <th>일자</th>
                          <th>발행</th>
                          <th>납부</th>
                          <th>비고</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          onClick={() => {
                            handleClose();
                            handleShow4();
                          }}
                          style={{ cursor: 'pointer' }}
                        >
                          <td className="text-center">1</td>
                          <td>하나히어링 강남점</td>
                          <td className="text-center">수리</td>
                          <td className="text-center">ORBIT</td>
                          <td>김청가 고객</td>
                          <td className="text-center">1</td>
                          <td className="text-end">150,000</td>
                          <td className="text-center">2025.07.30</td>
                          <td className="text-center">
                            <span className="pill_status color-4">대기</span>
                          </td>
                          <td className="text-center">
                            <span className="pill_status color-3">미완료</span>
                          </td>
                          <td> </td>
                        </tr>
                        <tr
                          onClick={() => {
                            handleClose();
                            handleShow3();
                          }}
                          style={{ cursor: 'pointer' }}
                        >
                          <td className="text-center">2</td>
                          <td>하나히어링 강남점</td>
                          <td className="text-center">주문</td>
                          <td className="text-center">시그니아</td>
                          <td>시그니아 이어몰드</td>
                          <td className="text-center">2</td>
                          <td className="text-end">150,000</td>
                          <td className="text-center">2025.07.30</td>
                          <td className="text-center">
                            <span className="pill_status color-1">완료</span>
                          </td>
                          <td className="text-center">
                            <span className="pill_status color-1">완료</span>
                          </td>
                          <td> </td>
                        </tr>
                        <tr>
                          <td className="text-center">3</td>
                          <td>하나히어링 강남점</td>
                          <td className="text-center">기타</td>
                          <td className="text-center">-</td>
                          <td>마케팅 및 광고비</td>
                          <td className="text-center">3</td>
                          <td className="text-end">0</td>
                          <td className="text-center">2025.07.30</td>
                          <td className="text-center">
                            <span className="pill_status color-4">대기</span>
                          </td>
                          <td className="text-center">
                            <span className="pill_status color-3">미완료</span>
                          </td>
                          <td> </td>
                        </tr>
                        {[3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr>
                            <td className="text-center">{item + 1}</td>
                            <td>하나히어링 강남점</td>
                            <td className="text-center">수리</td>
                            <td className="text-center">ORBIT</td>
                            <td>김청가 고객</td>
                            <td className="text-center">1</td>
                            <td className="text-end">150,000</td>
                            <td className="text-center">2025.07.30</td>
                            <td className="text-center">
                              <span className="pill_status color-4">대기</span>
                            </td>
                            <td className="text-center">
                              <span className="pill_status color-3">
                                미완료
                              </span>
                            </td>
                            <td> </td>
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
                      <button
                        className="btn btn-primary w-90px btn_md ms-5px"
                        onClick={() => {
                          handleClose();
                          handleShow2();
                        }}
                      >
                        신규 청구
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
