import React, { useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function DeleteTraineePopup({ showDeleteTrainee, onCloseDeleteTrainee }) {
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
        <Modal
            className="delete_trainee_modal"
            show={showDeleteTrainee}
            onHide={onCloseDeleteTrainee}
            centered
        >
            <Modal.Body className="position-relative">
                <button
                    className="btn btn-default p-0 position-absolute end-0 top-0 m-3 delete_trainee_close_btn"
                    onClick={onCloseDeleteTrainee}
                >

                    <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                    />
                </button>
                <div className="delete_trainee_content">
                    <div className='delete_trainee_content_header'>
                        <h2 className='mb-0'>수련생 삭제하기</h2>
                        <p className='mb-0'> 해당 수련생 정보를 정말로 삭제하시겠습니까? 삭제를 진행하면, 해당 수련생 정보는 복구할 수 없으며, 재등록 시 처음부터 모든 정보를 다시 입력하셔야 합니다.</p>
                    </div>

                    <div className='delete_trainee_content_body'>
                        <div className='delete_trainee_img'>

                            <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/jodo_img_circle.png`}
                            />
                        </div>
                        <div className='delete_trainee_form'>
                            <div className="row pb24">
                                <div className="col-12 col-md-12">
                                    <div className="form_row">
                                        <label className="form-label pb10 mb-0">수련생명</label>
                                        <input type="text" className='form-control bg_gray2' placeholder="Robert Smith Pambula" />
                                    </div>
                                </div>
                            </div>
                            <div className="row pb30">
                                <div className="col-12 col-md-12">
                                    <div className="form_row">
                                        <label className="form-label pb10 mb-0">생년월일</label>
                                        <input type="text" className='form-control bg_gray2' placeholder="1980.12.31" />
                                    </div>
                                </div>
                            </div>

                            <div className='row'>
                                <div className='d-flex align-items-center justify-content-center gap-2'>
                                    <button onClick={() => showToast('success')} className='all_btn light_blue_btn width_64'>취소</button>
                                    <button onClick={() => showToast('danger')} className='all_btn blue_btn width_92'>삭제하기</button>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </Modal.Body>

            {/* Success Toast */}
            {toastType === 'success' && (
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

            {/* Danger Toast */}
            {toastType === 'danger' && (
                <div className='danger_toast_msg successfull_btn show_info_text_main show_success_toast_msg  d-block'>
                    <div className='d-flex align-items-center'>
                        <div className='show_info_text  '>
                            <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_danger.png`}
                            />
                        </div>
                        <h4 className='color_white fs16 fw-400 line_height pl20 mb-0'>삭제 완료 안내 수련생 [수련생명]이(가) 삭제되었습니다.</h4>
                    </div>

                </div>
            )}



        </Modal>
    );
}

export default DeleteTraineePopup;
