import { Modal } from "react-bootstrap";
import TrainingFeeManagement from '../TrainingFeeManagement';

// my_modal sm

const TrainingFeeManagementModal = () => {
    const handleClose = () => { }
    return <>
        <Modal.Body>
            <button
                className="btn btn-default p-0 position-absolute right-20px top-20px"
                onClick={handleClose}
            >
                <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} alt="" />
            </button>
            <h3>공통 결제 항목 설정</h3>
            <p className="grey_box">
                항목 관리 설정을 통해 유저 앱에 노출될 항목과 가격을 설정할 수 있습니다.
                <br />
                결제 항목은 개인별로 따로 설정할 수는 없지만,
                <br />
                유저가 앱에서 결제해야 할 항목을 직접 선택하는 방식으로 운영됩니다.
            </p>
            <div className="table_scroll mb-30px">
                <table className="table my_table">
                    <colgroup>
                        <col style={{ width: '25%' }} />
                        <col style={{ width: '25%' }} />
                        <col style={{ width: '25%' }} />
                        <col />
                    </colgroup>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>항목명</th>
                            <th>비용</th>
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
                            <td>수련비</td>
                            <td>₩500,000</td>
                            <td>
                                <button className="btn btn-light w-53px m-auto">삭제</button>
                            </td>
                        </tr>
                        <tr>
                            <td>3</td>
                            <td>수련비</td>
                            <td>₩500,000</td>
                            <td>
                                <button className="btn btn-light w-53px m-auto">삭제</button>
                            </td>
                        </tr>
                        <tr>
                            <td>4</td>
                            <td>수련비</td>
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
            <button className="btn btn-primary m-auto w-95px h-46px">저장 하기</button>
        </Modal.Body>
    </>
}

export default TrainingFeeManagementModal;