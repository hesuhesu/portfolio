import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const BillInquiryPublish = () => {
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
        className="my_modal modal_bill"
        size="md"
        show={show}
        onHide={handleClose}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>2024년 11월 청구서</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="card card_bill">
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
                    <td className="text-center">PHONAK</td>
                    <td className="text-end">2,050</td>
                  </tr>
                  <tr>
                    <td className="text-center">SIGNIA</td>
                    <td className="text-end">4,000</td>
                  </tr>
                  <tr>
                    <td className="text-center">WIDEX</td>
                    <td className="text-end">1,500</td>
                  </tr>
                  <tr>
                    <td className="text-center">Starkey</td>
                    <td className="text-end">2,050</td>
                  </tr>
                  <tr>
                    <td className="text-center">Beltone</td>
                    <td className="text-end">6,600</td>
                  </tr>
                  <tr>
                    <td className="text-center"></td>
                    <td className="text-end"></td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <td>총 미수액</td>
                    <td className="text-end">14,150원</td>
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
            b_title={'청구서/명세서 조회'}
            b_text1={'청구서/명세서 조회'}
            b_text2={''}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">매출입 현황</h3>

              <div className="filter_wrap lbl_120">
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
                  <div className="col-md-5 col-12"></div>
                  <div className="col-md-2 col-12">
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

              <Tabs defaultActiveKey="청구서" className="my_tabs mb-20px">
                <Tab eventKey="청구서" title="청구서">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <div className="table_stats">
                          검색 결과 <span>18</span>건
                        </div>

                        <div className="table_scroll mb-25px">
                          <table className="table table-bordered my_table">
                            <colgroup>
                              <col style={{ width: '60px' }} />
                              <col />
                              <col style={{ width: '250px' }} />
                              <col style={{ width: '150px' }} />
                            </colgroup>
                            <thead>
                              <tr>
                                <th>No.</th>
                                <th>제목</th>
                                <th>일자</th>
                                <th>상세보기</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                                <tr>
                                  <td className="text-center">{item + 1}</td>
                                  <td>2024년 11월 청구서</td>
                                  <td className="text-center">2024.01.25</td>
                                  <td className="text-center">
                                    <button
                                      className="btn btn-light w-68px btn_xs px-0 m-auto"
                                      onClick={
                                        item % 2 == 0 ? handleShow : handleShow2
                                      }
                                    >
                                      상세보기
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="row mt-25px">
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

                        <div className="table_scroll mb-25px">
                          <table className="table table-bordered my_table">
                            <colgroup>
                              <col style={{ width: '60px' }} />
                              <col />
                              <col style={{ width: '250px' }} />
                              <col style={{ width: '150px' }} />
                            </colgroup>
                            <thead>
                              <tr>
                                <th>No.</th>
                                <th>제목</th>
                                <th>일자</th>
                                <th>상세보기</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                                <tr>
                                  <td className="text-center">{item + 1}</td>
                                  <td>2024년 11월 청구서</td>
                                  <td className="text-center">2024.01.25</td>
                                  <td className="text-center">
                                    <button className="btn btn-light w-68px btn_xs px-0 m-auto">
                                      상세보기
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="row mt-25px">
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
                    </div>
                  </div>
                </Tab>
              </Tabs>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
