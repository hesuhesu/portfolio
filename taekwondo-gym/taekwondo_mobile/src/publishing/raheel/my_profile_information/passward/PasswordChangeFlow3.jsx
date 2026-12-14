import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function PasswordChangeFlow3({ showPasswordChangeFlow3, onClosePasswordChangeFlow3 }) {
    return (
        <Modal
            className="change_passward_popup"
            show={showPasswordChangeFlow3}
            onHide={onClosePasswordChangeFlow3}
            centered
        >
            <Modal.Body className='custom_popup'>
                <button
                    className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                    onClick={onClosePasswordChangeFlow3}
                >
                    <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                    />
                </button>
                <div className='custom_popup_body'>
                    <h2 className='mb-0'>비밀번호 변경</h2>

                    <div className='popup_form'>
                        <div className="row">
                            <div className="col-12 col-md-12">
                                <div className="form_row_with_btn">
                                    <div className="form_row">
                                        <div className='lable_dot d-flex align-items-center pb10'>
                                            <label className="form-label form_lable pb-0">휴대폰 번호</label>
                                            <div className="lable_require_dot" />
                                        </div>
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
                                    <button className="all_btn light_gray_btn width_127">인증 하기</button>
                                </div>
                            </div>
                        </div>
                        <div className="row pt24">
                            <div className="col-12 col-md-12">
                                <div className="form_row">
                                    <label className="form-label form_lable">현재 비밀번호 입력</label>
                                    <input type="text" className="form-control inputField"
                                        placeholder="비밀번호를 입력해 주세요" />
                                </div>
                            </div>
                        </div>
                        <div className="row pt24">
                            <div className="col-12 col-md-12">
                                <div className="form_row">
                                    <label className="form-label form_lable">신규 비밀번호 입력</label>
                                    <input type="text" className="form-control inputField"
                                        placeholder="8~20자리의 숫자, 영문, 특수문자 조합으로 설정해 주세요" />
                                </div>
                            </div>
                        </div>
                        <div className="row pt24">
                            <div className="col-12 col-md-12">
                                <div className="form_row">
                                    <label className="form-label form_lable">비밀번호 재입력</label>
                                    <input type="text" className="form-control inputField"
                                        placeholder="비밀번호를 재입력해 주세요" />
                                </div>
                            </div>
                        </div>
                        <div className="row pt30">
                            <div className="col-12 col-md-12 d-flex align-items-center justify-content-center">
                                <button className='all_btn disable_btn width_137'>비밀번호 재설정</button>
                            </div>
                        </div>
                    </div>
                </div>
            </Modal.Body>
        </Modal>
    );
}

export default PasswordChangeFlow3;
