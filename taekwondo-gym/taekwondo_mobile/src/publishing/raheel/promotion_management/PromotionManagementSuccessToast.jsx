import React, { useState } from 'react';
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";



function PromotionManagementSuccessToast() {


    // Show the success toast message
    const [showSuccess, setShowSuccess] = useState(false);
    const handleSubmit = () => {
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
        }, 9000);
    };
    // Show the success toast message

    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="promotion_management">
                        <div className="promotion_management_body">
                            <div className="promotion_management_heading">
                                <h2>품계 관리ㅇㅇ</h2>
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
                                                        <option>품단 선택</option>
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
                                                <button onClick={handleSubmit} className="all_btn blue_btn w-100">품계 추가하기</button>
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
                                                <button className="all_btn width_104 height_38">품계 삭제하기</button>
                                            </div>
                                        </div>
                                        <div className="pm_right_body">
                                            <h2>유급 전자 승급증</h2>
                                            <div className="pm_paid_certificate_list">
                                                <ul className="p-0">
                                                    <li>
                                                        <div className="pm_pc_img_box">
                                                            <div className="pm_pc_img">
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img1.png`}
                                                                />
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="pm_pc_img_box">
                                                            <div className="pm_pc_img">
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img2.png`}
                                                                />
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="pm_pc_img_box">
                                                            <div className="pm_pc_img">
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img3.png`}
                                                                />
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="pm_pc_img_box">
                                                            <div className="pm_pc_img">
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img4.png`}
                                                                />
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="pm_pc_img_box">
                                                            <div className="pm_pc_img">

                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img5.png`}
                                                                />
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="pm_pc_img_box">
                                                            <div className="pm_pc_img">
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img6.png`}
                                                                />
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="pm_pc_img_box">
                                                            <div className="pm_pc_img">
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img7.png`}
                                                                />
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="pm_pc_img_box">
                                                            <div className="pm_pc_img">
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img8.png`}
                                                                />
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="pm_pc_img_box">
                                                            <div className="pm_pc_img">

                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/pm_pc_img9.png`}
                                                                />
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



            {/* toast msg show */}
            {/* {showSuccess && (
                <div className='successfull_btn show_info_text_main show_success_toast_msg flex align-items-center'>
                    <div className='show_info_text'>
                        <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
                            />
                    </div>
                    <h4 className='color_white fs16 fw-400 line_height pl20 mb-0'>
                        메모 어쩌고 저쩌고 태권도 메모 어쩌고 저쩌고 태권도 메모 어쩌고 저쩌고 태권도 메모 어쩌고 저쩌
                    </h4>
                </div>
            )} */}


            {/* big toast msg show */}
            {showSuccess && (
                <div className='successfull_btn show_info_text_main show_success_toast_msg flex align-items-center height_94 right'>
                    <div className='show_info_text'>
                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
                        />
                    </div>
                    <h4 className='color_white fs16 fw-400 line_height pl20 mb-0'>
                        체계가 성공적으로 등록되었습니다. <br />
                        원하지 않는 체계가 있을 경우 [체계 삭제 하기] 기능을  <br />
                        사용해 주십시요.
                    </h4>
                </div>
            )};

        </div>
    )
}

export default PromotionManagementSuccessToast;