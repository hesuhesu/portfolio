import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';

export const OrdersDetailsPublish3 = () => {
  const [show, setShow] = useState(true);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <>
      <Modal className="my_modal" size="lg" show={show} onHide={handleClose}>
        <Modal.Body className="p-0">
          <div className="bg_modal_header bg2">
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
                  <td>2024-12-01</td>
                  <th>출고요청 일자</th>
                  <td>2024-12-01</td>
                </tr>
                <tr>
                  <th>주문업체명</th>
                  <td>주문 업체명</td>
                  <th>주문업체 연락처</th>
                  <td>010-1234-5678</td>
                </tr>
                <tr>
                  <th>고객명</th>
                  <td>홍길동</td>
                  <th>고객 생년월일</th>
                  <td>2024-12-01</td>
                </tr>
                <tr className="h-156px">
                  <th>고객정보</th>
                  <td colSpan={4}>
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
                  <th>세부 선택</th>
                  <td colSpan={4}>
                    <div className="flex-start-between gap-15px">
                      <div className="w-50">
                        <table className="table table-bordered my_table mw-unset table_inner">
                          <colgroup>
                            <col style={{ width: '114px' }} />
                            <col style={{ width: '146px' }} />
                            <col />
                          </colgroup>
                          <thead>
                            <tr>
                              <th className="text-center" colSpan={3}>
                                RIC용 옵션
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <th className="text-center" rowSpan={2}>
                                쉘 형태
                              </th>
                              <td className="h-70px" colSpan={2}>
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
                                      Canal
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
                                      Half Shell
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
                                      Full Shell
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
                                      하드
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
                                      소프트
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td className="h-70px" colSpan={2}>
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
                                      Canal Lock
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
                                      Skeleton
                                    </label>
                                  </div>
                                </div>
                                <div className="text-danger">* 하드 Only</div>
                              </td>
                            </tr>
                            <tr>
                              <th className="text-center">커널 길이</th>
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
                                      짧게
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
                                      중간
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
                                      길게
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th className="text-center">코팅 종류</th>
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
                                      일반 코팅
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
                                      무광 코팅
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th className="text-center h-40px" rowSpan={2}>
                                리시버
                              </th>
                              <th className="text-center">오른쪽</th>
                              <th className="text-center">왼쪽</th>
                            </tr>
                            <tr className="h-74px">
                              <td>ex)길이, 출력x갯수</td>
                              <td>ex)길이, 출력x갯수</td>
                            </tr>
                            <tr>
                              <th className="text-center">귀지방지</th>
                              <td className="h-70px" colSpan={2}>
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
                                      왁스가드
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
                                      스피링 가드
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
                                      ERT (튜브 연장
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
                                BTE용 옵션
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <th className="text-center" rowSpan={2}>
                                쉘 형태
                              </th>
                              <td className="h-70px" colSpan={2}>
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
                                      Canal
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
                                      Half Shell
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
                                      Full Shell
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
                                      하드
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
                                      소프트
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td className="h-70px" colSpan={2}>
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
                                      Canal Lock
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
                                      Skeleton
                                    </label>
                                  </div>
                                </div>
                                <div className="text-danger">* 하드 Only</div>
                              </td>
                            </tr>
                            <tr>
                              <th className="text-center">튜브 종류</th>
                              <td className="h-128px" colSpan={2}>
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
                                      일반 튜브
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
                                      엘보우{' '}
                                      <span className="text-danger">
                                        (하드만)
                                      </span>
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
                                      파워슬림튜브 [ 0 1 2 3 ]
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
                          <col style={{ width: '300px' }} />
                          <col style={{ width: '114px' }} />
                          <col />
                        </colgroup>
                        <thead>
                          <tr>
                            <th className="text-center" colSpan={4}>
                              공통선택 (소프트 몰드는 벤트, 손잡이 불가)
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th className="h-207px" rowSpan={2}>
                              벤트 종류
                            </th>
                            <td rowSpan={2}>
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
                                    일반형(스탠다드)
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
                                    레귤러
                                  </label>
                                </div>
                                <div className="form-check p-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked3"
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked3"
                                  >
                                    IROS
                                  </label>
                                </div>
                                <div className="form-check p-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked3"
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked3"
                                  >
                                    트렌치
                                  </label>
                                </div>
                              </div>
                            </td>
                            <th>벤트 종류</th>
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
                                    AOV(최적음향 벤트, 청력도 필수)
                                  </label>
                                </div>
                              </div>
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
                                    없음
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
                                    R: &nbsp; &nbsp; &nbsp; mm
                                  </label>
                                </div>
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
                                    L: &nbsp; &nbsp; &nbsp; mm
                                  </label>
                                </div>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <th className="h-98px">손잡이 길이</th>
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
                                    U 형태
                                  </label>
                                </div>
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
                                    짧게
                                  </label>
                                </div>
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
                                    중간
                                  </label>
                                </div>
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
                                    길게
                                  </label>
                                </div>
                              </div>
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
                                    없음
                                  </label>
                                </div>
                              </div>
                              <div className="frm_row">
                                <label
                                  htmlFor=""
                                  className="form-label frm_label"
                                >
                                  길이 요청
                                </label>
                                <input
                                  type="text"
                                  className="form-control w-150px me-5px"
                                />
                                mm
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </td>
                </tr>
                {/* <tr>
                    <th>악세사리</th>
                    <td colSpan={3}></td>
                  </tr> */}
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
