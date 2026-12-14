import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';

import DeleteTraineePopup from './DeleteTraineePopup';

function RegisterTraineePopup(props) {

    // Show the success toast message
    const [showSuccess, setShowSuccess] = useState(false);
    const handleSubmit = () => {
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
        }, 7000);
    };
    // Show the success toast message

    // const [showDeleteTrainee, setShowDeleteTrainee] = useState(false);

    // const handleOpenDeleteTrainee = () => {
    //     setShowDeleteTrainee(true);
    // };

    // const handleCloseDeleteTrainee = () => {
    //     setShowDeleteTrainee(false);
    // }; 

    const [showDeleteTrainee, setShowDeleteTrainee] = useState(false);

    const handleOpenDeleteTrainee = () => {
        setShowDeleteTrainee(true);
    };

    const handleCloseDeleteTrainee = () => {
        setShowDeleteTrainee(false);
    };

    if (showDeleteTrainee) {
        // When popup is shown, render only popup
        return (
            <DeleteTraineePopup
                showDeleteTrainee={showDeleteTrainee}
                onCloseDeleteTrainee={handleCloseDeleteTrainee}
            />
        );
    }




    return (
        <Modal
            {...props}
            dialogClassName="customModalWidth"
            size="xl"
            aria-labelledby="contained-modal-title-vcenter"
            centered
            className="custom_poup_main"
        >
            {/* popup cross button */}
            <Modal.Header closeButton className='border-0'> </Modal.Header>

            <Modal.Header className='justify-content-center border-0 py-0'>
                <Modal.Title id="contained-modal-title-vcenter" className="popupHeader center">
                    수련생 등록 하기
                </Modal.Title>
            </Modal.Header>

            <Modal.Body className="popup_body">
                {/* First Row */}
                <div className="row">
                    <div className="col-12 col-md-6">
                        <h2 className="popup_field_heading">이미지 첨부</h2>
                        <div className="d-flex align-items-center">

                            {/* unselect img */}
                            {/* <div className="user_profile_img">
                                <div className="user_profile_img_icon">
                                    <img src="/assets/icons/img_icon.svg" alt="이미지 아이콘" />
                                    <span>이미지 업로드</span>
                                </div>
                            </div> */}
                            <div className="user_profile_img_upload">  
                                <img
                                    alt=""
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/user_profile_img.png`}
                                />
                            </div>

                            <div className="user_profile_img_info ps-4">
                                <p className='mb-0'>
                                    - PNG, JPG 이미지 <br />
                                    - 이미지 크기 : 150x150 권장 <br />
                                    - 파일용량 : 3MB 이하
                                </p>
                                <button type="button" className="all_btn width_109">
                                    이미지 첨부
                                </button>
                            </div>

                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">수련생명</label>
                            <input
                                type="text"
                                placeholder="Robert Smith Pambula"
                                className="form-control inputField ps-2"
                            />
                        </div>
                        <div className="form_row pt-4">
                            <label className="form-label form_lable">생년월일</label>
                            <div className="inputWithIcon">
                                <input
                                    type="text"
                                    placeholder="1990.12.30"
                                    className="form-control inputField"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Second Row */}
                <div className="row pt24">
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">수련생 국적</label>
                            <select className="form-select formSelectField">
                                <option>미국 (US)</option>
                                <option>미국 (US)</option>
                            </select>
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="row">
                            <div className="col-12 col-md-6">
                                <div className="form_row">
                                    <label className="form-label form_lable">품계</label>
                                    <select className="form-select formSelectField">
                                        <option>2단</option>
                                    </select>
                                </div>
                            </div>
                            <div className="col-12 col-md-6 ps-0">
                                <div className="form_row">
                                    <label className="form-label d-none d-md-block mb7" style={{ visibility: "hidden" }}>
                                        입력
                                    </label>
                                    <div className="icon_right">
                                        <input
                                            type="text"
                                            placeholder="입력"
                                            className="inputField input_text_left"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* third row */}
                <div className="row pt24">
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">전화번호</label>
                            <input type="text" className="form-control inputField"
                                placeholder="0103254165" />
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">이메일</label>
                            <input type="text" className="form-control inputField" placeholder="testrobertsmith@hotmail.com" />
                        </div>
                    </div>
                </div>

                {/* forth row */}
                <div className="row pt24">
                    <div className="col-12 col-md-6">
                        <div className="row align-items-end">
                            <div className="col-12 col-md-6 pr8">
                                <div className="form_row">
                                    <label className="form-label form_lable">입관일</label>
                                    <div className="inputWithIcon">
                                        <input
                                            type="text"
                                            placeholder="1990.12.30"
                                            className="form-control inputField"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-6 ps-0">
                                <div className="form_row">
                                    <label className="form-label form_lable">상태</label>
                                    <select className="form-select formSelectField">
                                        <option>휴관생</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">결제일</label>
                            <div className="addNumIcon">
                                <input
                                    type="text"
                                    className="inputField input_text_left"
                                    placeholder="20"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* fifth row */}
                <div className="row pt24">
                    <div className="col-12 col-md-12">
                        <div className="form_row">
                            <label className="form-label form_lable">메모</label>
                            <input type="text" className="form-control inputField" placeholder="메모 어쩌고 저쩌고 태권도 메모 어쩌고 저쩌고 태권도 메모 어쩌고 저쩌고 태권도 메모 어쩌고 저쩌" />
                        </div>
                    </div>
                </div>

            </Modal.Body>
            <Modal.Footer className="popup_footer flex justify-content-center border-0">
                {/* <Button onClick={props.onHide} className=' m-0'>등록 완료</Button> */}

                <div className='d-flex align-items-center justify-content-center m-0'>
                    {/* delete trainee button */}
                    <button onClick={handleOpenDeleteTrainee} className='all_btn light_blue_btn width_109 mr10'>수련생 삭제</button>
                    {/* edit completed button */}
                    <button onClick={handleSubmit} className='all_btn blue_btn width_92'>수정완료</button>
                </div>
            </Modal.Footer>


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
                        메모 어쩌고 저쩌고 태권도 메모 어쩌고 저쩌고 태권도 메모 어쩌고 저쩌고 태권도 메모 어쩌고 저쩌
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

            <DeleteTraineePopup
                showDeleteTrainee={showDeleteTrainee}
                onCloseDeleteTrainee={handleCloseDeleteTrainee}
            />

        </Modal>
    );
}

export default RegisterTraineePopup;
