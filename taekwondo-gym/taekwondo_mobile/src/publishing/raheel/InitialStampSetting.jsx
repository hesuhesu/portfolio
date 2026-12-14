import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import HeaderPublish from "../prior2/common2/HeaderPublish";
import MainMenuPublish from "../prior2/common2/MainMenuPublish";

import styles from './InitialStampSetting.module.css';
import RegisterTraineePopup from './RegisterTraineePopup';
import RegisterTraineePopupUnSelect from './RegisterTraineePopupUnSelect';


function InitialStampSetting() {

    const [showPopup, setshowPopup] = React.useState(false);



    const [showModal, setShowModal] = useState(false);


    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className={styles.initial_stamp}>
                        <h2>수련생 조회</h2>
                        <div className="initial_stamp_header row flex align-items-end">
                            <div className="col-12 col-md-3">
                                <div className='row'>
                                    <div className="col-12 col-md-6 ps-0">
                                        <div className="form_row">
                                            <div className="is_heading_title flex align-items-center">
                                                <strong className='color_black2 fs16 fw-700 line_height'>품계</strong>

                                                <img
                                                    alt=""
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/dot.svg`}
                                                />
                                                <strong>급 검색</strong>
                                            </div>
                                            <div className="inputWithIcon initial_header_icon">
                                                <input
                                                    type="text"
                                                    placeholder="품 / 단 선택"
                                                    className="inputField form-control"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 ps-0 pe-0">
                                        <div className="form_row">
                                            <label className="form-label d-none d-md-block mb7" style={{ visibility: "hidden" }}>
                                                입력
                                            </label>
                                            <div className="inputWithIcon initial_header_icon">
                                                <input
                                                    type="text"
                                                    placeholder="급 선택"
                                                    className="inputField form-control"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-3 pl30 pe-0">
                                <div className="form_row">
                                    <label className="form-label form_lable">이름/이메일 검색</label>
                                    <input
                                        type="text"
                                        placeholder="이름 혹은 이메일 입력"
                                        className="form-control inputField"
                                    />
                                </div>
                            </div>
                            <div className="col-12 col-md-6 pl30">
                                <div className="flex align-items-center">
                                    <button className='all_btn mr10'>검색 초기화</button>
                                    <button className="all_btn dark_blue_btn width_95">검색 하기</button>
                                </div>
                            </div>
                        </div>
                        <div className={`${styles.is_search_sec}`}>
                            <div className="flex align-items-center justify-content-between">
                                <div className="flex align-items-center">
                                    <div className="is_search_info_box width_127">
                                        <span>액셀 양식 받기</span>
                                    </div>
                                    <div className="is_search_info_box width_141">
                                        <span>수련생 일괄 등록</span>
                                    </div>
                                </div>
                                <div className='flex align-items-center gap-2'>
                                    {/* dummy btn */}
                                    <button className="all_btn blue_btn" onClick={() => setShowModal(true)}>
                                        등록 전
                                    </button>
                                    {/* dummy btn */}

                                    <button className="all_btn blue_btn" onClick={() => setshowPopup(true)}>
                                        수련생 등록
                                    </button>

                                </div>
                            </div>
                            <div className="flex align-items-center justify-content-center py-5" style={{ minHeight: 'calc(100vh - 410px)' }}  >
                                <div className="is_ss_icon_content">
                                    <div className={`${styles.is_ss_icon}`}>
                                        <img
                                            alt=""
                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/search_icon.png`}
                                        />
                                    </div>
                                    <h4 className='mb-0'>등록된 수련생이 없습니다.</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                {/* customPopup */}
                <RegisterTraineePopup
                    show={showPopup}
                    onHide={() => setshowPopup(false)}
                />
                {/* customPopup */}





                <RegisterTraineePopupUnSelect
                    show={showModal}
                    onHide={() => setShowModal(false)}
                />

            </div>
        </div>
    )
}

export default InitialStampSetting;