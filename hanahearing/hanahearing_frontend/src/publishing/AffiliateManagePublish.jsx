import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FilesTreePublish } from './common/FilesTreePublish';
import { FooterPublish } from './common/FooterPublish';

export const AffiliateManagePublish = () => {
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
                  <div className="card mycard h-1536px">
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
                    defaultActiveKey="매출입 현황"
                    className="my_tabs mb-20px"
                  >
                    <Tab eventKey="매출입 현황" title="매출입 현황">
                      <div className="tab-content">
                        <div className="card mycard mb-20px">
                          <div className="card-body">
                            <h3 className="card_heading mb-20px">기본정보</h3>
                            <div className="table_scroll">
                              <table className="table table-bordered my_table table_detail">
                                <colgroup>
                                  <col style={{ width: '200px' }} />
                                  <col style={{ width: '33.7%' }} />
                                  <col style={{ width: '200px' }} />
                                  <col />
                                </colgroup>
                                <tbody>
                                  <tr>
                                    <th>
                                      센터명<span className="required">*</span>
                                    </th>
                                    <td>하나히어링 강남점</td>
                                    <th>구분</th>
                                    <td>C001</td>
                                  </tr>
                                  <tr>
                                    <th>
                                      대표자<span className="required">*</span>
                                    </th>
                                    <td>강동훈</td>
                                    <th>
                                      휴대전화
                                      <span className="required">*</span>
                                    </th>
                                    <td>010-1234-5678</td>
                                  </tr>
                                  <tr>
                                    <th>
                                      이메일<span className="required">*</span>
                                    </th>
                                    <td>test@naver.com</td>
                                    <th>사업자 등록번호</th>
                                    <td></td>
                                  </tr>
                                  <tr>
                                    <th>가맹점 갱신일자</th>
                                    <td>2025.01.09</td>
                                    <th>가맹계약서 작성상태</th>
                                    <td>작성중</td>
                                  </tr>
                                  <tr className="h-85px">
                                    <th>주소</th>
                                    <td colSpan={3}>
                                      <div className="d-flex mb-25px">
                                        <div className="zip me-10px">31228</div>
                                        <div className="addr1">
                                          서울특별시 강남구 테헤란로 111
                                        </div>
                                      </div>
                                      <div className="addr2">
                                        준경타워 8층 801호
                                      </div>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>

                        <div className="card mycard mb-20px">
                          <div className="card-body">
                            <h3 className="card_heading mb-20px">
                              정보 공개서 등 열람일
                            </h3>
                            <div className="table_scroll">
                              <table className="table table-bordered my_table table_detail">
                                <colgroup>
                                  <col style={{ width: '200px' }} />
                                  <col style={{ width: '33.7%' }} />
                                  <col style={{ width: '200px' }} />
                                  <col />
                                </colgroup>
                                <tbody>
                                  <tr>
                                    <th>가맹계약서 열람일</th>
                                    <td>2024-12-01</td>
                                    <th>정보공개서 열람일</th>
                                    <td>2024-12-01</td>
                                  </tr>
                                  <tr>
                                    <th>가맹계약서 작성 가능일자</th>
                                    <td>2024-12-15</td>
                                    <th>인근 가맹점 현황문서 열람일</th>
                                    <td>2024-12-01</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>

                        <div className="card mycard mb-20px">
                          <div className="card-body">
                            <h3 className="card_heading mb-20px">CMS 등록</h3>
                            <div className="table_scroll">
                              <table className="table table-bordered my_table table_detail">
                                <colgroup>
                                  <col style={{ width: '200px' }} />
                                  <col style={{ width: '33.7%' }} />
                                  <col style={{ width: '200px' }} />
                                  <col />
                                </colgroup>
                                <tbody>
                                  <tr>
                                    <th>광고비</th>
                                    <td className="text-end">
                                      300,000<span className="td_unit">원</span>
                                    </td>
                                    <th>등록일자</th>
                                    <td>2024-12-01</td>
                                  </tr>
                                  <tr>
                                    <th>로열티</th>
                                    <td className="text-end">
                                      150,000<span className="td_unit">원</span>
                                    </td>
                                    <th>등록일자</th>
                                    <td>2024-12-01</td>
                                  </tr>
                                  <tr>
                                    <th>ERP관리비</th>
                                    <td className="text-end">
                                      70,000<span className="td_unit">원</span>
                                    </td>
                                    <th>등록일자</th>
                                    <td>2024-12-01</td>
                                  </tr>
                                  <tr>
                                    <th>기타</th>
                                    <td className="text-end">
                                      70,000<span className="td_unit">원</span>
                                    </td>
                                    <th>등록일자</th>
                                    <td>2024-12-01</td>
                                  </tr>
                                  <tr>
                                    <th></th>
                                    <td className="text-end"></td>
                                    <th>해지일자</th>
                                    <td>2024-12-01</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>

                        <div className="card mycard mb-20px">
                          <div className="card-body">
                            <h3 className="card_heading mb-20px">비용 관리</h3>
                            <div className="table_scroll">
                              <table className="table table-bordered my_table table_detail">
                                <colgroup>
                                  <col style={{ width: '200px' }} />
                                  <col style={{ width: '33.7%' }} />
                                  <col style={{ width: '200px' }} />
                                  <col />
                                </colgroup>
                                <tbody>
                                  <tr>
                                    <th>계약이행보증금</th>
                                    <td className="text-end">
                                      1,000,000
                                      <span className="td_unit">원</span>
                                    </td>
                                    <th>3D도면</th>
                                    <td className="text-end">
                                      250,000<span className="td_unit">원</span>
                                    </td>
                                  </tr>
                                  <tr>
                                    <th>방음부스</th>
                                    <td className="text-end">
                                      6,000,000
                                      <span className="td_unit">원</span>
                                    </td>
                                    <th>청력검사기</th>
                                    <td className="text-end">
                                      6,000,000
                                      <span className="td_unit">원</span>
                                    </td>
                                  </tr>
                                  <tr>
                                    <th>360음향스피커</th>
                                    <td className="text-end">
                                      2,000,000
                                      <span className="td_unit">원</span>
                                    </td>
                                    <th>하이프로노아링크</th>
                                    <td className="text-end">
                                      1,500,000
                                      <span className="td_unit">원</span>
                                    </td>
                                  </tr>
                                  <tr>
                                    <th>3D스캐너</th>
                                    <td className="text-end">
                                      3,500,000
                                      <span className="td_unit">원</span>
                                    </td>
                                    <th></th>
                                    <td className="text-end"></td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>

                        <div className="card mycard mb-20px">
                          <div className="card-body">
                            <h3 className="card_heading mb-20px">자격증</h3>
                            <div className="table_scroll">
                              <table className="table table-bordered my_table table_detail">
                                <colgroup>
                                  <col style={{ width: '200px' }} />
                                  <col style={{ width: '33.7%' }} />
                                  <col style={{ width: '200px' }} />
                                  <col />
                                </colgroup>
                                <tbody>
                                  <tr>
                                    <th>자격증1</th>
                                    <td>청능사</td>
                                    <th>자격증2</th>
                                    <td></td>
                                  </tr>
                                  <tr>
                                    <th>수료증1</th>
                                    <td>7대 피팅</td>
                                    <th>등록일자</th>
                                    <td>2024-12-01</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>

                        <div className="row gx-20px mb-20px">
                          <div className="col-6 d-flex align-items-stretch">
                            <div className="card mycard">
                              <div className="card-body">
                                <h3 className="card_heading mb-20px">
                                  수리장비
                                </h3>
                                <div className="table_scroll">
                                  <table className="table table-bordered my_table table_detail mw-unset">
                                    <colgroup>
                                      <col style={{ width: '200px' }} />
                                      <col />
                                    </colgroup>
                                    <tbody>
                                      <tr>
                                        <th>대금수령</th>
                                        <td>완료</td>
                                      </tr>
                                      <tr>
                                        <th>납품완료</th>
                                        <td>완료</td>
                                      </tr>
                                      <tr>
                                        <th>교육완료</th>
                                        <td>완료</td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-6 d-flex align-items-stretch">
                            <div className="card mycard">
                              <div className="card-body">
                                <h3 className="card_heading mb-20px">
                                  방음부스
                                </h3>
                                <div className="table_scroll">
                                  <table className="table table-bordered my_table table_detail mw-unset">
                                    <colgroup>
                                      <col style={{ width: '200px' }} />
                                      <col />
                                    </colgroup>
                                    <tbody>
                                      <tr>
                                        <th>대금수령</th>
                                        <td>완료</td>
                                      </tr>
                                      <tr>
                                        <th>납품완료</th>
                                        <td>완료</td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Tab>
                    <Tab eventKey="직원 정보" title="직원 정보">
                      <div className="tab-content"></div>
                    </Tab>
                    <Tab eventKey="계약서 관리" title="계약서 관리">
                      <div className="tab-content"></div>
                    </Tab>
                  </Tabs>

                  <div className="row">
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
