import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FilesTreePublish } from './common/FilesTreePublish';
import { FooterPublish } from './common/FooterPublish';

export const AffiliateManagePublish2 = () => {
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
          <p className="p_malert">비활성화 하시겠습니까?</p>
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
          <MenuPublish />
        </div>
        <div className="content_container">
          <HeaderPublish
            breadcrumb={true}
            b_title={'가맹점 관리'}
            b_text1={'가맹점관리'}
            b_text2={'가맹점 정보'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">상품분류</h3>
              <div className="page_leftbar">
                <div className="page_left_container">
                  <div className="card mycard">
                    <div className="card-body">
                      <div className="d-flex align-items-start justify-content-between mb-15px">
                        <h3 className="card_heading">가맹점 목록</h3>
                        <button className="btn btn-light color-3 w-54px btn_xs ms-20px">
                          추가
                        </button>
                      </div>

                      <FilesTreePublish
                        file={{
                          id: 1,
                          name: '전체',
                          open: true,
                          children: [
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                          ],
                        }}
                        depth={1}
                      />
                    </div>
                  </div>
                </div>
                <div className="page_right_container">
                  <Tabs
                    defaultActiveKey="직원 정보"
                    className="my_tabs mb-20px"
                  >
                    <Tab eventKey="매출입 현황" title="매출입 현황">
                      <div className="tab-content"></div>
                    </Tab>
                    <Tab eventKey="직원 정보" title="직원 정보">
                      <div className="tab-content">
                        <div className="branch_box">하나히어링 강남점</div>
                        <div className="card mycard">
                          <div className="card-body">
                            <div className="d-flex align-items-start justify-content-between mb-20px">
                              <h3 className="card_heading">직원 목록</h3>
                            </div>
                            <div className="flex-center-between mb-15px">
                              <div className="table_stats mb-0">
                                검색 결과 <span>18</span>건
                              </div>
                              <select className="form-select w-135px">
                                <option>전체</option>
                              </select>
                            </div>

                            <div className="table_scroll mb-25px">
                              <table className="table table-bordered my_table">
                                <colgroup>
                                  <col style={{ width: '6.5%' }} />
                                  <col style={{ width: '18.67%' }} />
                                  <col style={{ width: '18.67%' }} />
                                  <col style={{ width: '18.67%' }} />
                                  <col style={{ width: '18.67%' }} />
                                  <col />
                                </colgroup>
                                <thead>
                                  <tr>
                                    <th>No.</th>
                                    <th>아이디</th>
                                    <th>이름</th>
                                    <th>핸드폰 번호</th>
                                    <th>직급</th>
                                    <th>사용여부</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td className="text-center">1</td>
                                    <td className="text-center">Serfl20</td>
                                    <td className="text-center">강지라</td>
                                    <td className="text-center">
                                      010-1234-5678
                                    </td>
                                    <td className="text-center">가맹점주</td>
                                    <td className="text-center">
                                      <span className="pill_status color-4">
                                        활성
                                      </span>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="text-center">2</td>
                                    <td className="text-center">Serfl20</td>
                                    <td className="text-center">강지라</td>
                                    <td className="text-center">
                                      010-1234-5678
                                    </td>
                                    <td className="text-center">가맹점주</td>
                                    <td className="text-center">
                                      <span className="pill_status color-4">
                                        활성
                                      </span>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="text-center">3</td>
                                    <td className="text-center">Serfl20</td>
                                    <td className="text-center">강지라</td>
                                    <td className="text-center">
                                      010-1234-5678
                                    </td>
                                    <td className="text-center">가맹점주</td>
                                    <td className="text-center">
                                      <span className="pill_status color-4">
                                        활성
                                      </span>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="text-center">4</td>
                                    <td className="text-center">Serfl20</td>
                                    <td className="text-center">강지라</td>
                                    <td className="text-center">
                                      010-1234-5678
                                    </td>
                                    <td className="text-center">가맹점주</td>
                                    <td className="text-center">
                                      <span className="pill_status color-4">
                                        활성
                                      </span>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="text-center">5</td>
                                    <td className="text-center">Serfl20</td>
                                    <td className="text-center">강지라</td>
                                    <td className="text-center">
                                      010-1234-5678
                                    </td>
                                    <td className="text-center">가맹점주</td>
                                    <td className="text-center">
                                      <span className="pill_status color-3">
                                        비활성
                                      </span>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <div className="row">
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
                              <div className="col-4 flex-center-end">
                                <button className="btn btn-light color-3 btn_sm w-120px">
                                  엑셀 다운로드
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="card mycard mt-20px">
                          <div className="card-body">
                            <h3 className="card_heading mb-20px">
                              직원 상세 정보
                            </h3>
                            <div className="table_scroll mb-20px">
                              <table className="table table-bordered my_table table_detail">
                                <colgroup>
                                  <col style={{ width: '200px' }} />
                                  <col style={{ width: '33.7%' }} />
                                  <col style={{ width: '200px' }} />
                                  <col />
                                </colgroup>
                                <tbody>
                                  <tr>
                                    <th>아이디</th>
                                    <td>lol9029</td>
                                    <th>이름</th>
                                    <td>강준석</td>
                                  </tr>
                                  <tr>
                                    <th>센터</th>
                                    <td colSpan={3}>하나히어링 강남점</td>
                                  </tr>
                                  <tr>
                                    <th>이메일</th>
                                    <td>lol9029@gmail.com</td>
                                    <th>휴대전화</th>
                                    <td>010-1234-5678</td>
                                  </tr>
                                  <tr>
                                    <th>직원</th>
                                    <td>직원</td>
                                    <th>등록일</th>
                                    <td>2024.10.21</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>

                            <div className="flex-center-end">
                              <button
                                className="btn btn-dark w-90px btn_md"
                                onClick={handleShow}
                              >
                                비활성화
                              </button>
                              <button className="btn btn-light color-2 w-90px btn_md ms-5px">
                                수정
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="card mycard mt-20px">
                          <div className="card-body">
                            <h3 className="card_heading mb-20px">
                              직원 상세 정보
                            </h3>
                            <div className="table_scroll mb-20px">
                              <table className="table table-bordered my_table table_detail">
                                <colgroup>
                                  <col style={{ width: '200px' }} />
                                  <col style={{ width: '33.7%' }} />
                                  <col style={{ width: '200px' }} />
                                  <col />
                                </colgroup>
                                <tbody>
                                  <tr>
                                    <th>아이디</th>
                                    <td>lol9029</td>
                                    <th>이름</th>
                                    <td>강준석</td>
                                  </tr>
                                  <tr>
                                    <th>센터</th>
                                    <td colSpan={3}>
                                      <div className="flex-center-between">
                                        <ul className="tbl_list_tokens">
                                          <li>
                                            하나히어링 강남점
                                            <button className="btn btn-default p-0">
                                              <img
                                                src={
                                                  process.env.PUBLIC_URL +
                                                  '/assets/icons/icon_btn_del_file.svg'
                                                }
                                                alt=""
                                              />
                                            </button>
                                          </li>
                                          <li>
                                            하나히어링 강남점
                                            <button className="btn btn-default p-0">
                                              <img
                                                src={
                                                  process.env.PUBLIC_URL +
                                                  '/assets/icons/icon_btn_del_file.svg'
                                                }
                                                alt=""
                                              />
                                            </button>
                                          </li>
                                        </ul>
                                        <button className="btn btn-light color-3 w-54px px-0 w-xs">
                                          추가
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <th>휴대전화</th>
                                    <td>010-1234-5678</td>
                                    <th>직급</th>
                                    <td>직원</td>
                                  </tr>
                                  <tr>
                                    <th>이메일</th>
                                    <td>lol9029@gmail.com</td>
                                    <th>등록일</th>
                                    <td>2022.03.17</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>

                            <div className="flex-center-end">
                              <button className="btn btn-primary color-3 w-90px btn_md">
                                저장
                              </button>
                              <button className="btn btn-light color-4 w-90px btn_md ms-5px">
                                취소
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Tab>
                    <Tab eventKey="계약서 관리" title="계약서 관리">
                      <div className="tab-content"></div>
                    </Tab>
                  </Tabs>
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
