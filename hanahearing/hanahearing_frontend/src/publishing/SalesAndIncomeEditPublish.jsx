import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const SalesAndIncomeEditPublish = () => {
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
            src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_ok.svg'}
            alt=""
          />
          <p className="p_malert">삭제되었습니다.</p>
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
          <Modal.Title>경고</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={
              process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'
            }
            alt=""
          />
          <p className="p_malert">삭제하시겠습니까?</p>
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
            확인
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
            b_title={'매출입관리'}
            b_text1={'매입관리'}
            b_text2={''}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">매입관리</h3>

              <div className="filter_wrap">
                <div className="row">
                  <div className="col-md-5 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        기간
                      </label>
                      <RangeDatepicker
                        className={'w-135px'}
                        classNameEnd={'w-135px'}
                        showButtons={true}
                      />
                    </div>
                  </div>
                  <div className="col-md-3 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        매입종류
                      </label>
                      <select className="form-select w-200px">
                        <option>전체</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-4 col-12">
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

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">매입 목록</h3>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '381px' }} />
                        <col style={{ width: '380px' }} />
                        <col style={{ width: '379px' }} />
                        <col />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>매입명</th>
                          <th>매입종류</th>
                          <th>금액(원)</th>
                          <th>일자</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr>
                            <td className="text-center">{item + 1}</td>
                            <td>온라인 광고</td>
                            <td>마케팅 및 광고비</td>
                            <td className="text-end">300,000</td>
                            <td className="text-center">2024.12.05</td>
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
                        className="btn btn-primary color-2 w-90px btn_md"
                        disabled
                      >
                        매입 등록
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">매입 정보</h3>
                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '33.7%' }} />
                        <col style={{ width: '200px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>매입명</th>
                          <td className="px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <th>매입종류</th>
                          <td className="px-5px">
                            <input type="text" className="form-control" />
                          </td>
                        </tr>
                        <tr>
                          <th>금액(원)</th>
                          <td className="px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <th>일자</th>
                          <td className="px-5px">
                            <input type="date" className="form-control" />
                          </td>
                        </tr>
                        <tr className="h-85px">
                          <th>메모</th>
                          <td className="p-5px" colSpan={3}>
                            <textarea
                              className="form-control"
                              rows={3}
                            ></textarea>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="row mt-25px">
                    <div className="col-12 d-flex align-items-center justify-content-end">
                      <button className="btn btn-light color-2 w-90px btn_md">
                        수정
                      </button>
                      <button
                        className="btn btn-danger w-90px btn_md ms-5px"
                        onClick={handleShow}
                      >
                        삭제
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
