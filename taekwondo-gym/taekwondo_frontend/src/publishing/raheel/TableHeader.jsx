import React from 'react';


function TableHeader({ showSuccess = true, showError = true }) {
    return (
        <div className='training_list_header'>
            <div className='t_list_heading flex align-items-end justify-content-between'>
                <h2 className='color_black2 fs22 fw-700 line_height font_pretendard mb-0'>수련생 조회</h2>


                {showSuccess && (
                    <div className='successfull_btn show_info_text_main flex align-items-center'>
                        <div className='show_info_text'>
                            <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
                            />
                        </div>
                        <h4 className='color_white fs16 fw-400 line_height pl20 mb-0'>수련생이 정상적으로 등록이 되었습니다.</h4>
                    </div>

                )}
                {showError && (
                    <div className='danger_toast_msg show_info_text_main flex align-items-center'>
                        <div className='show_info_text'>
                            <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_danger.png`}
                            />
                        </div>
                        <h4 className='color_white fs16 fw-400 line_height pl20 mb-0'>수련생이 정상적으로 등록이 되었습니다.</h4>
                    </div>
                )}

            </div>

            <div className="initial_stamp_header row flex align-items-end">
                <div className="col-12 col-md-3">
                    <div className='row'>
                        <div className="col-12 col-md-6 ps-0">
                            <div className="form_row">
                                <div className="is_heading_title flex align-items-center">
                                    <strong className='color_black2 fs16 fw-700 line_height'>품계</strong>

                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/dot.svg`}
                                    />
                                    <strong>급 검색</strong>
                                </div>
                                <div className="inputWithIcon initial_header_icon">
                                    <input
                                        type="text"
                                        placeholder="품 / 단 선택"
                                        className="inputField form-control"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 ps-0 pe-0">
                            <div className="form_row">
                                <label className="form-label d-none d-md-block mb7" style={{ visibility: "hidden" }}>
                                    입력
                                </label>
                                <div className="inputWithIcon initial_header_icon">
                                    <input
                                        type="text"
                                        placeholder="급 선택"
                                        className="inputField form-control"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-2 pl30 pe-0">
                    <div className="form_row">
                        <label className="form-label form_lable">상태로 검색</label>
                        <select className="form-select formSelectField">
                            <option>상태 선택</option>
                            <option>상태 선택</option>
                        </select>
                    </div>
                </div>
                <div className="col-12 col-md-3 pl30 pe-0">
                    <div className="form_row">
                        <label className="form-label form_lable">이름/이메일 검색</label>
                        <input
                            type="text"
                            placeholder="이름 혹은 이메일 입력"
                            className="form-control inputField"
                        />
                    </div>
                </div>
                <div className="col-12 col-md-4 pl30 pe-0">
                    <div className="form_row">
                        <div className="flex align-items-center">
                            <button className='all_btn mr10'>검색 초기화</button>
                            <button className="all_btn dark_blue_btn width_95">검색 하기</button>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default TableHeader;