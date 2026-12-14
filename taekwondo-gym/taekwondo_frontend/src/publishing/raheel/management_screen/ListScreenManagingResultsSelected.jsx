import React, { useState } from 'react';
import MainMenuPublish from '../../prior2/common2/MainMenuPublish';
import HeaderPublish from '../../prior2/common2/HeaderPublish';

function ListScreenManagingResultsSelected() {
     
    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="list_screen managing_results_no_one">
                        <h2 className="filter_heading">심사 결과 조회</h2>
                        <div className="initial_stamp_header">
                            <div className='list_screen_filter'>
                                <div className='list_screen_filter_li'>
                                    <div className='filter_screen_inner'>
                                        <div className="form_row">
                                            <label className='form-label form_lable'>품계</label>
                                            <div className='d-flex gap8'>
                                                <div className="inputWithIcon initial_header_icon w-166px">
                                                    <input
                                                        type="text"
                                                        placeholder="품 / 단 선택"
                                                        className="inputField form-control"
                                                    />
                                                </div>
                                                <div className="inputWithIcon initial_header_icon width_156">
                                                    <input
                                                        type="text"
                                                        placeholder="급 선택"
                                                        className="inputField form-control"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="form_row">
                                            <label className='form-label form_lable'>심사 일자</label>
                                            <div className='d-flex'>
                                                <div className="inputWithIcon pr26 dash_between_inputs width_156">
                                                    <input
                                                        type="text"
                                                        placeholder="날짜 선택"
                                                        className="inputField form-control"
                                                    />
                                                </div>
                                                <div className="inputWithIcon width_156">
                                                    <input
                                                        type="text"
                                                        placeholder="날짜 선택"
                                                        className="inputField form-control"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div class="form_row">
                                            <label class="form-label form_lable">합격 여부</label>
                                            <select class="form-select formSelectField width_124">
                                                <option>전체</option>
                                                <option>전체</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className='list_screen_filter_li'>
                                    <div className='filter_screen_inner align-items-end'>
                                        <div className="form_row">
                                            <label className='form-label form_lable'>이름</label>
                                            <input
                                                type="text"
                                                placeholder="대상자 이름 입력"
                                                className="inputField form-control width_228"
                                            />
                                        </div>
                                        <div className="form_row d-flex">
                                            <button className='all_btn'>검색 초기화</button>
                                            <button className='all_btn dark_blue_btn width_95 ml9'>검색 하기</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='list_screen_table'>
                            <div className='d-flex justify-content-end'>
                                <button className='all_btn blue_btn width_168'>승급증 일괄 발급하기</button>
                            </div>
                            <div className='table_list'>
                                <table className="table align-middle text-center">
                                    <thead className='table_head'>
                                        <tr className='thead_tr'>
                                            <th className='table_row_checkbox'>
                                                <label class="tick_custom_checkbox">
                                                    <input type="checkbox" />
                                                    <span class="tick_checkmark"> </span>
                                                </label>
                                            </th>
                                            <th>합격 여부</th>
                                            <th>이름</th>
                                            <th>품계</th>
                                            <th>심사일</th>
                                            <th>승급증 발급일</th>
                                            <th>승급증 발급현황</th>
                                            <th>공유하기</th>
                                        </tr>
                                    </thead>
                                    <tbody className='table_body'>
                                    </tbody>
                                </table>
                                <div className='managing_results_detail'>
                                    <div className='managing_results_detail_inner'>
                                        <div className='managing_results_detail_img'>
                                            <img
                                                alt=""
                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/icon_action_taekwndo.png`}
                                            />
                                        </div>
                                        <h4>승급 대상 수련생이 없습니다.</h4>
                                        <button className='all_btn blue_btn width_168 height_46 m-auto'>수련생 관리하러 가기</button>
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
export default ListScreenManagingResultsSelected;