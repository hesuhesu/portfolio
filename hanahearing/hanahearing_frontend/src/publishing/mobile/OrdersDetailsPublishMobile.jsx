import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { MobileHeaderPublish } from './MobileHeaderPublish';
import { MobileFooterPublish } from './MobileFooterPublish';

export const OrdersDetailsPublishMobile = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <>
      <Modal className="my_modal" size="lg" show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>주문서 조회</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px">주문정보</div>
          <div
            className="table_scroll mobile-modal-table mb-20px"
            // style={{ borderLeft: '1px solid #0077C2' }}
          >
            <table className="table table-bordered my_table table_detail mobile-border-left">
              <colgroup>
                <col
                  style={{
                    width: '120px',
                  }}
                />
                <col />
              </colgroup>
              <tbody>
                <tr style={{ borderTopColor: '#D9D9D9' }}>
                  <th>주문서 작성일</th>
                  <td>2024-12-01</td>
                </tr>
                <tr>
                  <th
                    style={{
                      whiteSpace: 'nowrap',
                      paddingRight: '0px',
                    }}
                  >
                    보장구 신청여부
                  </th>
                  <td>
                    <div className="d-flex gap-18px">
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
                          신청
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
                          미신청
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>출고요청 일자</th>
                  <td>2024-12-01</td>
                </tr>
                <tr>
                  <th>주문업체명</th>
                  <td>주문 업체명</td>
                </tr>
                <tr>
                  <th
                    style={{
                      whiteSpace: 'nowrap',
                      paddingRight: '0px',
                    }}
                  >
                    주문업체 연락처
                  </th>
                  <td>010-1234-5678</td>
                </tr>
                <tr>
                  <th>고객명</th>
                  <td>홍길동</td>
                </tr>
                <tr>
                  <th>고객 생년월일</th>
                  <td>2024-12-01</td>
                </tr>
                <tr className="h-184px">
                  <th>피팅요청 값</th>
                  <td colSpan={4}>
                    <div className="d-flex gap-18px mb-12px mt-10px">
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
                          유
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
                          무
                        </label>
                      </div>
                      <div className="form-check ps-0 color-777">
                        *보청기 사용 경험 여부
                      </div>
                    </div>

                    <table className="table table-bordered my_table mw-unset table_inner">
                      <colgroup>
                        <col style={{ width: '13.78%' }} />
                        <col style={{ width: '8.62%' }} />
                        <col style={{ width: '8.62%' }} />
                        <col style={{ width: '8.62%' }} />
                        <col style={{ width: '8.62%' }} />
                        <col style={{ width: '8.62%' }} />
                        <col style={{ width: '8.62%' }} />
                        <col style={{ width: '8.62%' }} />
                        <col style={{ width: '8.62%' }} />
                        <col style={{ width: '8.62%' }} />
                        <col style={{ width: '8.62%' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th className="text-center">청각검사표</th>
                          <th className="text-center">125</th>
                          <th className="text-center">250</th>
                          <th className="text-center">500</th>
                          <th className="text-center">1K</th>
                          <th className="text-center">1.5K</th>
                          <th className="text-center">2K</th>
                          <th className="text-center">3K</th>
                          <th className="text-center">4K</th>
                          <th className="text-center">6K</th>
                          <th className="text-center">8k</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th className="text-center">R</th>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                        </tr>
                        <tr>
                          <th className="text-center">L</th>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                          <td className="text-center"></td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
                <tr className="h-470px">
                  <th>
                    주문제품
                    <br />및<br />
                    옵션사항
                  </th>
                  <td colSpan={4}>
                    <div className="flex-center-between gap-15px">
                      <div className="w-50">
                        <table className="table table-bordered my_table mw-unset table_inner">
                          <colgroup>
                            <col style={{ width: '114px' }} />
                            <col />
                          </colgroup>
                          <thead>
                            <tr>
                              <th className="text-center" colSpan={2}>
                                제품명
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <th className="text-center">R</th>
                              <td>Starkey 3 Series 1</td>
                            </tr>
                            <tr>
                              <th className="text-center">L</th>
                              <td>Starkey 3 Series 1</td>
                            </tr>
                            <tr>
                              <th className="text-center">쉘 형태</th>
                              <td className="h-70px">
                                <div className="d-flex gap-18px mb-10px">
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
                                      IIC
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
                                      CIC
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
                                      ITC
                                    </label>
                                  </div>
                                </div>
                                <div className="d-flex gap-18px">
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
                                      ITE Half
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
                                      ITE Full
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="w-50">
                        <table className="table table-bordered my_table mw-unset table_inner">
                          <colgroup>
                            <col style={{ width: '114px' }} />
                            <col />
                          </colgroup>
                          <thead>
                            <tr>
                              <th className="text-center" colSpan={2}>
                                제품명
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <th className="text-center">R</th>
                              <td>
                                <div className="d-flex gap-18px">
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
                                      10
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
                                      312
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
                                      13
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th className="text-center">L</th>
                              <td>
                                <div className="d-flex gap-18px">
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
                                      10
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
                                      312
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
                                      13
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr className="h-70px">
                              <th className="text-center">출력(이득)</th>
                              <td>
                                <div className="d-flex gap-18px mb-10px">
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
                                      IIC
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
                                      CIC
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
                                      ITC
                                    </label>
                                  </div>
                                </div>
                                <div className="d-flex gap-18px">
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
                                      ITE Half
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
                                      ITE Full
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="mt-15px">
                      <table className="table table-bordered my_table mw-unset table_inner">
                        <colgroup>
                          <col style={{ width: '114px' }} />
                          <col style={{ width: '190px' }} />
                          <col style={{ width: '105px' }} />
                          <col style={{ width: '105px' }} />
                          <col style={{ width: '105px' }} />
                          <col />
                        </colgroup>
                        <thead>
                          <tr>
                            <th className="text-center" colSpan={2}>
                              Vent
                            </th>
                            <th className="text-center">Vent 길이</th>
                            <th className="text-center">쉘 색상</th>
                            <th className="text-center">면판 색상</th>
                            <th className="text-center">손잡이</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th className="text-center">R</th>
                            <td>
                              000 <span className="ms-8px">mm</span>
                            </td>
                            <td rowSpan={3} style={{ verticalAlign: 'top' }}>
                              <div className="d-flex flex-column gap-10px mt-10px">
                                <div className="form-check p-0">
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
                                    Short
                                  </label>
                                </div>
                                <div className="form-check p-0">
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
                                    Med
                                  </label>
                                </div>
                                <div className="form-check p-0">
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
                                    Long
                                  </label>
                                </div>
                              </div>
                            </td>
                            <td rowSpan={3}></td>
                            <td rowSpan={3}></td>
                            <td rowSpan={3} style={{ verticalAlign: 'top' }}>
                              <div className="flex-start-between mt-10px">
                                <div className="w-50">
                                  <div className="d-flex flex-column gap-10px">
                                    <div className="form-check p-0">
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
                                        짧게
                                      </label>
                                    </div>
                                    <div className="form-check p-0">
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
                                        길게
                                      </label>
                                    </div>
                                    <div className="form-check p-0">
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
                                        없음
                                      </label>
                                    </div>
                                  </div>
                                </div>
                                <div className="w-50">
                                  <div className="d-flex flex-column gap-10px">
                                    <div className="form-check p-0">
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
                                        보통
                                      </label>
                                    </div>
                                    <div className="form-check p-0">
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
                                        고리형
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <th className="text-center">L</th>
                            <td>
                              000 <span className="ms-8px">mm</span>
                            </td>
                          </tr>
                          <tr>
                            <td colSpan={2}>
                              <div className="d-flex gap-18px">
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
                                    제조사 권장
                                  </label>
                                </div>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-15px">
                      <table
                        className="table table-bordered my_table mw-unset table_inner"
                        style={{
                          borderTopColor: '#0077C2',
                        }}
                      >
                        <colgroup>
                          <col style={{ width: '114px' }} />
                          <col style={{ width: '36.2%' }} />
                          <col style={{ width: '114px' }} />
                          <col />
                        </colgroup>
                        <tbody>
                          <tr>
                            <th className="text-center">옵션선택</th>
                            <td></td>
                            <th className="text-center">왁스가드</th>
                            <td></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>악세사리</th>
                  <td></td>
                </tr>
                <tr>
                  <th className="h-63px">
                    주문배송<br></br>(배송수단)
                  </th>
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
                      {/* <div className="form-check ps-0 color-777">
                        *택배를 제외한 다른 배송수단은 유상배송입니다.
                      </div> */}
                    </div>
                    <div className="form-check ps-0 color-777 mt-5px">
                      *택배를 제외한 다른 배송수단은 유상배송입니다.
                    </div>
                  </td>
                </tr>
                <tr
                  className="h-63px"
                  // style={{ borderLeft: '1px solid #0077C2' }}
                >
                  <th>
                    기타<br></br>요청사항
                  </th>
                  <td colSpan={3}></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="table_heading mb-15px">첨부파일</div>
          <div
            className="mobile_table_scroll"
            style={{ borderLeft: '1px solid #0077C2' }}
          >
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '120px' }} />
                <col />
              </colgroup>
              {/* <thead>
                <tr>
                  <th>파일명</th>
                  <th>파일 첨부</th>
                </tr>
              </thead> */}
              <tbody>
                {/* <tr>
                  <td>3D 스캔 파일</td>
                  <td>귀속형 3d스캔 파일.pdf</td>
                </tr> */}
                <tr>
                  <th>파일명</th>
                  <td>3D 스캔 파일</td>
                </tr>
                <tr>
                  <th>파일 첨부</th>
                  <td>귀속형 3d스캔 파일.pdf</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary btn_sm w-60px">확인</button>
        </Modal.Footer>
      </Modal>

      <div className="mobile-wrapper">
        <div className="">
          <MobileHeaderPublish />
        </div>
        <div className="content_container">
          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">주문 상세 조회</h3>
              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">기본 정보</h3>
                  <table className="table table-bordered my_table mw-unset m-0 mobile-border-left my_mobile_table">
                    <colgroup>
                      <col style={{ width: '33.3%' }} />
                      <col />
                    </colgroup>
                    <tbody>
                      <tr>
                        <th>주문번호</th>
                        <td className="p-5px">A100-0011</td>
                      </tr>
                      <tr>
                        <th>고객명</th>
                        <td className="p-5px">강지라</td>
                      </tr>
                      <tr>
                        <th>주문 일시</th>
                        <td className="p-5px">2024.11.02 11:33:25</td>
                      </tr>
                      <tr>
                        <th>상태</th>
                        <td className="p-5px">
                          <span className="pill_status color-1">주문완료</span>
                        </td>
                      </tr>
                      <tr>
                        <th>지점명</th>
                        <td className="p-5px">하나히어링 강남점</td>
                      </tr>
                      <tr>
                        <th>담당자</th>
                        <td className="p-5px">김동우</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">주문 내역</h3>
                  <table className="table table-bordered my_table mw-unset m-0 my_mobile_table">
                    <colgroup>
                      <col style={{ width: '33.3%' }} />
                      <col />
                    </colgroup>
                    <tbody className="border-10n">
                      {[0, 1, 2].map((item) => (
                        <>
                          <tr>
                            <th>상품코드</th>
                            <td className="p-5px">A110-0101</td>
                          </tr>
                          <tr>
                            <th>제조사</th>
                            <td className="p-5px">스타키</td>
                          </tr>
                          <tr>
                            <th>분류</th>
                            <td className="p-5px">보청기</td>
                          </tr>
                          <tr>
                            <th>종류</th>
                            <td className="p-5px">귀걸이형</td>
                          </tr>
                          <tr>
                            <th>상품명</th>
                            <td className="p-5px">Starkey 3 Series 1</td>
                          </tr>
                          <tr>
                            <th>방향</th>
                            <td className="p-5px">Lt</td>
                          </tr>
                          <tr>
                            <th>단가</th>
                            <td className="p-5px">250,000원</td>
                          </tr>
                          <tr>
                            <th>주문수량</th>
                            <td className="p-5px">1</td>
                          </tr>
                          <tr>
                            <th>구매금액(원)</th>
                            <td className="p-5px">250,000원</td>
                          </tr>
                          <tr>
                            <th>주문서 보기</th>
                            <td className="p-5px">
                              <button
                                className="btn btn-fix w-80px btn_xs px-0"
                                onClick={handleShow}
                              >
                                상세보기
                              </button>
                            </td>
                          </tr>
                        </>
                      ))}
                      <tr className="mobile-sum">
                        <th className="f-semibold b-color1">합계</th>
                        <td className="b-color1"></td>
                      </tr>
                      <tr className="mobile-sum">
                        <th className="b-color1">주문수량</th>
                        <td className="b-color1">3</td>
                      </tr>
                      <tr className="mobile-sum">
                        <th className="b-color1">구매금액</th>
                        <td className="b-color1">630,000원</td>
                      </tr>
                    </tbody>
                    {/* <tfoot className="mobile-sum">
                      <tr>
                        <th className="f-semibold">합계</th>
                      </tr>
                      <tr>
                        <th>발주수량</th>
                        <td>3</td>
                      </tr>
                      <tr>
                        <th>구매금액</th>
                        <td>630,000원</td>
                      </tr>
                    </tfoot> */}
                  </table>
                </div>
              </div>
              <div className="card mycard">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">결제 정보</h3>
                  <table className="table table-bordered my_table mw-unset m-0 mobile-border-left my_mobile_table">
                    <colgroup>
                      <col style={{ width: '33.3%' }} />
                      <col />
                    </colgroup>
                    <tbody>
                      <tr>
                        <th>결제 금액</th>
                        <td className="p-5px">630,000원</td>
                      </tr>
                      <tr>
                        <th>결제 수단</th>
                        <td className="p-5px">신용카드</td>
                      </tr>
                      <tr>
                        <th>결제 상태</th>
                        <td className="p-5px">결제 완료</td>
                      </tr>
                      <tr>
                        <th>결제 일시</th>
                        <td className="p-5px">2024.10.04 11:22:23</td>
                      </tr>
                      <tr>
                        <th>
                          결제 후<br></br>잔여 예치금
                        </th>
                        <td className="p-5px">6,300원</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="flex-center-between mobile-card-btn">
                  <button className="btn btn-light w-90px btn_md">목록</button>
                  <button className="btn btn-light color-4 w-90px btn_md">
                    주문취소
                  </button>
                </div>
              </div>
            </div>
            <MobileFooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
