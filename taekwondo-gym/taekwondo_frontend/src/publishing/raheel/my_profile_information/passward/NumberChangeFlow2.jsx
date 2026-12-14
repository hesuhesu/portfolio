import React, { useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function NumberChangeFlow2({ showNumberChangeFlow2, onCloseNumberChangeFlow2 }) {

    // Show the success toast message
        const [showSuccess, setShowSuccess] = useState(false);
        const handleSubmit = () => {
            setShowSuccess(true);
            setTimeout(() => {
                setShowSuccess(false);
            }, 7000);
        };
        // Show the success toast message
    
    return (
        <Modal
            className="change_passward_popup"
            show={showNumberChangeFlow2}
            onHide={onCloseNumberChangeFlow2}
            centered
        >
            <Modal.Body className='custom_popup'>
                <button
                    className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                    onClick={onCloseNumberChangeFlow2}
                >
                    <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                    />
                </button>
                <div className='custom_popup_body'>
                    <h2 className='mb-0'>휴대폰 번호 변경</h2>
                    <div className='popup_form'>
                        <div className="row">
                            <div className="col-12 col-md-12">
                                <div className="form_row_with_btn">
                                    <div className="form_row">
                                        <label className="form-label form_lable">현재 휴대폰 인증 하기</label> 
                                        <input
                                            type="text"
                                            className="form-control inputField"
                                            placeholder="01056781234"
                                        />
                                    </div>
                                    <button className="all_btn light_gray_btn width_127">인증 코드 전송</button>
                                </div>
                            </div>
                            <div className="col-12 col-md-12 pt10">
                                <div className="form_row_with_btn">
                                    <div className="form_row">
                                        {/* <div className='lable_dot d-flex align-items-center pb10'>
                                            <label className="form-label form_lable pb-0">휴대폰 번호</label>
                                            <div className="lable_require_dot" />
                                        </div> */}
                                        <input
                                            type="text"
                                            className="form-control inputField"
                                            placeholder="456789"
                                        />
                                    </div>
                                    <button className="all_btn light_gray_btn width_127">인증완료</button>
                                </div>
                            </div>
                        </div>
                        <div className="row pt24">
                            <div className="col-12 col-md-12">
                                <div className="form_row_with_btn">
                                    <div className="form_row">
                                        <label className="form-label form_lable">변경할 휴대폰 인증하기</label> 
                                        <input
                                            type="text"
                                            className="form-control inputField"
                                            placeholder="01056781234"
                                        />
                                    </div>
                                    <button className="all_btn light_gray_btn width_127">인증 코드 전송</button>
                                </div>
                            </div>
                            <div className="col-12 col-md-12 pt10">
                                <div className="form_row_with_btn">
                                    <div className="form_row">
                                        {/* <div className='lable_dot d-flex align-items-center pb10'>
                                            <label className="form-label form_lable pb-0">휴대폰 번호</label>
                                            <div className="lable_require_dot" />
                                        </div> */}
                                        <input
                                            type="text"
                                            className="form-control inputField"
                                            placeholder="456789"
                                        />
                                    </div>
                                    <button className="all_btn light_gray_btn width_127">인증완료</button>
                                </div>
                            </div>
                        </div>
                        <div className="row pt24">
                            <div className="col-12 col-md-12">
                                <div className="form_row">
                                    <label className="form-label form_lable">비밀번호 입력</label>
                                    <input type="text" className="form-control inputField"
                                        placeholder="!@Test123" />
                                </div>
                            </div>
                        </div>
                        <div className="row pt30">
                            <div className="col-12 col-md-12 d-flex align-items-center justify-content-center">
                                <button onClick={handleSubmit} className='all_btn blue_btn width_137'>비밀번호 재설정</button>
                            </div>
                        </div>
                    </div>
                </div>
            </Modal.Body>

            {/* toast msg show */}
            {showSuccess && (
                <div className='successfull_btn show_info_text_main show_success_toast_msg flex align-items-center'>
                    <div className='show_info_text'>
                        <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
                            />
                    </div>
                    <h4 className='color_white fs16 fw-400 line_height pl20 mb-0'>
                        휴대폰 번호가 정상적으로 변경되었습니다.
                    </h4>
                </div>
            )}


            {/* big toast msg show */}
            {/* {showSuccess && (
                <div className='successfull_btn show_info_text_main show_success_toast_msg flex align-items-center'>
                    <div className='show_info_text'>
                        <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
                            />
                    </div>
                    <h4 className='color_white fs16 fw-400 line_height pl20 mb-0'>
                        양식이 성공적으로 다운로드되었습니다. <br />
                        다운로드 폴더에서 파일을 확인하신 후, 양식에 맞춰 수련생 정보를 작성해 주세요. <br />
                        작성 완료 후, [수련생 일괄 등록] 메뉴에서 업로드하시면 됩니다.
                    </h4>
                </div>
            )}; */}

        </Modal>
    );
}

export default NumberChangeFlow2;
