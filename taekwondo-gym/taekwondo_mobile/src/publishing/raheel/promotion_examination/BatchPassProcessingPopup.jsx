import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";


function BatchPassProcessingPopup() {

    // screen reload popop
    const [showDashboardScreenPopup, setShowDashboardScreenPopup] = useState(false);
    useEffect(() => {
        setShowDashboardScreenPopup(true);
    }, []);
    const handleCloseDashboardScreenPopup = () => {
        setShowDashboardScreenPopup(false);
    };
    // screen reload popop

    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="promotion_examination">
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
                                    <button className="all_btn blue_btn height_46 width_92">심사완료</button>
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
                                        <button className="all_btn height_38 width_144 p10 fs14">심사 대상자 수정하기</button>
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
                                    </ul>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div> 
            <Modal
                className="pm_deletion_popup promotion_examination_popup batch_pass_processing"
                show={showDashboardScreenPopup}
                onHide={handleCloseDashboardScreenPopup}
                backdrop={true}
                centered
            >
                <Modal.Body className='custom_popup list_screen_failed_popup'>
                    <button
                        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                        onClick={handleCloseDashboardScreenPopup}
                    >
                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                        />
                    </button> 
                    <div className='custom_popup_body'>
                        <h2 className='mb-0 line_height_24'>
                            정말로 일괄 합격 처리하시겠습니까?
                        </h2> 
                        <div className='custom_popup_detail'>
                            <p>일괄 합격 처리 시, 모든 수련생은 심사 기준 점수 <span>[A]</span>로 자동 채점<br />되어 합격 처리되며, 승급증 발급이 가능한 상태로 전환됩니다. </p>
                            <p>단, <span>[심사 결과 관리]</span> 페이지에서는 개별 점수 수정은 가능하지만,<br /><span>재심사 여부</span> 및 <span>승급 여부</span>는 <span className='color_red'>수정이 불가능</span>하니 유의해 주세요.
                            </p> 
                        </div> 
                        <div className='custom_table_btn pt30'>
                            <button className='all_btn light_blue_btn width_64 height_46'>취소</button>
                            <button className='all_btn blue_btn width_158 height_46 ml10'>일괄 합격 처리 하기</button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </div>
    )
}
export default BatchPassProcessingPopup;