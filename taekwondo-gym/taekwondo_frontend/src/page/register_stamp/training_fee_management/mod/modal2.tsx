// my_modal md

import { Modal } from "react-bootstrap";

const TrainingFeeManagementModal2 = () => {
    const handleClose = () => { }
    return <>
        <Modal.Body>
            <button
                className="btn btn-default p-0 position-absolute ri ght-20px"
                onClick={handleClose}
            >
                <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} alt="" />
            </button>
            <h3>개인별 결제 항목 정보</h3>

            <div className="row gx-30px">
                <div className="col-6">
                    <div className="frm_row">
                        <label className="form-label">수련생명</label>
                        <input
                            placeholder=""
                            className="form-control"
                            value="Robert Smith Pambula"
                            disabled
                        />
                    </div>
                </div>
                <div className="col-6">
                    <div className="frm_row">
                        <label className="form-label">생년월일</label>
                        <div className="inputWithIcon">
                            <input
                                type="date"
                                className="form-control inputField"
                                // name="gym_user_brth_ymd"
                                disabled
                            ></input>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row mt-25px gx-30px">
                <div className="col-6">
                    <div className="frm_row">
                        <label className="form-label">전화번호</label>
                        <input placeholder="" className="form-control" value="01012344567" disabled />
                    </div>
                </div>
                <div className="col-12 col-md-6 mt-3px">
                    <div className="row align-items-end">
                        <div className="col-6">
                            <div className="frm_row">
                                <label className="form-label form_lable">결제일</label>
                                <div className="addNumIcon">
                                    <input
                                        type="text"
                                        className="inputField input_text_left"
                                        placeholder="30"
                                        name="gym_user_pmt_d"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 ps-0">
                            <div className="form_row">
                                <label className="form-label form_lable">상태</label>
                                <select className="form-select formSelectField">
                                    <option>수련생</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row mt-25px gx-30px">
                <div className="col-12">
                    <div className="frm_row">
                        <label className="form-label">메모</label>
                        <input placeholder="내용을 입력해주세요 (최대 60자)" className="form-control" />
                    </div>
                </div>
            </div>

            <div className="table_scroll mb-20px mt-25px">
                <table className="table my_table">
                    <colgroup>
                        <col style={{ width: '20%' }} />
                        <col style={{ width: '25%' }} />
                        <col style={{ width: '25%' }} />
                        <col style={{ width: '25%' }} />
                    </colgroup>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>항목명</th>
                            <th>항목별 결제금액</th>
                            <th>항목 삭제</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>수련비</td>
                            <td>₩500,000</td>
                            <td>
                                <button className="btn btn-light w-53px m-auto">삭제</button>
                            </td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>식비</td>
                            <td>₩500,000</td>
                            <td>
                                <button className="btn btn-light w-53px m-auto">삭제</button>
                            </td>
                        </tr>
                        <tr>
                            <td>3</td>
                            <td>시험비</td>
                            <td>₩500,000</td>
                            <td>
                                <button className="btn btn-light w-53px m-auto">삭제</button>
                            </td>
                        </tr>
                        <tr>
                            <td>4</td>
                            <td>픽업비</td>
                            <td>₩500,000</td>
                            <td>
                                <button className="btn btn-light w-53px m-auto">삭제</button>
                            </td>
                        </tr>
                        <tr>
                            <td>5</td>
                            <td>
                                <input placeholder="항목 명 입력" className="form-control t_center" />
                            </td>
                            <td>
                                <input placeholder="금액 입력" className="form-control t_center" />
                            </td>
                            <td>
                                <button className="btn btn-grey w-53px m-auto">추가</button>
                            </td>
                        </tr>
                        <tr>
                            <td>5</td>
                            <td>7월 소</td>
                            <td>100000</td>
                            <td>
                                <button className="btn btn-secondary w-53px m-auto">추가</button>
                            </td>
                        </tr>
                        <tr>
                            <td colSpan={4}>
                                <button className="btn btn-default btn_add_item">
                                    <img
                                        className="me-8px"
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_add_item.png`}
                                        alt=""
                                    />
                                    항목 추가 하기
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="box_total">
                <label className="form-label">총 납부 금액</label>
                <div>
                    <span>₩</span>100,000,000
                </div>
            </div>
            <div className="custom_table_btn pt30">
                <button className="btn btn-secondary w-95px h-46px">취소</button>
                <button className="btn btn-primary  w-95px h-46px ms-10px" disabled>
                    저장 하기
                </button>
            </div>
        </Modal.Body>
    </>
}

export default TrainingFeeManagementModal2;