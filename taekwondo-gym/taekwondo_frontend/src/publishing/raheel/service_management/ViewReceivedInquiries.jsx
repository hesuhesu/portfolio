import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";


function ViewReceivedInquiries() { 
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
                                    <div className="div_bg">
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
                            <div className="frm_row inline align-items-start border_bottom pl30 pb30"> 
                                <div className="notice_upload_prev">
                                    <div className="prev_img">
                                         <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/add_writing_inquiry.png`} alt="" />
                                    </div>
                                    <div className="prev_info"> 
                                        <span>screenshotsample.jpg</span> 
                                    </div>
                                </div>
                            </div>  
                            <div className="d-flex justify-content-end pt30">
                                <button className="all_btn height_46 width_95">문의 삭제</button>
                            </div>  
                        </div>
                    </div> 
                </div>
            </div>  
        </div>
    )
}
export default ViewReceivedInquiries;