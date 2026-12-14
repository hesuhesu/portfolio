import HeaderPublish from './common2/HeaderPublish';
import MainMenuPublish from './common2/MainMenuPublish';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';

function SalesDashboardPublish4() {
  const [show, setShow] = useState(true);
  const handleClose = () => setShow(false);
  // const handleShow = () => setShow(true);
  return (
    <>
      {/** 팝업  내용 확인 - 수련생 결제 항목 수정 취소, 결제일 변경, 수련생 상태 변경, 저장하지 않은 정보가 있습니다. */}
      <Modal
        className="pm_deletion_popup promotion_examination_popup service_cancellation_popup_and_toast"
        // show={showPopup1}
        // onHide={handleClose}
        backdrop={true}
        centered
      >
        <Modal.Body className="custom_popup list_screen_failed_popup">
          <button
            className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
            // onClick={handleClose}
          >
            <img alt="" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} />
          </button>

          <div className="custom_popup_body">
            <h2 className="mb-0">저장하지 않은 정보가 있습니다.</h2>
            <div className="custom_popup_detail">
              <p>
                수정하신 내용을 <span>[저장]</span>하지 않고 나가실 경우,설정 내용은 반영되지
                않으며, 수련생에게도 해당 설정이 적용되지 않습니다.
                <br /> <br />
                정말로 나가시겠습니까?
              </p>
            </div>
            <div className="custom_table_btn pt30">
              <button className="all_btn light_blue_btn width_64 height_46">취소</button>
              <button className="all_btn red_btn width_127 height_46 ml10">나가기</button>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      <Modal className="my_modal md" show={show} onHide={handleClose} centered>
        <Modal.Body>
          <button
            className="btn btn-default p-0 position-absolute ri ght-20px"
            onClick={handleClose}
          >
            <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} alt="" />
          </button>
          <h3>개인별 결제 항목 정보</h3>

          <div className="row gx-30px">
            <div className="col-6">
              <div className="frm_row">
                <label className="form-label">수련생명</label>
                <input
                  placeholder=""
                  className="form-control"
                  value="Robert Smith Pambula"
                  disabled
                />
              </div>
            </div>
            <div className="col-6">
              <div className="frm_row">
                <label className="form-label">생년월일</label>
                <div className="inputWithIcon">
                  <input
                    type="date"
                    class="form-control inputField"
                    // name="gym_user_brth_ymd"
                    disabled
                  ></input>
                </div>
              </div>
            </div>
          </div>
          <div className="row mt-25px gx-30px">
            <div className="col-6">
              <div className="frm_row">
                <label className="form-label">전화번호</label>
                <input placeholder="" className="form-control" value="01012344567" disabled />
              </div>
            </div>
            <div className="col-12 col-md-6 mt-3px">
              <div className="row align-items-end">
                <div className="col-6">
                  <div className="frm_row">
                    <label className="form-label form_lable">결제일</label>
                    <div className="addNumIcon">
                      <input
                        type="text"
                        class="inputField input_text_left"
                        placeholder="30"
                        name="gym_user_pmt_d"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6 ps-0">
                  <div className="form_row">
                    <label className="form-label form_lable">상태</label>
                    <select className="form-select formSelectField">
                      <option>수련생</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row mt-25px gx-30px">
            <div className="col-12">
              <div className="frm_row">
                <label className="form-label">메모</label>
                <input placeholder="내용을 입력해주세요 (최대 60자)" className="form-control" />
              </div>
            </div>
          </div>

          <div className="table_scroll mb-20px mt-25px">
            <table className="table my_table">
              <colgroup>
                <col style={{ width: '20%' }} />
                <col style={{ width: '25%' }} />
                <col style={{ width: '25%' }} />
                <col style={{ width: '25%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>#</th>
                  <th>항목명</th>
                  <th>항목별 결제금액</th>
                  <th>항목 삭제</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>수련비</td>
                  <td>₩500,000</td>
                  <td>
                    <button className="btn btn-light w-53px m-auto">삭제</button>
                  </td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>식비</td>
                  <td>₩500,000</td>
                  <td>
                    <button className="btn btn-light w-53px m-auto">삭제</button>
                  </td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>시험비</td>
                  <td>₩500,000</td>
                  <td>
                    <button className="btn btn-light w-53px m-auto">삭제</button>
                  </td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>픽업비</td>
                  <td>₩500,000</td>
                  <td>
                    <button className="btn btn-light w-53px m-auto">삭제</button>
                  </td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>
                    <input placeholder="항목 명 입력" className="form-control t_center" />
                  </td>
                  <td>
                    <input placeholder="금액 입력" className="form-control t_center" />
                  </td>
                  <td>
                    <button className="btn btn-grey w-53px m-auto">추가</button>
                  </td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>7월 소</td>
                  <td>100000</td>
                  <td>
                    <button className="btn btn-secondary w-53px m-auto">추가</button>
                  </td>
                </tr>
                <tr>
                  <td colSpan={4}>
                    <button className="btn btn-default btn_add_item">
                      <img
                        className="me-8px"
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_add_item.png`}
                        alt=""
                      />
                      항목 추가 하기
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="box_total">
            <label className="form-label">총 납부 금액</label>
            <div>
              <span>₩</span>100,000,000
            </div>
          </div>
          <div className="custom_table_btn pt30">
            <button className="btn btn-secondary w-95px h-46px">취소</button>
            <button className="btn btn-primary  w-95px h-46px ms-10px" disabled>
              저장 하기
            </button>
          </div>
        </Modal.Body>
      </Modal>
      <div className="bootstrap_wrapper">
        <MainMenuPublish />
        <div className="main-container">
          <HeaderPublish activeIndex={1} />
          <div className="body-box">
            <div className="blue_top_dashboard">
              <div className="content_wrapper_middle x1141px">
                <h1 className="blue_top_heading">매출 대시보드</h1>
                <div className="salesdash_boxes_wrapper">
                  <div className="salesdash_box">
                    <h4>월별 매출 현황</h4>
                    <div className="nav_box">
                      <button className="btn btn-default p-0">
                        <img
                          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/salesdash_nav1.png`}
                          alt=""
                        />
                      </button>
                      <div>2025년 4월 총 매출</div>
                      <button className="btn btn-default p-0">
                        <img
                          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/salesdash_nav2.png`}
                          alt=""
                        />
                      </button>
                    </div>
                    <div className="box_amt">
                      <span>₩</span>100,000,000
                    </div>
                  </div>
                  <div className="salesdash_box">
                    <h4 className="mb-40px">이번달 납부 현황</h4>
                    <div className="salesdash_amt">
                      <img
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/salesdash_icon1.png`}
                        alt=""
                      />
                      <div>
                        <span>₩</span>0
                      </div>
                    </div>
                  </div>
                  <div className="salesdash_box">
                    <select className="form-select h-38px mb-17px">
                      <option>항목별 납부 현황</option>
                    </select>
                    <div className="salesdash_amt">
                      <img
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/salesdash_icon2.png`}
                        alt=""
                      />
                      <div>
                        <span>₩</span>0
                      </div>
                    </div>
                  </div>
                  <div className="salesdash_box">
                    <div>
                      <h4>
                        결제 비용 설정{' '}
                        <button className="btn btn-default p-0 float-end">
                          <img
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_gear.png`}
                            alt=""
                          />
                        </button>
                      </h4>
                      <p>
                        수련생이 결제 해야 할<br />
                        항목별 비용을 설정해 주세요
                        <br />
                        수련생 앱에서 결제시 항목별로
                        <br />
                        청구 됩니다
                      </p>
                    </div>
                  </div>
                </div>

                <div className="salesdash_filter_row">
                  <div className="salesdash_filter_filters">
                    <div className="frm_row">
                      <label className="form-label">이름 검색</label>
                      <input placeholder="이름 입력" className="form-control w-178px" />
                    </div>
                    <div className="frm_row">
                      <label className="form-label">날짜로 검색</label>
                      <div className="filter_date_range">
                        <div className="input-group w-140px">
                          <span className="input-group-text date m-0" role="button">
                            <img
                              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`}
                              alt=""
                            />
                          </span>
                          <input type="text" className="form-control ps-0 border-start-0" />
                        </div>
                        <span>-</span>
                        <div className="input-group w-140px">
                          <span className="input-group-text date m-0" role="button">
                            <img
                              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`}
                              alt=""
                            />
                          </span>
                          <input type="text" className="form-control ps-0 border-start-0" />
                        </div>
                      </div>
                    </div>
                    <div className="frm_row">
                      <label className="form-label">항목 검색</label>
                      <select className="form-select w-116px">
                        <option>항목 선택</option>
                      </select>
                    </div>
                    <div className="frm_row">
                      <label className="form-label">납부 여부</label>
                      <select className="form-select w-116px">
                        <option>납부 선택</option>
                      </select>
                    </div>
                  </div>
                  <div className="salesdash_filter_btns">
                    <button className="btn btn-light w-110px h-46px">검색 초기화</button>
                    <button className="btn btn-dark w-95px h-46px">검색 하기</button>
                  </div>
                </div>

                <div className="table_scroll mt-30px">
                  <button className="btn btn-light btn_loadmore">
                    <img
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_loadmore.png`}
                      alt=""
                    />
                    10개를 더 보려면 클릭
                  </button>
                  <table className="table my_table">
                    <colgroup>
                      <col style={{ width: '16.66%' }} />
                      <col style={{ width: '16.66%' }} />
                      <col style={{ width: '16.66%' }} />
                      <col style={{ width: '16.66%' }} />
                      <col style={{ width: '16.66%' }} />
                      <col style={{ width: '16.66%' }} />
                    </colgroup>
                    <thead>
                      <tr>
                        <th>이름</th>
                        <th>결제항목</th>
                        <th>금액</th>
                        <th>납부일</th>
                        <th>납부 현황</th>
                        <th>납부 요청 하기</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>홍길동</td>
                        <td>모두</td>
                        <td>₩1,500,000</td>
                        <td>2025.04.29</td>
                        <td>납부</td>
                        <td>-</td>
                      </tr>
                      <tr>
                        <td>Panama Jay Rustin</td>
                        <td>수련비</td>
                        <td>₩1,500,000</td>
                        <td>2025.04.29</td>
                        <td>납부</td>
                        <td>-</td>
                      </tr>
                      <tr>
                        <td>길동홍</td>
                        <td>수련비 외 3건</td>
                        <td>₩1,200,000</td>
                        <td>2025.04.27</td>
                        <td>납부</td>
                        <td>-</td>
                      </tr>
                      <tr>
                        <td>김동홍</td>
                        <td>모두</td>
                        <td>₩1,200,000</td>
                        <td>-</td>
                        <td>
                          <select className="form-select w-77px h-38px m-auto">
                            <option>미납</option>
                          </select>
                        </td>
                        <td>
                          <div className="tbl_btn_icons">
                            <button className="btn btn-default p-0">
                              <img
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                alt=""
                              />
                            </button>
                            <button className="btn btn-default p-0">
                              <img
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                alt=""
                              />
                            </button>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>김동홍</td>
                        <td>모두</td>
                        <td>₩1,200,000</td>
                        <td>-</td>
                        <td>
                          <select className="form-select w-77px h-38px m-auto">
                            <option>미납</option>
                          </select>
                        </td>
                        <td>
                          <div className="tbl_btn_icons">
                            <button className="btn btn-default p-0">
                              <img
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                alt=""
                              />
                            </button>
                            <button className="btn btn-default p-0">
                              <img
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                alt=""
                              />
                            </button>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>김동홍</td>
                        <td>모두</td>
                        <td>₩1,200,000</td>
                        <td>-</td>
                        <td>
                          <select className="form-select w-77px h-38px m-auto">
                            <option>미납</option>
                          </select>
                        </td>
                        <td>
                          <div className="tbl_btn_icons">
                            <button className="btn btn-default p-0">
                              <img
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                alt=""
                              />
                            </button>
                            <button className="btn btn-default p-0">
                              <img
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                alt=""
                              />
                            </button>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>김동홍</td>
                        <td>모두</td>
                        <td>₩1,200,000</td>
                        <td>-</td>
                        <td>
                          <select className="form-select w-77px h-38px m-auto">
                            <option>미납</option>
                          </select>
                        </td>
                        <td>
                          <div className="tbl_btn_icons">
                            <button className="btn btn-default p-0">
                              <img
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                alt=""
                              />
                            </button>
                            <button className="btn btn-default p-0">
                              <img
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                alt=""
                              />
                            </button>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>김동홍</td>
                        <td>모두</td>
                        <td>₩1,200,000</td>
                        <td>-</td>
                        <td>
                          <select className="form-select w-77px h-38px m-auto">
                            <option>미납</option>
                          </select>
                        </td>
                        <td>
                          <div className="tbl_btn_icons">
                            <button className="btn btn-default p-0">
                              <img
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                alt=""
                              />
                            </button>
                            <button className="btn btn-default p-0">
                              <img
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                alt=""
                              />
                            </button>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>김동홍</td>
                        <td>모두</td>
                        <td>₩1,200,000</td>
                        <td>-</td>
                        <td>
                          <select className="form-select w-77px h-38px m-auto">
                            <option>미납</option>
                          </select>
                        </td>
                        <td>
                          <div className="tbl_btn_icons">
                            <button className="btn btn-default p-0">
                              <img
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                alt=""
                              />
                            </button>
                            <button className="btn btn-default p-0">
                              <img
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                alt=""
                              />
                            </button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="successfull_btn show_success_toast_msg service_cencellation_toast flex align-items-center">
        <div className="show_info_text">
          <img
            alt=""
            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
          />
        </div>
        <h4 className="color_white fs16 fw-400 line_height pl20 mb-0">
          결제 항목이 추가되었습니다.
        </h4>
        {/* <h4 className="color_white fs16 fw-400 line_height pl20 mb-0">
          결제 정보가 저장되었습니다.
        </h4> */}
      </div>
    </>
  );
}
export default SalesDashboardPublish4;
