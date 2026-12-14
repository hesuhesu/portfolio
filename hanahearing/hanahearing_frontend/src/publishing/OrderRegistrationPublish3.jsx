import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';

export const OrderRegistrationPublish3 = () => {
  const [show, setShow] = useState(true);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <>
      <Modal className="my_modal" size="lg" show={show} onHide={handleClose}>
        <Modal.Body className="p-0">
          <div className="bg_modal_header">
            <button
              type="button"
              class="btn-close btn_close_banner_wht"
              aria-label="Close"
              onClick={handleClose}
            ></button>
            <div className="banner_heading">주문서 작성</div>
          </div>
        </Modal.Body>
        <Modal.Body>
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
                  <td className="px-5px">
                    <input
                      type="date"
                      className="form-control"
                      value="2024-12-01"
                    />
                  </td>
                  <th>보장구 신청여부</th>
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
                  <td className="px-5px" colSpan={3}>
                    <input
                      type="date"
                      className="form-control w-314px"
                      value="2024-12-01"
                    />
                  </td>
                </tr>
                <tr>
                  <th>주문업체명</th>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                  <th>주문업체 연락처</th>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                </tr>
                <tr>
                  <th>고객명</th>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                  <th>고객 생년월일</th>
                  <td className="px-5px" colSpan={3}>
                    <input
                      type="date"
                      className="form-control w-314px"
                      value="2024-12-01"
                    />
                  </td>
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
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                        </tr>
                        <tr>
                          <th className="text-center">L</th>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
                          <td className="text-center px-5px">
                            <input type="text" className="form-control" />
                          </td>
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
                              <td className="px-5px">
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th className="text-center">L</th>
                              <td className="px-5px">
                                <input type="text" className="form-control" />
                              </td>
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
                            <td className="px-5px">
                              <div className="d-flex align-items-center">
                                <input type="text" className="form-control" />
                                <span className="ms-8px">mm</span>
                              </div>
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
                            <td className="px-5px" rowSpan={3}>
                              <textarea className="form-control h-117px" />
                            </td>
                            <td className="px-5px" rowSpan={3}>
                              <textarea className="form-control h-117px" />
                            </td>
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
                            <td className="px-5px">
                              <div className="d-flex align-items-center">
                                <input type="text" className="form-control" />
                                <span className="ms-8px">mm</span>
                              </div>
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
                      <table className="table table-bordered my_table mw-unset table_inner">
                        <colgroup>
                          <col style={{ width: '114px' }} />
                          <col style={{ width: '36.2%' }} />
                          <col style={{ width: '114px' }} />
                          <col />
                        </colgroup>
                        <tbody>
                          <tr>
                            <th className="text-center">옵션선택</th>
                            <td className="px-5px">
                              <input type="text" className="form-control" />
                            </td>
                            <th className="text-center">왁스가드</th>
                            <td className="px-5px">
                              <input type="text" className="form-control" />
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </td>
                </tr>
                {/* <tr>
                  <th>악세사리</th>
                  <td colSpan={3} className="px-5px"><input type="text" className="form-control" /></td>
                </tr> */}
                <tr>
                  <th>주문배송(배송수단)</th>
                  <td colSpan={3}>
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
                  <td className="px-5px" colSpan={3}>
                    <textarea className="form-control h-74px" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="table_heading mb-15px">첨부파일</div>
          <div className="table_scroll">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '50%' }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>파일명</th>
                  <th>파일 첨부</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>3D 스캔 파일</td>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      <input type="text" className="form-control" />
                      <button className="btn btn-fix btn_xs w-80px ms-5px">
                        파일첨부
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary btn_sm w-60px">저장</button>
          <button className="btn btn_sm w-60px btn-light color-4 ms-5px">
            취소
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
