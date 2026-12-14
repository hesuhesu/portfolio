import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";

function TraineeInquiryDeletePopup() { 

     // screen reload popop
        const [showDashboardScreenPopup, setShowDashboardScreenPopup] = useState(false);
        useEffect(() => {
            setShowDashboardScreenPopup(true);
        }, []);
        const handleCloseDashboardScreenPopup = () => {
            setShowDashboardScreenPopup(false);
        };
        // screen reload popop
    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box"> 
                    <div className='service_management_container view_received_inquiries'>
                        <div className="leftbar_wrap service_management_container_left">
                            <div className='leftbar_wrap_inner'>
                                <div className="leftbar active">
                                    <div className="div_bg pt36">
                                        <h3 className="pb-0">공지 목록</h3>
                                        <div className="frm_row">
                                            <div className="input-group">
                                                <input placeholder="문의 필터 : 문의 제목" className="form-control border-end-0" />
                                                <span className="input-group-text w-46px bg_fff" role="button">
                                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_search.png`} alt="" />
                                                </span>
                                            </div>
                                        </div>
                                    </div> 
                                     <div className="list_notices no_btn">
                                        <ul>
                                            <li>
                                                <div className="list_notices_text">
                                                    <h4 className="notice_title">서비스 이용 방법 문의</h4>
                                                    <div className="notice_date_main">
                                                        <div className="notice_date">
                                                            <div className="notice_date_icon">
                                                                <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />
                                                            </div>
                                                            <p>작성일<span>2025.04.29</span></p>
                                                        </div>
                                                        <button className="all_btn blue_border_btn width_80 height_38 p10 fs14">답변 대기</button>
                                                    </div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="list_notices_text">
                                                    <h4 className="notice_title">서비스 이용 방법 문의</h4>
                                                    <div className="notice_date_main">
                                                        <div className="notice_date">
                                                            <div className="notice_date_icon">
                                                                <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />
                                                            </div>
                                                            <p>작성일<span>2025.04.29</span></p>
                                                        </div>
                                                        <button className="all_btn blue_border_btn width_80 height_38 p10 fs14">답변 대기</button>
                                                    </div>
                                                </div>
                                            </li>  
                                            <li>
                                                <div className="list_notices_text">
                                                    <h4 className="notice_title">서비스 이용 방법 문의</h4>
                                                    <div className="notice_date_main">
                                                        <div className="notice_date">
                                                            <div className="notice_date_icon">
                                                                <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />
                                                            </div>
                                                            <p>작성일<span>2025.04.29</span></p>
                                                        </div>
                                                        <button className="all_btn width_80 height_38 p10 fs14">답변 완료</button>
                                                    </div>
                                                </div>
                                            </li> 
                                            <li>
                                                <div className="list_notices_text">
                                                    <h4 className="notice_title">서비스 이용 방법 문의</h4>
                                                    <div className="notice_date_main">
                                                        <div className="notice_date">
                                                            <div className="notice_date_icon">
                                                                <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />
                                                            </div>
                                                            <p>작성일<span>2025.04.29</span></p>
                                                        </div>
                                                        <button className="all_btn width_80 height_38 p10 fs14">답변 완료</button>
                                                    </div>
                                                </div>
                                            </li> 
                                             <li>
                                                <div className="list_notices_text">
                                                    <h4 className="notice_title">서비스 이용 방법 문의</h4>
                                                    <div className="notice_date_main">
                                                        <div className="notice_date">
                                                            <div className="notice_date_icon">
                                                                <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />
                                                            </div>
                                                            <p>작성일<span>2025.04.29</span></p>
                                                        </div>
                                                        <button className="all_btn width_80 height_38 p10 fs14">답변 완료</button>
                                                    </div>
                                                </div>
                                            </li> 
                                            
                                        </ul>
                                    </div>
                                    <div className="no_notices d-none">
                                        <div className='no_notices_icon'>
                                            <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/edit_contained_icon.png`} alt="" />
                                        </div> 
                                        <h4>문의 이력이 없습니다.</h4> 
                                    </div>
                                </div>
                                <div className="notices_tools">
                                    <button className="all_btn blue_btn height_46 w-100">새로운 문의하기</button>
                                </div>
                            </div> 
                        </div> 
                        <div className='service_management_container_right'>  
                            <h2 className="page_title">문의 상세</h2> 
                            <div className="notice_greybox">
                                <h4>서비스 이용 방법 문의</h4>
                                 <div className="notice_date">
                                    <div className="notice_date_icon">
                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />
                                    </div>
                                    <p>작성일<span>2025.04.29</span></p>
                                </div>
                            </div>   
                            <div className="message_from_user">
                                <p> 안녕하세요~ 하나 태권도입니다! <br />서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요.</p>
                                <p>확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~</p>
                            </div> 
                            <div className="frm_row inline align-items-start border_bottom pl30 pb106"> 
                                <div className="notice_upload_prev">
                                    <div className="prev_img">
                                         <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/add_writing_inquiry.png`} alt="" />
                                    </div>
                                    <div className="prev_info"> 
                                        <span>screenshotsample.jpg</span> 
                                    </div>
                                </div>
                            </div>  


                            <div className="response_inquiry">
                                <div className="response_inquiry_icon"> 
                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_reply.png`} alt="" />
                                    
                                </div>
                                <div className="response_inquiry_text">
                                    <p>안녕하세요. OOO 수련생님 <br /> 문의내용에 대한 답변내용칸입니다. 문의내용에 대한 답변내용칸입니다. 문의내용에 대한 답변내용칸입니다. <br /> <br /> 감사합니다~! </p> 
                                </div>
                            </div>
                            <div className="d-flex justify-content-end pt100">
                                <button className="all_btn height_46 width_95">문의 삭제</button>
                            </div>  
                        </div>
                    </div> 
                </div>
            </div>  


              <Modal
                className="pm_deletion_popup"
                show={showDashboardScreenPopup}
                onHide={handleCloseDashboardScreenPopup}
                backdrop={true}
                centered
            >
                <Modal.Body className='custom_popup list_screen_failed_popup'>
                    <button
                        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                        onClick={handleCloseDashboardScreenPopup}
                    >
                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                        />
                    </button> 
                    <div className='custom_popup_body'>
                        <h2 className='mb-0 line_height_34 pb-0'>
                            문의를 정말로 삭제 <br /> 하시겠습니까?
                        </h2>

                        <div className='custom_table_btn'>
                            <button className='all_btn light_blue_btn width_64 height_46'>취소</button>
                            <button className='all_btn blue_btn width_95 height_46 ml10'>삭제 하기</button>
                        </div>
                        
                    </div>
                </Modal.Body>
            </Modal>
        </div>
    )
}
export default TraineeInquiryDeletePopup;