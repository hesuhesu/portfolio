import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import MainMenuPublish from '../../prior2/common2/MainMenuPublish';
import HeaderPublish from '../../prior2/common2/HeaderPublish';
function DraftedTeacherAdministratorListsToast() {
  const [toastType, setToastType] = useState(null);

  const showToast = (type) => {
    setToastType(type);
    setTimeout(() => {
      setToastType(null);
    }, 9000);
  };

  useEffect(() => {
    showToast('success');
  }, []);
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

      {toastType === 'success' && (
        <div className="successfull_btn show_success_toast_msg flex align-items-center">
          <div className="show_info_text">
            <img
              alt=""
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
            />
          </div>
          <h4 className="color_white fs16 fw-400 line_height pl20 mb-0">
            [사범/관리자명] 사범 / 관리자가 등록 되었습니다.
          </h4>
        </div>
      )}
    </div>
  );
}

export default DraftedTeacherAdministratorListsToast;
