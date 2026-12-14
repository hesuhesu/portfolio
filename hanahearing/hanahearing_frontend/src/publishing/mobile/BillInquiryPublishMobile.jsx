import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { MobileHeaderPublish } from './MobileHeaderPublish';
import { MobileFooterPublish } from './MobileFooterPublish';

export const BillInquiryPublishMobile = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [show2, setShow2] = useState(false);
  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);
  return (
    <>
      <Modal
        className="my_modal"
        size="md"
        show={show2}
        onHide={handleClose2}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>2024년 11월 명세서</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="w-100"
            src={process.env.PUBLIC_URL + '/assets/images/pdf-2.png'}
            alt=""
          />
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-success color-2 btn_sm w-60px">
            출력
          </button>
          <button className="btn btn-primary btn_sm w-60px ms-5px">확인</button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal"
        // className="modal_bill"
        size="md"
        show={show}
        onHide={handleClose}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>2024년 11월 청구서</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="card card_bill mobile-card-modal">
            <div className="card-header">
              <div className="card-title">
                (주)하나히어링 성동센터 11월 대금 청구서
              </div>
            </div>
            <div className="card-body">
              <table className="table w-100 table_bill">
                <colgroup>
                  <col style={{ width: '45%' }} />
                  <col />
                </colgroup>
                <tbody>
                  <tr>
                    <td className="text-center">제조사</td>
                    <td className="text-end pe-5">금액</td>
                  </tr>
                  <tr>
                    <td className="ps-20px">PHONAK</td>
                    <td className="text-end">2,050</td>
                  </tr>
                  <tr>
                    <td className="ps-20px">SIGNIA</td>
                    <td className="text-end">4,000</td>
                  </tr>
                  <tr>
                    <td className="ps-20px">WIDEX</td>
                    <td className="text-end">1,500</td>
                  </tr>
                  <tr>
                    <td className="ps-20px">Starkey</td>
                    <td className="text-end">2,050</td>
                  </tr>
                  <tr>
                    <td className="ps-20px">Beltone</td>
                    <td className="text-end">6,600</td>
                  </tr>
                  <tr>
                    <td className="text-center"></td>
                    <td className="text-end "></td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <td className="ps-20px">총 미수액</td>
                    <td className="text-end pe-20px">14,150원</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-success color-4 btn_sm w-60px">
            출력
          </button>
          <button className="btn btn-primary btn_sm w-60px ms-5px">확인</button>
        </Modal.Footer>
      </Modal>
      <div className="mobile-wrapper">
        <div className="">
          <MobileHeaderPublish />
        </div>
        <div className="content_container">
          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-15px">청구서 목록</h3>

              <div className="filter_wrap mobile_f_wrapper">
                <div className="row">
                  <div className="mobile_filter_wrap f-medium">
                    <label htmlFor="" className="form-label frm_label">
                      기간
                    </label>
                    <div className="frm_field input_date mobile-date">
                      <input type="date" className="form-control" />
                      <div className="mobile-input-wrap">
                        <span className="txt_range">-</span>
                        <input type="date" className="form-control me-0" />
                      </div>
                      <div className="frm_row d-flex justify-content-end mt-15px">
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
                    </div>
                  </div>
                </div>
              </div>

              <Tabs defaultActiveKey="청구서" className="my_tabs mb-20px">
                <Tab eventKey="청구서" title="청구서">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <div className="table_stats">
                          검색 결과 <span>18</span>건
                        </div>

                        <table className="table table-bordered my_table mw-unset m-0 my_mobile_table">
                          <colgroup>
                            <col style={{ width: '33.3%' }} />
                            <col />
                          </colgroup>
                          <tbody className="border-4n">
                            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                              <>
                                <tr>
                                  <th>No.</th>
                                  <td className="p-5px">{item + 1}</td>
                                </tr>
                                <tr>
                                  <th>제목</th>
                                  <td className="p-5px">2024년 11월 청구서</td>
                                </tr>
                                <tr>
                                  <th>일자</th>
                                  <td className="p-5px">2024.10.04</td>
                                </tr>
                                <tr>
                                  <th>상세보기</th>
                                  <td className="p-5px">
                                    <button
                                      className="btn btn-light w-68px btn_xs px-0"
                                      onClick={handleShow}
                                    >
                                      상세보기
                                    </button>
                                  </td>
                                </tr>
                              </>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div
                      className="row mt-25px mobile-pagination"
                      style={{ marginTop: '15px' }}
                    >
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
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="명세서" title="명세서">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <div className="table_stats">
                          검색 결과 <span>18</span>건
                        </div>

                        <table className="table table-bordered my_table mw-unset m-0 my_mobile_table">
                          <colgroup>
                            <col style={{ width: '33.3%' }} />
                            <col />
                          </colgroup>
                          <tbody className="border-4n">
                            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                              <>
                                <tr>
                                  <th>No.</th>
                                  <td className="p-5px">{item + 1}</td>
                                </tr>
                                <tr>
                                  <th>제목</th>
                                  <td className="p-5px">2024년 11월 명세서</td>
                                </tr>
                                <tr>
                                  <th>일자</th>
                                  <td className="p-5px">2024.10.04</td>
                                </tr>
                                <tr>
                                  <th>상세보기</th>
                                  <td className="p-5px">
                                    <button
                                      className="btn btn-light w-68px btn_xs px-0"
                                      onClick={handleShow2}
                                    >
                                      상세보기
                                    </button>
                                  </td>
                                </tr>
                              </>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div
                      className="row mt-25px mobile-pagination"
                      style={{ marginTop: '15px' }}
                    >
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
                    </div>
                  </div>
                </Tab>
              </Tabs>
            </div>
            {/* <FooterPublish /> */}
            <MobileFooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
