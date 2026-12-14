import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";


function PromotionManagementDeletionPopup() {
    const [showFailedTraineeRegistrationsPopup, setShowFailedTraineeRegistrationsPopup] = useState(false);

    useEffect(() => { 
        setShowFailedTraineeRegistrationsPopup(true);
    }, []);

    const handleCloseFailedTraineeRegistrationsPopup = () => {
        setShowFailedTraineeRegistrationsPopup(false);
    };

    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="promotion_management">
                        <div className="promotion_management_body">
                            <div className="promotion_management_heading">
                                <h2>품계 관리</h2>
                            </div> 
                            <div className="promotion_management_body_content">
                                <div className="pm_body_left"> 
                                    <div className="pm_main_img_box">
                                        <div className="pm_main_img">
                                             <img
                                                alt=""
                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_main_img.png`}
                                            />
                                        </div>
                                    </div>
                                    <div className="pm_form">
                                        <div className="row">
                                            <div className="col-12 col-md-6 ps-0 pe-0">
                                                <div className="form_row">
                                                    <label className="form-label form_lable pb13">품계 설정</label>
                                                    <select className="form-select formSelectField">
                                                        <option>단 선택</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6 pl8 pe-0 d-flex align-items-end">
                                                <div className="form_row">
                                                    <label className="form-label d-none d-md-block mb7" style={{ visibility: "hidden" }}>
                                                        입력
                                                    </label>
                                                    <div className="icon_right">
                                                        <input
                                                            type="text"
                                                            placeholder="숫자 입력"
                                                            className="inputField input_text_left"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="row pt24">
                                            <label className="form-label form_lable px-0">띠 타입</label>
                                            <div className="pm_btn_group px-0">
                                                <button className="all_btn light_blue_btn height_38">단색 띠</button>
                                                <button className="all_btn height_38 ml8">줄 띠</button>
                                                <button className="all_btn height_38 ml8">혼합 띠</button>
                                            </div>
                                        </div>

                                        <div className="row pt24">
                                            <div className="col-12 col-md-12 p-0">
                                                <h2 className="lable_custom">단색 설정</h2>
                                                <label class="custom_checkbox">
                                                    <input type="checkbox" />
                                                    <span class="checkmark"></span>
                                                    <span class="checkbox_label_text">7030A0</span>
                                                </label> 
                                            </div>
                                        </div>

                                        <div className="row pt24">
                                            <div className="col-12 col-md-12 px-0">
                                                <button className="all_btn blue_btn w-100">품계 추가하기</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="pm_body_right">
                                    <div className="pm_body_right_content">
                                        <div className="pm_right_header">
                                            <div className="pm_right_header_left">
                                                <div className="pm_header_btns">
                                                    <button className="all_btn blue_btn height_38">급</button>
                                                    <button className="all_btn height_38 ml8">품</button>
                                                    <button className="all_btn height_38 ml8">단</button>
                                                </div>
                                            </div>
                                            <div className="pm_right_header_right">
                                                <button className="all_btn light_blue_btn width_104 height_38">체계 삭제하기</button>
                                            </div>
                                        </div>
                                        <div className="pm_right_body">
                                            <h2>유급 전자 승급증</h2>
                                            <div className="pm_paid_certificate_list">
                                                <ul className="p-0">
                                                    <li>
                                                        <div className='pm_deletion_img_box'>
                                                            <div className="pm_pc_img_box">
                                                                <div className="pm_pc_img">
                                                                   <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img1.png`}
                                                                />
                                                                </div>
                                                            </div>
                                                            <div className='pm_pc_img_title'>
                                                                <h4>8급</h4>
                                                            </div>
                                                        </div>

                                                    </li>
                                                    <li>
                                                        <div className='pm_deletion_img_box'>
                                                            <div className="pm_pc_img_box">
                                                                <div className="pm_pc_img">
                                                                   <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img2.png`}
                                                                />
                                                                </div>
                                                            </div>
                                                            <div className='pm_pc_img_title'>
                                                                <h4>8급</h4>
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className='pm_deletion_img_box'>
                                                            <div className="pm_pc_img_box">
                                                                <div className="pm_pc_img">
                                                                    <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img3.png`}
                                                                />
                                                                </div>
                                                            </div>
                                                            <div className='pm_pc_img_title'>
                                                                <h4>8급</h4>
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className='pm_deletion_img_box'>
                                                            <div className="pm_pc_img_box">
                                                                <div className="pm_pc_img">
                                                                    <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img4.png`}
                                                                />
                                                                </div>
                                                            </div>
                                                            <div className='pm_pc_img_title'>
                                                                <h4>8급</h4>
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className='pm_deletion_img_box'>
                                                            <div className="pm_pc_img_box">
                                                                <div className="pm_pc_img">
                                                                    <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img5.png`}
                                                                />
                                                                </div>
                                                            </div>
                                                            <div className='pm_pc_img_title'>
                                                                <h4>8급</h4>
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className='pm_deletion_img_box'>
                                                            <div className="pm_pc_img_box">
                                                                <div className="pm_pc_img">
                                                                     <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img6.png`}
                                                                />
                                                                </div>
                                                            </div>
                                                            <div className='pm_pc_img_title'>
                                                                <h4>8급</h4>
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className='pm_deletion_img_box'>
                                                            <div className="pm_pc_img_box">
                                                                <div className="pm_pc_img">
                                                                    <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img7.png`}
                                                                />
                                                                </div>
                                                            </div>
                                                            <div className='pm_pc_img_title'>
                                                                <h4>8급</h4>
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className='pm_deletion_img_box'>
                                                            <div className="pm_pc_img_box">
                                                                <div className="pm_pc_img">
                                                                    <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img8.png`}
                                                                />
                                                                </div>
                                                            </div>
                                                            <div className='pm_pc_img_title'>
                                                                <h4>8급</h4>
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className='pm_deletion_img_box'>
                                                            <div className="pm_pc_img_box">
                                                                <div className="pm_pc_img">
                                                                    <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img9.png`}
                                                                />
                                                                </div>
                                                            </div>
                                                            <div className='pm_pc_img_title'>
                                                                <h4>8급</h4>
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
                    </div>
                </div>
            </div> 
 
            {/* Trainee Failer Registration Failure List */}
            <Modal
                className="failed_trainee_reistration_popup pm_deletion_popup"
                show={showFailedTraineeRegistrationsPopup}
                onHide={handleCloseFailedTraineeRegistrationsPopup}
                backdrop={true}
                centered
            >
                <Modal.Body className='custom_popup'>
                    <button
                        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                        onClick={handleCloseFailedTraineeRegistrationsPopup}
                    >
                        <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                    />
                    </button>

                    <div className='custom_popup_body'>
                        <h2 className='mb-0'>
                            선택하신 품계를 정말로 삭제 <br />
                            하시겠습니까? 
                        </h2>  
                        <div className='custom_table_btn pt-0'>
                            <button className='all_btn light_blue_btn width_64'>취소</button>
                            <button className='all_btn blue_btn width_95 ml10'>삭제 하기</button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
            {/* Trainee Failer Registration Failure List */}
        </div>
    )
}

export default PromotionManagementDeletionPopup;