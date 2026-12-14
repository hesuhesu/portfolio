import { useState } from "react";
import { Modal } from "react-bootstrap";
import { useModal } from "../../../../common/hooks/useModal";
import { usePostV1PromStepUpdate } from "../../../../hooks/stamp_advancement_management/usePostV1PromStepUpdate";

const ScoreStandardSetupModal = ({ gym_id, g_master_id }: { gym_id: string; g_master_id: string }) => {
    const { resetModal } = useModal();
    const [mode, setMode] = useState<number>(3);
    const { mutate: postV1PromStepUpdate } = usePostV1PromStepUpdate();

    const handleClose = () => resetModal(1);

    const handleSave = () => {
        if (mode === 5) {
            postV1PromStepUpdate({
                gym_id: gym_id,
                g_master_id: g_master_id,
                audit_step: 'A,B,C,D,F',
            });
        }
        else if (mode === 3) {
            postV1PromStepUpdate({
                gym_id: gym_id,
                g_master_id: g_master_id,
                audit_step: 'A,B,F',
            }, {
                onSuccess: (res) => {
                    if (Number(res.data.code) === 1000) resetModal(1);
                }
            });
        }
    }

    return (
        <>
            <Modal.Body className='custom_popup'>
                <button
                    className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                    onClick={handleClose}
                >
                    <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                    />
                </button>

                <div className='custom_popup_body'>
                    <h2 className='mb-0'>점수 기준 설정</h2>

                    <div className="d-flex align-items-center">
                        <button className={mode === 5 ? "all_btn fs14 p10 blue_btn height_38 width_116" : "all_btn fs14 p10 height_38 width_116"} onClick={() => setMode(5)}>점수 기준 5단계</button>
                        <button className={mode === 3 ? "all_btn blue_btn fs14 height_38 width_116 p10 ml8" : "all_btn fs14 height_38 width_116 p10 ml8"} onClick={() => setMode(3)}>점수 기준 3단계 </button>
                    </div>

                    <div className='detalied_setting_popup_table'>
                        <table className="table align-middle text-center mb-0">
                            <thead className='table-light table_head'>
                                <tr className='thead_tr'>
                                    <th>번호</th>
                                    <th>점수</th>
                                    <th>점수 내용</th>
                                    <th>시스템 반영 점수</th>
                                </tr>
                            </thead>
                            <tbody className='table_body'>
                                <tr>
                                    <td>1</td>
                                    <td>A</td>
                                    <td>90점 이상</td>
                                    <td>90</td>
                                </tr>

                                {mode === 5 ? (
                                    <>
                                        <tr>
                                            <td>2</td>
                                            <td>B</td>
                                            <td>80점 이상</td>
                                            <td>80</td>
                                        </tr>
                                        <tr>
                                            <td>3</td>
                                            <td>C</td>
                                            <td>70점 이상</td>
                                            <td>70</td>
                                        </tr>
                                        <tr>
                                            <td>4</td>
                                            <td>D</td>
                                            <td>60점 이상</td>
                                            <td>60</td>
                                        </tr>
                                    </>
                                ) :
                                    <tr>
                                        <td>2</td>
                                        <td>B</td>
                                        <td>80점 이상</td>
                                        <td>75</td>
                                    </tr>
                                }
                                <tr>
                                    <td>5</td>
                                    <td>F</td>
                                    <td className='color_red'>60점 이하 승급 불가</td>
                                    <td className='color_red'>0</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className='screening_screen'>
                        <div className='screening_screen_box'>
                            <h3>심사 화면 예시</h3>

                            <div className='screening_screen_box_img'>

                                <img
                                    alt=""
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/screening_img${mode === 5 ? '2' : ''}.png`}
                                />
                            </div>


                        </div>
                    </div>

                    <div className="d-flex align-items-center justify-content-center pt30">
                        <button className="all_btn light_blue_btn p10 width_64" onClick={handleClose}>닫기</button>
                        <button className="all_btn blue_btn width_92 p10 ml10" onClick={handleSave}>저장하기 </button>
                    </div>
                </div>
            </Modal.Body>
        </>
    );
}

export default ScoreStandardSetupModal;