import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";


function PromotionReviewTemporaryToastPopup() {

    // Show the success toast message
    const [toastType, setToastType] = useState(null); // 'success' or 'danger'

    const showToast = (type) => {
        setToastType(type);
        setTimeout(() => {
            setToastType(null);
        }, 9000);
    };
    // Show the success toast message


    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="promotion_examination promotion_exam_card_view">
                        <div className="promotion_examination_header">
                            <div className="d-flex align-items-center justify-content-between">
                                <div className="promotion_examination_header_links">
                                    <ul>
                                        <li>
                                            <a href="#" className="width_95 active">기본 동작</a>
                                        </li>
                                        <li>
                                            <a href="#" className="width_64">품세</a>
                                        </li>
                                        <li>
                                            <a href="#" className="width_78">겨루기</a>
                                        </li>
                                        <li>
                                            <a href="#" className="width_64">격파</a>
                                        </li>
                                        <li>
                                            <a href="#" className="width_78">줄넘기</a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="promotion_examination_header_btn">
                                    <button onClick={() => showToast('success')} className="all_btn blue_btn height_46 width_92">심사완료</button>
                                </div>
                            </div>
                            <div className="list_top">
                                <div className="d-flex gap-10px">
                                    <div role="group" className="btn-group list_type">
                                        <button type="button" className="btn btn-light active type_grid"></button>
                                        <button type="button" className="btn btn-light type_list"></button>
                                    </div>
                                </div>
                                <div className="list_top_select_field">
                                    <select class="form-select formSelectField width_124">
                                        <option>정렬 선택</option>
                                        <option>정렬 선택</option>
                                    </select>
                                </div>
                            </div>
                        </div> 
                        <div className="promotion_examination_body">
                            <div className="promotion_examination_body_inner">
                                <div className="promotion_examination_body_header">
                                    <p>심사 인원 수<strong>36</strong><span>명</span></p>

                                    <div className="d-flex align-items-center"> 
                                        <button className="all_btn height_38 width_144 p10 fs14 ml10">심사 대상자 수정하기</button>
                                        <button className="all_btn height_38 width_108 p10 fs14 ml10">일괄 합격 처리</button>
                                    </div>
                                </div>
                                <div className="promotion_examination_reviewer_list"> 

                                    <ul>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                    
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span> 
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                    
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span> 
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                    
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span> 
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                    
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span> 
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                    
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span> 
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                    
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span> 
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box"> 
                                                <div className='csd_cross_icon'>
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                    />
                                                </div>
                                                <div className="p_exam_reviewer_box_header">
                                                    <div className="p_exam_reviewer_box_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                        />
                                                    </div>
                                                    <h4>Hana david park</h4>
                                                    <p>1980. 01. 23</p>
                                                    
                                                </div>
                                                <div className="p_exam_reviewer_box_body">
                                                    <div className="p_exam_reviewer_box_body_detail">
                                                        <span>1품 10급</span>

                                                        <div className="polygone_group_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                                            />
                                                        </div>

                                                        <strong>1품 / 12급</strong>
                                                    </div>
                                                </div>
                                                <div className="p_exam_reviewer_box_footer">
                                                    <div className='alphabet_digits_box_main'>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box active'>
                                                                <span>A</span> 
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>B</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>C</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>D</span>
                                                            </div>
                                                        </div>
                                                        <div className='alphabet_digits_box_li'>
                                                            <div className='alphabet_digits_box'>
                                                                <span>F</span>
                                                            </div>
                                                        </div>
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

            {/* Success Toast */}
            {toastType === 'success' && (
                <div className='successfull_btn show_success_toast_msg promotion_exam_toast flex align-items-center'>
                    <div className='show_info_text'> 
                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
                        />
                    </div>
                    <h4 className='color_white fs16 fw-400 line_height pl20 mb-0'>
                        채점 내용이 임시 저장되었습니다.
                    </h4>
                </div>
            )}
        </div>
    )
}
export default PromotionReviewTemporaryToastPopup;