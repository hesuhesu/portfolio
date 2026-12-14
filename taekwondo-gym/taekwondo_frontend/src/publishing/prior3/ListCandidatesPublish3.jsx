import React from 'react';
import HeaderPublish from "../prior2/common2/HeaderPublish";
import MainMenuPublish from "../prior2/common2/MainMenuPublish";
import { useState } from "react";

function ListCandidatesPublish3() {
    const [isActive, setIsActive] = useState(true);

    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="content_wrapper_middle left x1100px">
                        <h2 className="filter_heading">승급 대상자 목록</h2>
                        <div className="filter_section light">
                            <div className="frm_row">
                                <label className="form-label">품계</label>
                                <div className="d-flex gap-10px">
                                    <div className="input-group">
                                        <span className="input-group-text w-46px bg_fff" role="button">
                                            <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_filter_input.png`} alt="" />
                                        </span>
                                        <input placeholder="품 / 단 선택" className="form-control ps-0 border-start-0 w-166px" />
                                    </div>
                                    <div className="input-group">
                                        <span className="input-group-text w-46px bg_fff" role="button">
                                            <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_filter_input.png`} alt="" />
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
                                    <button className="btn btn-light w-110px h-46px">검색 초기화</button>
                                    <button className="btn btn-dark w-95px h-46px">검색 하기</button>
                                </div>
                            </div>
                        </div>

                        <div className="list_top">
                            <div className="d-flex gap-10px">
                                <div role="group" className="btn-group list_type">
                                    <button type="button" className={`btn btn-light ${isActive == true ? 'active' : ''} type_grid`} onClick={() => setIsActive(true)}></button>
                                    <button type="button" className={`btn btn-light ${isActive == false ? 'active' : ''} type_list`} onClick={() => setIsActive(false)}></button>
                                </div>
                                <select className="form-select w-118px h-38px">
                                    <option disabled selected>정렬 선택</option>
                                </select>
                            </div>
                            <div className="d-flex gap-10px">
                                <button type="button" className="btn btn-light w-127px h-46px">심사 항목 관리</button>
                                <button type="button" className="btn btn-primary w-127px h-46px">심사 시작 하기</button>
                            </div>
                        </div>

                        <div className="list_section">
                            <div className="form-check list_chkbox">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault1"
                                    checked
                                />
                                <label className="form-check-label" htmlFor="flexCheckDefault1">품계<span>1품</span></label>
                            </div>

                            <div className="cand_grid_outer">
                                <div className="cand_item active">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: `url(${import.meta.env.VITE_URL_PATH}/assets/icons/cand_thumb.png) no-repeat center`, backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                                <div className="cand_item active">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: "url(/assets/icons/cand_thumb2.png) no-repeat center", backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                                <div className="cand_item active">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: `url(${import.meta.env.VITE_URL_PATH}/assets/icons/cand_thumb.png) no-repeat center`, backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                                <div className="cand_item active">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: `url(${import.meta.env.VITE_URL_PATH}/assets/icons/cand_thumb.png) no-repeat center`, backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                                <div className="cand_item active">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: `url(${import.meta.env.VITE_URL_PATH}/assets/icons/cand_thumb.png) no-repeat center`, backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                            </div>

                            <div className="form-check list_chkbox mt-34px">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault1"
                                    checked
                                />
                                <label className="form-check-label" htmlFor="flexCheckDefault1">품계<span>2품</span></label>
                            </div>

                            <div className="cand_grid_outer">
                                <div className="cand_item active">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: `url(${import.meta.env.VITE_URL_PATH}/assets/icons/cand_thumb.png) no-repeat center`, backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                                <div className="cand_item active">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: `url(${import.meta.env.VITE_URL_PATH}/assets/icons/cand_thumb.png) no-repeat center`, backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                                <div className="cand_item">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: "url(/assets/icons/cand_thumb3.png) no-repeat center", backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                                <div className="cand_item">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: "url(/assets/icons/cand_thumb2.png) no-repeat center", backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                                <div className="cand_item active">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: `url(${import.meta.env.VITE_URL_PATH}/assets/icons/cand_thumb.png) no-repeat center`, backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                            </div>

                            <div className="form-check list_chkbox mt-34px">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault1"
                                    checked
                                />
                                <label className="form-check-label" htmlFor="flexCheckDefault1">품계<span>2품</span></label>
                            </div>

                            <div className="cand_grid_outer">
                                <div className="cand_item">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: `url(${import.meta.env.VITE_URL_PATH}/assets/icons/cand_thumb.png) no-repeat center`, backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                                <div className="cand_item">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: `url(${import.meta.env.VITE_URL_PATH}/assets/icons/cand_thumb.png) no-repeat center`, backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                                <div className="cand_item">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: "url(/assets/icons/cand_thumb3.png) no-repeat center", backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                                <div className="cand_item">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: "url(/assets/icons/cand_thumb2.png) no-repeat center", backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
                                    </div>
                                </div>
                                <div className="cand_item">
                                    <div className="cand_top">
                                        <div className="cand_img" style={{ background: `url(${import.meta.env.VITE_URL_PATH}/assets/icons/cand_thumb.png) no-repeat center`, backgroundSize: "cover" }}></div>
                                        <div className="cand_info">
                                            <div>홍길동</div>
                                            <div>1980.01.23</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>1품 / 12급</div>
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

export default ListCandidatesPublish3;