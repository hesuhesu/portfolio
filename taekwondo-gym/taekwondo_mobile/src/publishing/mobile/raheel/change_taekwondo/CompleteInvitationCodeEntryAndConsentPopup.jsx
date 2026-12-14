import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../../../login.css';

function CompleteInvitationCodeEntryAndConsentPopup() {
  // screen reload popop
  const [showDashboardScreenPopup, setShowDashboardScreenPopup] =
    useState(false);
  useEffect(() => {
    setShowDashboardScreenPopup(true);
  }, []);
  const handleCloseDashboardScreenPopup = () => {
    setShowDashboardScreenPopup(false);
  };
  // screen reload popop

  return (
    <>
      <div className="mobile_wrapper width_360px">
        <div className="mobile_wrapper_inner promotion_certificate_mob_home change_taekwondo_dojo_main">
          <div className="mob_top_icon_main d-flex align-items-center">
            <div className="mob_top_icon">
              <img
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/nav_left_icon.svg`}
                alt=""
              />
            </div>
            <h4>태권도장 변경</h4>
          </div>

          <div className="mob_mid_content">
            <div className="plaining_complete_detail change_taekwondo_dojo">
              <div className="row border_bottom pl30 pb20 pr30">
                <div className="col-12 col-md-12">
                  <div className="form_row_with_btn_main">
                    <label className="form-label form_lable">
                      신규 도장 초대코드
                    </label>
                    <div className="form_row_with_btn color_gray">
                      <div className="form_row">
                        <input
                          type="text"
                          className="form-control inputField"
                          placeholder="초대 코드 입력"
                        />
                      </div>
                      <button className="all_btn light_gray_btn width_115 ml5">
                        인증 완료
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="plaining_complete_detail_li pb-0 pt20">
                <div className="plaining_complete_list">
                  <div className="plaining_complete_li">
                    <p>도장 변경 시 유의사항</p>
                  </div>
                  <div className="plaining_complete_li">
                    <span>도장 변경 전, 아래 내용을 꼭 확인해 주세요.</span>
                    <div className="plaining_complete_li_inner">
                      <ul>
                        <li>
                          <div className="plaining_complete_li_inner_list">
                            <h4>출석 데이터 초기화</h4>
                            <div className="plaining_complete_li_inner_list_ul">
                              <div className="plaining_complete_li_inner_list_li">
                                <p>
                                  - 기존 도장의 출석 현황 데이터는 초기화되며
                                  복구가 불가능합니다.
                                </p>
                              </div>
                              <div className="plaining_complete_li_inner_list_li">
                                <p>
                                  - 초기화 항목: 출석 횟수, 출석일, 승급일까지
                                  남은 일수 등
                                </p>
                              </div>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className="plaining_complete_li_inner_list">
                            <h4>승급증 유지 및 체계 변경</h4>
                            <div className="plaining_complete_li_inner_list_ul">
                              <div className="plaining_complete_li_inner_list_li">
                                <p>- 기존에 획득한 승급증은 유지됩니다.</p>
                              </div>
                              <div className="plaining_complete_li_inner_list_li">
                                <p>
                                  - 단, 더 이상 기존 도장의 승급 체계에 따른
                                  승급증은 획득할 수 없습니다.
                                </p>
                              </div>
                              <div className="plaining_complete_li_inner_list_li">
                                <p>
                                  - 변경된 도장의 승급 체계에 따라 새로운 승급증
                                  획득이 가능합니다.
                                </p>
                              </div>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className="plaining_complete_li_inner_list">
                            <h4>결제 내역 확인 불가</h4>
                            <div className="plaining_complete_li_inner_list_ul">
                              <div className="plaining_complete_li_inner_list_li">
                                <p>
                                  - 도장 변경 후에는 기존 도장의 결제 내역을
                                  시스템에서 조회할 수 없습니다.
                                </p>
                              </div>
                              <div className="plaining_complete_li_inner_list_li">
                                <p>
                                  - 결제 내역이 필요하신 경우, 카드사 앱 또는
                                  카드사 결제 내역을 통해 직접 확인해 주세요.
                                </p>
                              </div>
                            </div>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row pt10 pl30 pr30 pb-0">
                <div className="col-12 col-md-12 p-0">
                  <div className="checkbox_with_text">
                    <div className="sd_check_box_main">
                      <label className="tick_custom_checkbox">
                        <input type="checkbox" />
                        <span className="tick_checkmark"></span>
                      </label>
                    </div>
                    <p className="checkbox_text">
                      위 내용을 확인 후 도장 변경을 진행하겠습니다.
                    </p>
                  </div>
                </div>
              </div>

              <div className="plaining_complete_btn pt30 pl30 pr30 w-100">
                <button className="all_btn blue_btn w-100">
                  도장 변경하기
                </button>
              </div>
            </div>
          </div>
          <div className="mob_btm_menu_main">
            <div className="mob_btm_menu">
              <ul>
                <li role="button">홈</li>
                <li role="button" className="active">
                  출석 현황
                </li>
                <li role="button">결제</li>
                <li role="button">승급증</li>
                <li role="button">내정보</li>
              </ul>
            </div>
            <div className="mob_btm_menu_bar_main">
              <div className="mob_btm_menu_bar"></div>
            </div>
          </div>
        </div>

        <Modal
          className="plaining_complete_popup"
          show={showDashboardScreenPopup}
          onHide={handleCloseDashboardScreenPopup}
          backdrop={true}
          centered
        >
          <Modal.Body className="custom_popup list_screen_failed_popup">
            <button
              className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
              onClick={handleCloseDashboardScreenPopup}
            >
              <img
                alt=""
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
              />
            </button>
            <div className="custom_popup_body">
              <h2 className="mb-0 line_height_34 pb-0">
                신규 태권도장으로  <br /> 이관하시겠습니까?
              </h2>

              <div className="custom_table_btn pt16">
                <button className="all_btn light_blue_btn width_65 height_46">
                  취소
                </button>
                <button className="all_btn blue_btn width_95 height_46 ml10">
                  도장 변경
                </button>
              </div>
            </div>
          </Modal.Body>
        </Modal>
      </div>
    </>
  );
}

export default CompleteInvitationCodeEntryAndConsentPopup;
