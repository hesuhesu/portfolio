import HeaderPublish from "./common2/HeaderPublish";
import MainMenuPublish from "./common2/MainMenuPublish";
import { useState } from "react";
import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';

function NocticesAndAnnouncementsPublish1c() {
    const [show, setShow] = useState(true);
    return (
        <>
            <ToastContainer position="top-end">
                <Toast className="mytoast lg" onClose={() => setShow(false)} autohide delay={15000} show={show} bg={"secondary"}>
                    <Toast.Body>
                        <div className="d-flex align-items-center color_fff w-auto"><img className="me-20px" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`} alt="" width={20} height={20} />
                            체계가 성공적으로 등록되었습니다.<br />
                            원하지 않는 체계가 있을 경우 [체계 삭제 하기] 기능을<br />
                            사용해 주십시요.
                        </div>
                    </Toast.Body>
                </Toast>
            </ToastContainer>

            <div className="bootstrap_wrapper">
                <MainMenuPublish />
                <div className="main-container">
                    <HeaderPublish />
                    <div className="body-box">
                        <div className="leftbar_wrap">
                            <div>
                                <div className="leftbar active">
                                    <div className="div_bg">
                                        <h3>공지 목록</h3>
                                        <div className="frm_row">
                                            <div className="input-group">
                                                <input placeholder="공지 필터 : 제목 / 키워드" className="form-control border-end-0" />
                                                <span className="input-group-text w-46px bg_fff" role="button">
                                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_search.png`} alt="" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="list_notices">
                                        <ul>
                                            <li className="active">
                                                <div className="form-check">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        value=""
                                                        id=""
                                                    />
                                                </div>
                                                <div>
                                                    <div className="notice_title">학부모를 위한 중요 공지 : 다음 주 월요일부터 오후 수업이 없...</div>
                                                    <div className="notice_date"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />작성일 &nbsp;2025.04.29</div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="form-check">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        value=""
                                                        id=""
                                                        checked
                                                    />
                                                </div>
                                                <div>
                                                    <div className="notice_title">학부모를 위한 중요 공지 : 다음 주 월요일부터 오후 수업이 없...</div>
                                                    <div className="notice_date"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />작성일 &nbsp;2025.04.29</div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="form-check">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        value=""
                                                        id=""
                                                    />
                                                </div>
                                                <div>
                                                    <div className="notice_title">학부모를 위한 중요 공지 : 다음 주 월요일부터 오후 수업이 없...</div>
                                                    <div className="notice_date"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />작성일 &nbsp;2025.04.29</div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="form-check">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        value=""
                                                        id=""
                                                    />
                                                </div>
                                                <div>
                                                    <div className="notice_title">학부모를 위한 중요 공지 : 다음 주 월요일부터 오후 수업이 없...</div>
                                                    <div className="notice_date"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />작성일 &nbsp;2025.04.29</div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="form-check">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        value=""
                                                        id=""
                                                    />
                                                </div>
                                                <div>
                                                    <div className="notice_title">학부모를 위한 중요 공지 : 다음 주 월요일부터 오후 수업이 없...</div>
                                                    <div className="notice_date"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />작성일 &nbsp;2025.04.29</div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="form-check">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        value=""
                                                        id=""
                                                    />
                                                </div>
                                                <div>
                                                    <div className="notice_title">학부모를 위한 중요 공지 : 다음 주 월요일부터 오후 수업이 없...</div>
                                                    <div className="notice_date"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />작성일 &nbsp;2025.04.29</div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="form-check">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        value=""
                                                        id=""
                                                    />
                                                </div>
                                                <div>
                                                    <div className="notice_title">학부모를 위한 중요 공지 : 다음 주 월요일부터 오후 수업이 없...</div>
                                                    <div className="notice_date"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />작성일 &nbsp;2025.04.29</div>
                                                </div>
                                            </li>
                                        </ul>

                                    </div>
                                </div>
                                <div className="notices_tools">
                                    <button className="btn btn-primary w-100 h-46px">새 공지 작성하기</button>
                                </div>
                            </div>
                            <div className="leftbar_contain">
                                <h3>공지 작성</h3>
                                <div className="leftbar_content">
                                    <div className="frm_row inline">
                                        <label className="form-label">공지 노출 여부</label>
                                        <div className="radio_inline">
                                            <div className="form-check">
                                                <input
                                                    className="form-check-input"
                                                    type="radio"
                                                    value=""
                                                    id="flexCheckDefault1"
                                                    checked
                                                />
                                                <label className="form-check-label" htmlFor="flexCheckDefault1">노출</label>
                                            </div>
                                            <div className="form-check">
                                                <input
                                                    className="form-check-input"
                                                    type="radio"
                                                    value=""
                                                    id="flexCheckDefault2"
                                                    false
                                                />
                                                <label className="form-check-label" htmlFor="flexCheckDefault2">비노출</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="frm_row inline mt-25px">
                                        <label className="form-label">상단 고정 여부</label>
                                        <div className="radio_inline">
                                            <div className="form-check">
                                                <input
                                                    className="form-check-input"
                                                    type="radio"
                                                    value=""
                                                    id="flexCheckDefault3"
                                                    checked
                                                />
                                                <label className="form-check-label" htmlFor="flexCheckDefault3">노출</label>
                                            </div>
                                            <div className="form-check">
                                                <input
                                                    className="form-check-input"
                                                    type="radio"
                                                    value=""
                                                    id="flexCheckDefault4"
                                                    false
                                                />
                                                <label className="form-check-label" htmlFor="flexCheckDefault4">비노출</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="frm_row inline mt-25px">
                                        <label className="form-label">노출 기간</label>
                                        <div className="filter_date_range">
                                            <div className="input-group w-140px">
                                                <span className="input-group-text date m-0" role="button">
                                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />
                                                </span>
                                                <input value={"2025.05.02"} placeholder="기간 선택" type="text" className="form-control ps-0 border-start-0 pe-1" />
                                            </div>
                                            <span>~</span>
                                            <div className="input-group w-140px">
                                                <span className="input-group-text date m-0" role="button">
                                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />
                                                </span>
                                                <input value={"2025.05.02"} placeholder="기간 선택" type="text" className="form-control ps-0 border-start-0 pe-1" />
                                            </div>
                                            <div className="color_666 ms-10px f-16">* 기간 선택을 하지 않으면 상시 노출 됩니다.</div>
                                        </div>
                                    </div>

                                </div>
                                <div className="divider mb-20px"> </div>

                                <div className="leftbar_content pt-0">
                                    <div className="frm_row inline">
                                        <label className="form-label">공지 노출 여부</label>
                                        <input placeholder="공지 내용" type="text" className="form-control" value="학부모를 위한 중요 공지 : 다음 주 월요일부터 오후 수업이 없으며 어쩌고저쩌고" />
                                    </div>
                                    <div className="frm_row inline align-items-start mt-25px">
                                        <label className="form-label mt-15px">공지 제목</label>
                                        <div className="textarea_counter lg">
                                            <textarea placeholder="공지 내용" className="form-control">
                                                {`다음 주 월요일부터 오후 수업이 없으며 어쩌고저쩌고다음 주 월요일부터 오후 수업이 없으며 어쩌고저쩌고다음 주 월요일부터 오후\n수업이 없으며 어쩌고저쩌고 👍👉😊😂🤣❤️❤️터 오후 수업이 없으며 어쩌고저쩌고👍👉😊😂🤣❤️❤유튜브에서 가이드 영상 보러가기`}
                                            </textarea>
                                            <div>0/5000</div>
                                        </div>
                                    </div>
                                    <div className="frm_row inline mt-25px">
                                        <label className="form-label">이미지 첨부</label>
                                        <div className="notice_upload_prev">
                                            <div className="prev_img" style={{
                                                background: `url(${import.meta.env.VITE_URL_PATH}/assets/images/notice_sample.png) no-repeat center`, backgroundSize: "cover", backgroundPosition: "center"
                                            }}></div>
                                            <div className="prev_info">
                                                <div>
                                                    - PNG, JPG 이미지<br />
                                                    - 이미지 크기 : 150x150 권장<br />
                                                    - 파일용량 : 3MB 이하
                                                </div>
                                                <button className="btn btn-light w-110px h-46px">이미지 첨부</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="leftbar_btns">
                                    <div className="w-100 d-flex align-items-center justify-content-end">
                                        <button className="btn btn-primary w-95px ms-10px h-46px">등록하기 </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default NocticesAndAnnouncementsPublish1c;