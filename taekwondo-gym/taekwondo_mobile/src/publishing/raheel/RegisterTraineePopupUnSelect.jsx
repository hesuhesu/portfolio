import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';

function RegisterTraineePopupUnSelect(props) {
    const handleSubmit = () => {
        props.onHide();
    };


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
                            <div className="user_profile_img">
                                <div className="user_profile_img_icon">
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/img_icon.png`}
                                    />
                                    <span>이미지 업로드</span>
                                </div>
                            </div>
                            {/* <div className="user_profile_img_upload">
                                <img src="/assets/images/user_profile_img.png" alt="aa" />
                            </div> */}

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
                                placeholder="수련생 명을 입력"
                                className="form-control inputField ps-2"
                            />
                        </div>
                        <div className="form_row pt-4">
                            <label className="form-label form_lable">생년월일</label>
                            <div className="inputWithIcon">
                                <input
                                    type="text"
                                    placeholder="생년월일 선택"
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
                                <option>국가 선택</option>
                                <option>국가 선택</option>
                            </select>
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="row">
                            <div className="col-12 col-md-6">
                                <div className="form_row">
                                    <label className="form-label form_lable">품계</label>
                                    <select className="form-select formSelectField">
                                        <option>선택</option>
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
                                            value="입력"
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
                                placeholder="국번 및 - 없이 숫자만 입력" />
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">이메일</label>
                            <input type="text" className="form-control inputField" placeholder="이메일을 입력" />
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
                                            placeholder="입관일 선택"
                                            className="form-control inputField"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-6 ps-0">
                                <div className="form_row">
                                    <label className="form-label form_lable">상태</label>
                                    <select className="form-select formSelectField">
                                        <option>상태</option>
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
                                    placeholder="1~31 숫자 입력"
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
                            <input type="text" className="form-control inputField" placeholder="내용을 입력해주세요 (최대 60자)" />
                        </div>
                    </div>
                </div>

            </Modal.Body>
            <Modal.Footer className="popup_footer flex justify-content-center border-0">
                {/* <Button onClick={props.onHide} className=' m-0'>등록 완료</Button> */}

                <div className='d-flex align-items-center justify-content-center m-0'>
                    <button onClick={handleSubmit} className='all_btn blue_btn width_95'>등록 완료</button>
                </div>
            </Modal.Footer>



        </Modal>
    );
}

export default RegisterTraineePopupUnSelect;
