import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import MainMenuPublish from '../../prior2/common2/MainMenuPublish';
import HeaderPublish from '../../prior2/common2/HeaderPublish';
function IdPasswordSendKakaoTalkPopup() {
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

  // Show the danger toast message
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [showDangerToast, setShowDangerToast] = useState(false);

  useEffect(() => {
    // Show both toasts
    setShowSuccessToast(true);
    setShowDangerToast(true);

    // Hide both after 9 seconds
    const successTimer = setTimeout(() => setShowSuccessToast(false), 9000);
    const dangerTimer = setTimeout(() => setShowDangerToast(false), 9000);

    return () => {
      clearTimeout(successTimer);
      clearTimeout(dangerTimer);
    };
  }, []);
  // Show the danger toast message
  return (
    <div className="bootstrap_wrapper">
      <MainMenuPublish />
      <div className="main-container">
        <HeaderPublish />
        <div className="body-box">
          <div className="initial_stamp account_management_main">
            <h2 className="pb-0">계정 목록</h2>
            <div className="account_management_content">
              <div className="teacher_administrator_list">
                <div className="teacher_administrator_list_inner">
                  <ul>
                    <li>
                      <div className="teacher_administrator_list_box">
                        <div className="ta_list_box_header">
                          <div className="ta_list_box_header_left">
                            <div className="ta_list_box_img">
                              <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                              />
                            </div>
                            <div className="ta_list_box_header_text">
                              <strong>홍길동</strong>
                              <span>testloginID</span>
                            </div>
                          </div>
                          <div className="ta_list_box_header_right">
                            <div className="contact_social_icon_li">
                              <div className="contact_social_icon">
                                <img
                                  alt=""
                                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                />
                              </div>
                            </div>
                            <div className="contact_social_icon_li">
                              <div className="contact_social_icon">
                                <img
                                  alt=""
                                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="ta_list_box_body">
                          <div className="ta_list_box_body_list">
                            <div className="ta_list_box_body_list_li">
                              <div className="ta_list_box_body_list_text">
                                <span>단</span>
                                <strong>4단 (No.123456)</strong>
                              </div>
                            </div>
                            <div className="ta_list_box_body_list_li">
                              <div className="ta_list_box_body_list_text">
                                <span>전화 번호</span>
                                <strong>01056781234</strong>
                              </div>
                            </div>
                            <div className="ta_list_box_body_list_li">
                              <div className="ta_list_box_body_list_text">
                                <span>생년 월일</span>
                                <strong>1980.01.23</strong>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="ta_list_box_footer">
                          <div className="ta_list_box_footer_inner">
                            <p>
                              123456789012345678901234567890123456789012345678901234567
                            </p>
                          </div>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="teacher_administrator_list_box overlay_box_main">
                        <div className="ta_list_box_header">
                          <div className="ta_list_box_header_left">
                            <div className="ta_list_box_img">
                              <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                              />
                            </div>
                            <div className="ta_list_box_header_text">
                              <strong>홍길동</strong>
                              <span>testloginID</span>
                            </div>
                          </div>
                          <div className="ta_list_box_header_right">
                            <div className="contact_social_icon_li">
                              <div className="contact_social_icon">
                                <img
                                  alt=""
                                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                />
                              </div>
                            </div>
                            <div className="contact_social_icon_li">
                              <div className="contact_social_icon">
                                <img
                                  alt=""
                                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="ta_list_box_body">
                          <div className="ta_list_box_body_list">
                            <div className="ta_list_box_body_list_li">
                              <div className="ta_list_box_body_list_text">
                                <span>단</span>
                                <strong>4단 (No.123456)</strong>
                              </div>
                            </div>
                            <div className="ta_list_box_body_list_li">
                              <div className="ta_list_box_body_list_text">
                                <span>전화 번호</span>
                                <strong>01056781234</strong>
                              </div>
                            </div>
                            <div className="ta_list_box_body_list_li">
                              <div className="ta_list_box_body_list_text">
                                <span>생년 월일</span>
                                <strong>1980.01.23</strong>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="ta_list_box_footer">
                          <div className="ta_list_box_footer_inner">
                            <p>
                              123456789012345678901234567890123456789012345678901234567
                            </p>
                          </div>
                        </div>
                        <div className="overlay_box">
                          <div className="overlay_box_text">
                            <p>임시 저장중</p>
                          </div>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="teacher_administrator_list_box overlay_box_main">
                        <div className="ta_list_box_header">
                          <div className="ta_list_box_header_left">
                            <div className="ta_list_box_img">
                              <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                              />
                            </div>
                            <div className="ta_list_box_header_text">
                              <strong>홍길동</strong>
                              <span>testloginID</span>
                            </div>
                          </div>
                          <div className="ta_list_box_header_right">
                            <div className="contact_social_icon_li">
                              <div className="contact_social_icon">
                                <img
                                  alt=""
                                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                />
                              </div>
                            </div>
                            <div className="contact_social_icon_li">
                              <div className="contact_social_icon">
                                <img
                                  alt=""
                                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="ta_list_box_body">
                          <div className="ta_list_box_body_list">
                            <div className="ta_list_box_body_list_li">
                              <div className="ta_list_box_body_list_text">
                                <span>단</span>
                                <strong>4단 (No.123456)</strong>
                              </div>
                            </div>
                            <div className="ta_list_box_body_list_li">
                              <div className="ta_list_box_body_list_text">
                                <span>전화 번호</span>
                                <strong>01056781234</strong>
                              </div>
                            </div>
                            <div className="ta_list_box_body_list_li">
                              <div className="ta_list_box_body_list_text">
                                <span>생년 월일</span>
                                <strong>1980.01.23</strong>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="ta_list_box_footer">
                          <div className="ta_list_box_footer_inner">
                            <p>
                              123456789012345678901234567890123456789012345678901234567
                            </p>
                          </div>
                        </div>
                        <div className="overlay_box">
                          <div className="overlay_box_text">
                            <p>임시 저장중</p>
                          </div>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        className="pm_deletion_popup account_management_popup"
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
              로그인 아이디와 비밀번호를 <br /> 전송 하시겠습니까?
            </h2>

            <div className="custom_popup_detail">
              <p>
                등록된 [사범/관리자명]의 SMS 또는 카카오톡으로 로그인 정보가
                전송됩니다. 전송된 아이디와 비밀번호를 통해{' '}
              </p>
              <p>T-NECT 도장 관리 시스템에 로그인할 수 있습니다.</p>
            </div>

            <div className="custom_table_btn pt-0">
              <button className="all_btn light_blue_btn width_64 height_46">
                취소
              </button>
              <button className="all_btn blue_btn width_78 height_46 ml10">
                보내기
              </button>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="successfull_btn show_success_toast_msg flex align-items-center">
          <div className="show_info_text">
            <img
              alt=""
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
            />
          </div>
          <h4 className="color_white fs16 fw-400 line_height pl20 mb-0">
            성공적으로 아이디 및 비밀번호가 [선택 한 수단 명]으로 전송 되었습니다.
          </h4>
        </div>
      )}

      {/* Danger Toast */}
      {showDangerToast && (
        <div className="successfull_btn show_success_toast_msg flex align-items-center top90 d-none">
          <div className="show_info_text">
            <img
              alt=""
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_danger.png`}
            />
          </div>
          <h4 className="color_white fs16 fw-400 line_height pl20 mb-0">
            관리자/사범 정보가 삭제 되었습니다.
          </h4>
        </div>
      )}
    </div>
  );
}

export default IdPasswordSendKakaoTalkPopup;
