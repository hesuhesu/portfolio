import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { FooterPublish } from './common/FooterPublish';

export const OrdersDetailsPublish4 = () => {
  const [show, setShow] = useState(true);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <>
      <Modal
        className="my_modal my_modal_pb_0"
        size="lg"
        show={show}
        onHide={handleClose}
      >
        <Modal.Body className="p-0">
          <div className="bg_modal_header bg3">
            <button
              type="button"
              class="btn-close btn_close_banner_wht"
              aria-label="Close"
              onClick={handleClose}
            ></button>
            <div className="banner_heading">오픈형 주문서 작성</div>
          </div>
        </Modal.Body>
        <Modal.Body>
          <Tabs
            defaultActiveKey="오픈형 주문서"
            className="my_tabs mb-20px mt-10px"
          >
            <Tab eventKey="귓속형 주문서" title="귓속형 주문서">
              <div className="tab-content"></div>
            </Tab>
            <Tab eventKey="이어몰드 주문서" title="이어몰드 주문서">
              <div className="tab-content"></div>
            </Tab>
            <Tab eventKey="오픈형 주문서" title="오픈형 주문서">
              <div className="tab-content"></div>
            </Tab>
          </Tabs>
          <div className="table_heading mb-15px">주문정보</div>
          <div className="table_scroll mb-20px">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col style={{ width: '30.89%' }} />
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>주문서 작성일</th>
                  <td colSpan={3}>2024-12-01</td>
                </tr>
                <tr>
                  <th>주문업체명</th>
                  <td>* 가맹점 명으로 픽스</td>
                  <th>주문업체 연락처</th>
                  <td>* 직접 기입</td>
                </tr>
                <tr>
                  <th>고객명</th>
                  <td>홍길동</td>
                  <th>고객 생년월일</th>
                  <td>2024-12-01</td>
                </tr>
                <tr className="h-328px">
                  <th>세부 선택</th>
                  <td colSpan={7}>
                    <div>
                      <table className="table table-bordered my_table mw-unset table_inner">
                        <colgroup>
                          <col style={{ width: '114px' }} />
                          <col style={{ width: '100px' }} />
                          <col />
                          <col style={{ width: '100px' }} />
                          <col />
                          <col style={{ width: '100px' }} />
                          <col />
                        </colgroup>
                        <thead>
                          <tr>
                            <th className="text-center" colSpan={7}>
                              세부 선택
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th className="h-42px text-center">제품명</th>
                            <td colSpan={6}></td>
                          </tr>
                          <tr>
                            <th className="h-42px text-center">색상</th>
                            <td colSpan={6}></td>
                          </tr>
                          <tr>
                            <th className="h-42px text-center">리시버</th>
                            <th className="text-center">출력</th>
                            <td></td>
                            <th className="text-center">길이</th>
                            <td></td>
                            <th className="text-center">방향</th>
                            <td></td>
                          </tr>
                          <tr>
                            <th className="h-42px text-center">돔</th>
                            <th className="text-center">출력</th>
                            <td></td>
                            <th className="text-center">크기</th>
                            <td colSpan={3}></td>
                          </tr>
                          <tr>
                            <th className="h-42px text-center">충전기 타입</th>
                            <td colSpan={6}></td>
                          </tr>
                          <tr>
                            <th className="h-42px text-center">
                              이어몰드 제작
                            </th>
                            <td colSpan={6}>
                              <div className="form-check ps-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault1"
                                  checked
                                />
                                <span className="ms-8px">
                                  * 해당 제품과 이어몰드를 함께 주문 시, 체크
                                </span>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>주문배송(배송수단)</th>
                  <td colSpan={3}>
                    <div className="d-flex gap-18px m-0">
                      <div className="form-check ps-0">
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
                          택배
                        </label>
                      </div>
                      <div className="form-check ps-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckChecked2"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckChecked2"
                        >
                          퀵서비스
                        </label>
                      </div>
                      <div className="form-check ps-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckChecked2"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckChecked2"
                        >
                          고속/KTX
                        </label>
                      </div>
                      <div className="form-check ps-0 color-777">
                        *택배를 제외한 다른 배송수단은 유상배송입니다.
                      </div>
                    </div>
                  </td>
                </tr>
                <tr className="h-85px">
                  <th>기타 요청사항</th>
                  <td colSpan={3}></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary btn_sm w-60px">확인</button>
        </Modal.Footer>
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
            b_text2={'주문관리상세'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">주문관리</h3>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
