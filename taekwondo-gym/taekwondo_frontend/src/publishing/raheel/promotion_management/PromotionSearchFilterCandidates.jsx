import React from 'react';
import MainMenuPublish from '../../prior2/common2/MainMenuPublish';
import HeaderPublish from '../../prior2/common2/HeaderPublish';
function PromotionSearchFilterCandidates() {
    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="filter_candidates_main">
                        <h2 className="filter_heading">승급 대상자 검색 / 필터링</h2>
                        <div className="filter_section">
                            <div className="frm_row">
                                <label className="form-label">품계</label>
                                <div className="d-flex gap-10px">
                                    <div className="input-group">
                                        <span className="input-group-text w-46px bg_fff" role="button">
                                            <img
                                                alt=""
                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_filter_input.png`}
                                            />
                                        </span>
                                        <input placeholder="품 / 단 선택" className="form-control ps-0 border-start-0 w-166px" />
                                    </div>
                                    <div className="input-group">
                                        <span className="input-group-text w-46px bg_fff" role="button">

                                            <img
                                                alt=""
                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_filter_input.png`}
                                            />
                                        </span>
                                        <input placeholder="급 선택" className="form-control ps-0 border-start-0 w-166px" />
                                    </div>
                                </div>
                            </div>
                            <div className="frm_row">
                                <label className="form-label">이름</label>
                                <input placeholder="대상자 이름 입력" className="form-control w-228px" />
                            </div>
                            <div className="frm_row">
                                <label className="form-label">&nbsp;</label>
                                <div className="d-flex gap-10px">
                                    <button className="all_btn  w-110px h-46px">검색 초기화</button>
                                    <button className="all_btn dark_blue_btn w-95px h-46px">검색 하기</button>
                                </div>
                            </div>
                        </div>
                        <div className="list_top">
                            <div className="d-flex gap-10px">
                                <div role="group" className="btn-group list_type">
                                    <button type="button" className="btn btn-light active type_grid"></button>
                                    <button type="button" className="btn btn-light type_list"></button>
                                </div>
                            </div>
                        </div>
                        <div className='filter_candidates_list'>
                            <div className='filter_candidates_li'>
                                <div className='filter_candidates_content'>
                                    <div className='filter_candidates_heading'>
                                        <h2>품계 <span>1품</span> </h2>
                                        <div className='filter_candidates_content_list'>
                                            <ul>
                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>

                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>

                                                    </div>
                                                </li>
                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>

                                                    </div>
                                                </li>
                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>
                                                    </div>
                                                </li>


                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='filter_candidates_li'>
                                <div className='filter_candidates_content'>
                                    <div className='filter_candidates_heading'>
                                        <h2>품계 <span>2품</span> </h2>
                                        <div className='filter_candidates_content_list'>
                                            <ul>
                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>

                                                    </div>
                                                </li>
                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>

                                                    </div>
                                                </li>
                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className='filter_candidates_card'>
                                                        <div className='filter_candidates_card_header'>
                                                            <div className='filter_candidates_img'>
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <div className='fc_card_header_detail'>
                                                                <h3>홍길동</h3>
                                                                <p>1980.01.23</p>
                                                            </div>
                                                        </div>

                                                        <div className='filter_candidates_card_body'>
                                                            <h3>현재 품계</h3>
                                                            <p>1품 / 12급</p>
                                                        </div>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}
export default PromotionSearchFilterCandidates;