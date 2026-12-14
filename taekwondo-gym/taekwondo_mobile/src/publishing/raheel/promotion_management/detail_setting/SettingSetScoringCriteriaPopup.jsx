import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import HeaderPublish from '../../../prior2/common2/HeaderPublish';
import MainMenuPublish from '../../../prior2/common2/MainMenuPublish';

function SettingSetScoringCriteriaPopup() {
  const [
    showSettingSetScoringCriteriaPopup,
    setShowSettingSetScoringCriteriaPopup,
  ] = useState(false);

  useEffect(() => {
    setShowSettingSetScoringCriteriaPopup(true);
  }, []);

  const handleCloseSettingSetScoringCriteriaPopup = () => {
    setShowSettingSetScoringCriteriaPopup(false);
  };

  return (
    <div className="bootstrap_wrapper">
      <MainMenuPublish />
      <div className="main-container">
        <HeaderPublish />
        <div className="body-box">
          <div className="detailed_setting_main">
            <div className="detailed_setting_content">
              <div className="detailed_setting_left">
                <div className="detailed_setting_left_header">
                  <h2>심사 기준 관리 고급 설정</h2>
                </div>
                <div className="detailed_setting_left_body">
                  <div className="detailed_setting_list">
                    <ul>
                      <li>
                        <div class="tick_checkbox_box">
                          <label class="tick_custom_checkbox">
                            <input type="checkbox" />
                            <span class="tick_checkmark"></span>
                            <span class="checkbox_label_text"> 전체 선택</span>
                          </label>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main active">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">급</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">1품</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">2품</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3품</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4품</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5품</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">1단</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">2단</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3단</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4단</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5단</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6단</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">1품</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">1품</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="ds_custom_dropdown_main">
                          <div class="ds_custom_dropdown tick_checkbox_box">
                            <div class="ds_dropdown_header">
                              <div class="d-flex align-items-center justify-content-between w-100">
                                <label class="tick_custom_checkbox">
                                  <input
                                    type="checkbox"
                                    class="select_all_checkbox"
                                  />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">1품</span>
                                </label>
                                <span class="dropdown_arrow"></span>
                              </div>
                            </div>
                          </div>
                          <div class="custom_dropdown_options">
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">9급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">8급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">7급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">6급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">5급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">4급</span>
                                </label>
                              </div>
                            </div>
                            <div className="custom_dropdown_option_li">
                              <div class="tick_checkbox_box">
                                <label class="tick_custom_checkbox">
                                  <input type="checkbox" />
                                  <span class="tick_checkmark"></span>
                                  <span class="checkbox_label_text">3급</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="detailed_setting_right">
                <div className="detailed_setting_right_header">
                  <h2>심사 항목 관리</h2>

                  <div className="d-flex align-items-end">
                    <button className="all_btn fs14 p10 height_38 width_108">
                      점수 기준 설정
                    </button>
                    <button className="all_btn blue_btn width_92 ml10">
                      저장하기
                    </button>
                  </div>
                </div>
                <div className="detailed_setting_table">
                  <table className="table align-middle text-center">
                    <thead className="table-light table_head">
                      <tr className="thead_tr">
                        <th>심사 항목</th>
                        <th>심사 내용</th>
                        <th>삭제 선택</th>
                      </tr>
                    </thead>
                    <tbody className="table_body">
                      <tr>
                        <td>품세</td>
                        <td className="text-left">
                          자세의 정확성, 동작의 정확성, 동작기술의 정확성,
                          동작의 연결 및 조화, 힘의 강유(剛柔), 속도 의
                          완급(緩急), 동작의 흐름, 자세의 안정성, 방어 및
                          공격동작의 안정성, 동작 간 안정성
                        </td>
                        <td>
                          <button className="all_btn small_btn fs14 width_80 p10">
                            삭제 하기
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>품세</td>
                        <td className="text-left">
                          자세의 정확성, 동작의 정확성, 동작기술의 정확성,
                          동작의 연결 및 조화, 힘의 강유(剛柔), 속도 의
                          완급(緩急), 동작의 흐름, 자세의 안정성, 방어 및
                          공격동작의 안정성, 동작 간 안정성
                        </td>
                        <td>
                          <button className="all_btn small_btn fs14 width_80 p10">
                            삭제 하기
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>품세</td>
                        <td className="text-left">
                          자세의 정확성, 동작의 정확성, 동작기술의 정확성,
                          동작의 연결 및 조화, 힘의 강유(剛柔), 속도 의
                          완급(緩急), 동작의 흐름, 자세의 안정성, 방어 및
                          공격동작의 안정성, 동작 간 안정성
                        </td>
                        <td>
                          <button className="all_btn small_btn fs14 width_80 p10">
                            삭제 하기
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>품세</td>
                        <td className="text-left">
                          자세의 정확성, 동작의 정확성, 동작기술의 정확성,
                          동작의 연결 및 조화, 힘의 강유(剛柔), 속도 의
                          완급(緩急), 동작의 흐름, 자세의 안정성, 방어 및
                          공격동작의 안정성, 동작 간 안정성
                        </td>
                        <td>
                          <button className="all_btn small_btn fs14 width_80 p10">
                            삭제 하기
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>품세</td>
                        <td className="text-left">
                          자세의 정확성, 동작의 정확성, 동작기술의 정확성,
                          동작의 연결 및 조화, 힘의 강유(剛柔), 속도 의
                          완급(緩急), 동작의 흐름, 자세의 안정성, 방어 및
                          공격동작의 안정성, 동작 간 안정성
                        </td>
                        <td>
                          <button className="all_btn small_btn fs14 width_80 p10">
                            삭제 하기
                          </button>
                        </td>
                      </tr>
                      <tr className="table_footer">
                        <td>항목 명 입력</td>
                        <td>심사 내용 입력</td>
                        <td>
                          <button className="all_btn light_blue_btn height_38 fs14 width_129 p10">
                            심사항목 등록하기
                          </button>
                        </td>
                      </tr>
                    </tbody>
                    {/* <tfoot className="table_footer">
                                            <tr> 
                                                <td>항목 명 입력</td>
                                                <td>심사 내용 입력</td> 
                                                <td>
                                                    <button className="all_btn light_blue_btn height_38 fs14 width_129 p10">심사항목 등록하기</button>
                                                </td>
                                            </tr>
                                        </tfoot>  */}
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal
        className="change_passward_popup detalied_setting_popup"
        show={showSettingSetScoringCriteriaPopup}
        onHide={handleCloseSettingSetScoringCriteriaPopup}
        backdrop={true}
        centered
      >
        <Modal.Body className="custom_popup">
          <button
            className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
            onClick={handleCloseSettingSetScoringCriteriaPopup}
          >
            <img
              alt=""
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
            />
          </button>

          <div className="custom_popup_body">
            <h2 className="mb-0">점수 기준 설정</h2>

            <div className="d-flex align-items-center">
              <button className="all_btn fs14 p10 blue_btn height_38 width_116">
                점수 기준 5단계
              </button>
              <button className="all_btn fs14 height_38 width_116 p10 ml8">
                점수 기준 3단계{' '}
              </button>
            </div>

            <div className="detalied_setting_popup_table">
              <table className="table align-middle text-center mb-0">
                <thead className="table-light table_head">
                  <tr className="thead_tr">
                    <th>번호</th>
                    <th>점수</th>
                    <th>점수 내용</th>
                    <th>시스템 반영 점수</th>
                  </tr>
                </thead>
                <tbody className="table_body">
                  <tr>
                    <td>1</td>
                    <td>A</td>
                    <td>90점 이상</td>
                    <td>90</td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>B</td>
                    <td>80점 이상</td>
                    <td>90</td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>C</td>
                    <td>70점 이상</td>
                    <td>70</td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>D</td>
                    <td>50점 이상</td>
                    <td>50</td>
                  </tr>
                  <tr>
                    <td>5</td>
                    <td>F</td>
                    <td className="color_red">60점 이하 승급 불가</td>
                    <td className="color_red">60</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="screening_screen">
              <div className="screening_screen_box">
                <h3>심사 화면 예시</h3>

                <div className="screening_screen_box_img">
                  <img
                    alt=""
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/screening_img2.png`}
                  />
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center justify-content-center pt30">
              <button className="all_btn light_blue_btn p10 width_64">
                닫기
              </button>
              <button className="all_btn blue_btn width_92 p10 ml10">
                저장하기{' '}
              </button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}
export default SettingSetScoringCriteriaPopup;
