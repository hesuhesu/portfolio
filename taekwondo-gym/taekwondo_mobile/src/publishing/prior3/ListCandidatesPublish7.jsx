import React from 'react';
import HeaderPublish from "../prior2/common2/HeaderPublish";
import MainMenuPublish3 from '../prior2/common2/MainMenuPublish3';

function ListCandidatesPublish7() {

    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish3 />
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
                        <div className="no_cand">
                            <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/icon_action_taekwndo.png`} alt="" />
                            <h4>승급 대상 수련생이 없습니다.</h4>
                            <button className="btn btn-primary w-168px h-46px m-auto">수련생 관리하러 가기</button>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default ListCandidatesPublish7;