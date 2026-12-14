import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function ViewDetailsPopup({ showDetailsPopup, onCloseDetailsPopup }) {
    return (
        <Modal className="view_details_popup" show={showDetailsPopup} onHide={onCloseDetailsPopup} centered>
            <Modal.Body>
                <button className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                    onClick={onCloseDetailsPopup}
                > 
                    <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                    />
                </button>
                <div className="view_details_popup_content">
                    <h2 className='color_black2 fs24 fw-700 line_height pb30 text-center font_pretendard mb-0'>출석 현황</h2>
                    <div className='view_details_header'>
                        <div className="d-flex align-items-center gap-5">
                            <div className="view_details_list">
                                <div className="d-flex align-items-center">
                                    <h4 className="mb-0">수련생</h4>
                                    <h4 className="mb-0 text-primary">Hana david park</h4>
                                </div>
                            </div>
                            <div className="view_details_list">
                                <div className="d-flex align-items-center">
                                    <h4 className="mb-0">품계</h4>
                                    <h4 className="mb-0 text-primary">9급</h4>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='row view_details_popup_body'>
                        <div className='col-12 col-md-6'>
                            <h2 className='text-center color_black2 fs20 line_height fw-700 mb-0 pb24 font_pretendard'>전체 출석 현황</h2>
                            <div className='vd_popup_body_content'>
                                <h2 className='mb-0'>누적 정보</h2>

                                <div className="row">
                                    <div className="col-12 col-md-4">
                                        <div className='cumulative_info_box text-center'>
                                            <p className='mb-0'>도장에 <br /> 등록한지</p>
                                            <h4 className='mb-0'>254일 째</h4>
                                        </div>

                                    </div>
                                    <div className="col-12 col-md-4">
                                        <div className='cumulative_info_box'>
                                            <p className='mb-0'>지금까지 <br /> 출석일수</p>
                                            <h4 className='mb-0'>20일</h4>
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-4">
                                        <div className='cumulative_info_box'>
                                            <p className='mb-0'>전체 <br /> 출석률(%)</p>
                                            <h4 className='mb-0'>8%</h4>
                                        </div>
                                    </div>
                                </div>

                                <div className='vd_prograss_bar'>
                                    <h4 className='mb-0'>승급 관련 정보</h4>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '30%' }} aria-valuenow="30" aria-valuemin="0" aria-valuemax="100" >
                                            30%
                                        </div>
                                    </div>

                                    <div className='vd_prograss_bar_text flex align-items-center justify-content-center pt-3'>
                                        <p className='mb-0'>다음 승급일까지 남은 출석일 수</p>
                                        <strong>0일</strong>
                                    </div>
                                </div>

                                <div className='attendence_trend'>
                                    <h2 className='mb-0'>출석 추이</h2>
                                    <div className='attendence_trend_box'>
                                        <h4 className='mb-0'> api 348*179 </h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='col-12 col-md-6'>
                            <h2 className='color_black2 fs20 line_height fw-700 text-center mb-0 pb24 font_pretendard'>월별 출석 현황</h2>
                            <div className='vd_popup_body_content bg_color_gray'>
                                <h2 className='mb-0'>월별 출석 현황</h2>


                                <div className='attendance_bar'>
                                    <p className='mb-0'>2025년 04월 출석일</p>
                                    <strong className='color_blue fs14 fw-700 line_height'>0일</strong>
                                </div>
                                <div className='date_picker_main'>
                                    <h2 className='mb-0'>출석 기록 및 기록 수정</h2>

                                    <div className='date_picker_box'>
                                        <input type="date" className="custom-datepicker" />
                                    </div>
                                </div>

                                <div className='pt-3 flex align-items-center justify-content-center gap-2'>
                                    <button className='all_btn all_btn_small width_135'>선택 날짜 결석 처리</button>
                                    <button className='all_btn all_btn_small blue_btn width_135'>선택 날짜 출석 처리</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Modal.Body>
        </Modal>
    );
}

export default ViewDetailsPopup;
