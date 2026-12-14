import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';

export const UploadCustomerDataPublish = () => {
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
          <p className="p_malert">처리되었습니다.</p>
        </Modal.Body>
        <Modal.Footer className="p-0">
          <button
            className="btn btn-primary btn_malert_single btn_alert_full"
            onClick={() => {
              handleClose3();
              handleShow();
            }}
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
          <p className="p_malert">작업이 취소되었습니다.</p>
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
          <p className="p_malert">
            고정미 고객의 2번 보청기 정보가
            <br />
            상품정보가 확인되지 않습니다.
          </p>
        </Modal.Body>
        <Modal.Footer className="alert_footer">
          <button
            className="btn btn-light btn_malert_single w-50 m-0"
            onClick={() => {
              handleClose();
            }}
          >
            취소
          </button>
          <button
            className="btn btn-primary btn_malert_single w-50 m-0"
            onClick={() => {
              handleClose();
              handleShow2();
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
            b_title={'고객관리'}
            b_text1={'고객관리'}
            b_text2={'고객자료 업로드'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">고객자료 업로드</h3>

              <div className="filter_wrap">
                <div className="row">
                  <div className="col-md-4 col-12">
                    <div className="frm_row">
                      <label
                        htmlFor=""
                        className="form-label frm_label w-120px mw-unset"
                      >
                        Excel 파일 업로드
                      </label>
                      <input type="text" className="form-control w-300px" />
                      <button className="btn btn-success w-80px btn_sm ms-5px">
                        파일선택
                      </button>
                    </div>
                  </div>
                  <div className="col-md-8 col-12">
                    <div className="frm_row d-flex justify-content-end">
                      <button className="btn btn-light color-3 w-120px btn_md">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/ico_download.svg'
                          }
                          alt=""
                          className="me-5px"
                        />
                        샘플 파일 다운
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card mycard">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">고객자료 업로드 목록</h3>
                  <div className="table_stats">고객정보</div>

                  <div className="table_scroll mb-25px">
                    <table
                      className="table table-bordered my_table"
                      style={{ minWidth: '3200px' }}
                    >
                      <colgroup>
                        <col style={{ width: '140px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '300px' }} />
                        <col style={{ width: '200px' }} />
                        <col />
                        <col />
                        <col />
                        <col />
                        <col />
                        <col />
                        <col />
                        <col />
                        <col />
                        <col />
                        <col />
                        <col />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>이름</th>
                          <th>구분</th>
                          <th>가입일</th>
                          <th>성별</th>
                          <th>생년월일</th>
                          <th>장애정도</th>
                          <th>보조기기 수급일</th>
                          <th>우편번호</th>
                          <th>주소</th>
                          <th>주연락처</th>
                          <th>보조연락처</th>
                          <th>R구입년월일</th>
                          <th>R제조사</th>
                          <th>R시리얼</th>
                          <th>R비고</th>
                          <th>L구입년월일</th>
                          <th>L제조사</th>
                          <th>L시리얼</th>
                          <th>L비고</th>
                          <th>참고</th>
                          <th>담당직원</th>
                          <th>담당매장</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr className={item == 0 ? 'grey' : ''}>
                            <td className="text-center">김태현</td>
                            <td className="text-center"></td>
                            <td className="text-center">2020.02.01</td>
                            <td className="text-center">남</td>
                            <td className="text-center">1990.04.28</td>
                            <td className="text-center"></td>
                            <td className="text-center">2025.04.28</td>
                            <td className="text-center">23053</td>
                            <td className="">인천 옹진군 영흥면 기리211</td>
                            <td className="text-center">(본인)010-0000-0000</td>
                            <td className="text-center">
                              (보호자)000-0000-0000
                            </td>
                            <td className="text-center">2025-02-21</td>
                            <td className="text-center">스타키</td>
                            <td className="text-center">211545</td>
                            <td className="text-center">없음</td>
                            <td className="text-center">2025-02-21</td>
                            <td className="text-center">밸톤</td>
                            <td className="text-center">565656</td>
                            <td className="text-center"></td>
                            <td className="text-center">지방</td>
                            <td className="text-center">홍길동</td>
                            <td className="text-center">강남점</td>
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
                          <li className="pg_nav">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_first_disabled.png'
                              }
                              alt="First Page"
                              className=""
                            />
                          </li>
                          <li className="pg_nav">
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
                        className="btn btn-primary w-90px btn_md"
                        onClick={handleShow3}
                      >
                        업로드
                      </button>
                      <button className="btn btn-light color-4 w-90px btn_md ms-5px">
                        취소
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
