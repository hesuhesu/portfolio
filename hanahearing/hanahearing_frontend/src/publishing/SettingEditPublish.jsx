import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';

export const SettingEditPublish = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [key, setKey] = useState('설정');

  return (
    <>
      <Modal
        className="modal_alert modal_setting"
        show={show}
        onHide={handleClose}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>권한 그룹명 등록</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input
            type="text"
            className="form-control w-100"
            value={'기본관리자'}
          />
        </Modal.Body>
        <Modal.Footer className="py-0 h-65px">
          <button className="btn btn-light color-2 w-60px btn_sm">변경</button>
          <button className="btn btn-light color-4 w-60px btn_sm">취소</button>
        </Modal.Footer>
      </Modal>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          {/* <div className="menu_logo_container type2"></div> */}
          <MenuPublish />
        </div>
        <div className="content_container">
          <HeaderPublish breadcrumb={true} b_title={'설정'} b_text1={'설정'} />

          <div className="content_wrapper">
            <div className="content_body">
              {key == '설정' && <h3 className="page_title mb-20px">설정</h3>}
              {key == '권한 설정' && (
                <h3 className="page_title mb-20px">권한 설정</h3>
              )}

              <Tabs
                className="my_tabs mb-20px"
                activeKey={key}
                onSelect={(k) => setKey(k)}
              >
                <Tab eventKey="설정" title="설정">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <div className="table_scroll mb-20px">
                          <table className="table table-bordered my_table table_detail">
                            <colgroup>
                              <col style={{ width: '305px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr>
                                <th>세금계산서 발행일자(예치금)</th>
                                <td>
                                  <div className="d-flex align-items-center">
                                    매월
                                    <select className="form-select w-100px mx-5px">
                                      <option></option>
                                    </select>
                                    일
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <th>건강보험공단 팩스 번호</th>
                                <td className="px-5px">
                                  <input type="text" className="form-control" />
                                </td>
                              </tr>
                              <tr>
                                <th>카드 수수료</th>
                                <td className="px-5px">
                                  <div className="d-flex align-items-center">
                                    <input
                                      type="text"
                                      className="form-control me-5px"
                                    />
                                    %
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <th>
                                  청구서 발행일자(세금계산서 발행일자-후입금)
                                </th>
                                <td>
                                  <div className="d-flex align-items-center">
                                    매월
                                    <select className="form-select w-100px mx-5px">
                                      <option></option>
                                    </select>
                                    일
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <th>월간 거래명세서 발행일자</th>
                                <td>
                                  <div className="d-flex align-items-center">
                                    매월
                                    <select className="form-select w-100px mx-5px">
                                      <option></option>
                                    </select>
                                    일
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div className="flex-center-end">
                          <button className="btn btn-primary color-3 w-90px btn_md">
                            저장
                          </button>
                          <button className="btn btn-light color-4 w-90px btn_md">
                            취소
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="권한 설정" title="권한 설정">
                  <div className="page_leftbar">
                    <div className="page_left_container h-885px">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="d-flex align-items-start justify-content-between mb-15px">
                            <h3 className="card_heading">권한 목록</h3>
                            <button
                              className="btn btn-light color-3 w-54px btn_xs ms-20px"
                              onClick={handleShow}
                            >
                              추가
                            </button>
                          </div>
                          <ul className="list_setting_edit">
                            <li className="active">
                              <div>기본관리자(모든 권한)</div>
                              <button className="btn btn-default p-0">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/ico_fix.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </li>
                            <li>
                              <div>본점</div>
                              <button className="btn btn-default p-0">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/ico_fix.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </li>
                            <li>
                              <div>가맹점 점주</div>
                              <button className="btn btn-default p-0">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/ico_fix.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </li>
                            <li>
                              <div>가맹점 직원</div>
                              <button className="btn btn-default p-0">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/ico_fix.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="page_right_container">
                      <div className="tab-content">
                        <div className="card mycard">
                          <div className="card-body">
                            <h3 className="card_heading mb-20px">
                              권한 설정 상세
                            </h3>
                            <div className="table_scroll mb-20px">
                              <table className="table table-bordered my_table table_detail">
                                <colgroup>
                                  <col style={{ width: '200px' }} />
                                  <col style={{ width: '415px' }} />
                                  <col style={{ width: '200px' }} />
                                  <col />
                                </colgroup>
                                <tbody>
                                  <tr>
                                    <th>상세 권한 설정</th>
                                    <td colSpan={3}>
                                      <div className="d-flex align-items-center gap-15px">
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
                                            본점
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
                                            가맹점
                                          </label>
                                        </div>
                                      </div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <th>고객관리</th>
                                    <td>
                                      <div className="d-flex align-items-center gap-15px">
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault1"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault1"
                                          >
                                            읽기
                                          </label>
                                        </div>
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault2"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault2"
                                          >
                                            쓰기
                                          </label>
                                        </div>
                                      </div>
                                    </td>
                                    <th>상품관리</th>
                                    <td>
                                      <div className="d-flex align-items-center gap-15px">
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault1"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault1"
                                          >
                                            읽기
                                          </label>
                                        </div>
                                      </div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <th>발주관리</th>
                                    <td>
                                      <div className="d-flex align-items-center gap-15px">
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault1"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault1"
                                          >
                                            읽기
                                          </label>
                                        </div>
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault2"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault2"
                                          >
                                            쓰기
                                          </label>
                                        </div>
                                      </div>
                                    </td>
                                    <th>자료실</th>
                                    <td>
                                      <div className="d-flex align-items-center gap-15px">
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault1"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault1"
                                          >
                                            읽기
                                          </label>
                                        </div>
                                      </div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <th>입고처리</th>
                                    <td>
                                      <div className="d-flex align-items-center gap-15px">
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault1"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault1"
                                          >
                                            읽기
                                          </label>
                                        </div>
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault2"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault2"
                                          >
                                            쓰기
                                          </label>
                                        </div>
                                      </div>
                                    </td>
                                    <th>1:1 문의</th>
                                    <td>
                                      <div className="d-flex align-items-center gap-15px">
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault1"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault1"
                                          >
                                            읽기
                                          </label>
                                        </div>
                                      </div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <th>판매관리</th>
                                    <td>
                                      <div className="d-flex align-items-center gap-15px">
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault1"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault1"
                                          >
                                            읽기
                                          </label>
                                        </div>
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault2"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault2"
                                          >
                                            쓰기
                                          </label>
                                        </div>
                                      </div>
                                    </td>
                                    <th>공지사항</th>
                                    <td>
                                      <div className="d-flex align-items-center gap-15px">
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault1"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault1"
                                          >
                                            읽기
                                          </label>
                                        </div>
                                      </div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <th>반품관리</th>
                                    <td>
                                      <div className="d-flex align-items-center gap-15px">
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault1"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault1"
                                          >
                                            읽기
                                          </label>
                                        </div>
                                      </div>
                                    </td>
                                    <th>예치금/후입금</th>
                                    <td>
                                      <div className="d-flex align-items-center gap-15px">
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault1"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault1"
                                          >
                                            읽기
                                          </label>
                                        </div>
                                      </div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <th>수리관리</th>
                                    <td>
                                      <div className="d-flex align-items-center gap-15px">
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault1"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault1"
                                          >
                                            읽기
                                          </label>
                                        </div>
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault2"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault2"
                                          >
                                            쓰기
                                          </label>
                                        </div>
                                      </div>
                                    </td>
                                    <th>매입등록</th>
                                    <td>
                                      <div className="d-flex align-items-center gap-15px">
                                        <div className="form-check p-0">
                                          <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            id="flexCheckDefault1"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexCheckDefault1"
                                          >
                                            읽기
                                          </label>
                                        </div>
                                      </div>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-light color-2 w-90px btn_md">
                                수정
                              </button>
                              <button className="btn btn-danger w-90px btn_md ms-5px">
                                삭제
                              </button>
                            </div>
                            {/* 
                              <div className="flex-center-end">
                                <button className="btn btn-primary color-3 w-90px btn_md">저장</button>
                                <button className="btn btn-light color-4 w-90px btn_md ms-5px">취소</button>
                              </div> 
                              */}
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
