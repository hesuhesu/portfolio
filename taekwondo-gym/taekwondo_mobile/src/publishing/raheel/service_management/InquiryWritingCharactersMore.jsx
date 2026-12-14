import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";


function InquiryWritingCharactersMore() { 
 

    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box"> 
                    <div className='service_management_container'>
                        <div className="leftbar_wrap service_management_container_left">
                            <div className='leftbar_wrap_inner'>
                                <div className="leftbar active">
                                    <div className="div_bg">
                                        <h3>공지 목록</h3>
                                        <div className="frm_row">
                                            <div className="input-group">
                                                <input placeholder="문의 필터 : 문의 제목" className="form-control border-end-0" />
                                                <span className="input-group-text w-46px bg_fff" role="button">
                                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_search.png`} alt="" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="no_notices">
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
                            <div className="leftbar_content">
                                <div className="frm_row inline">
                                    <label className="form-label">문의 제목</label>
                                    <input placeholder="공지 내용" type="text" className="form-control" />
                                </div>
                                <div className="frm_row inline align-items-start pt30">
                                    <label className="form-label mt-15px">문의 내용</label>
                                     <div className="textarea_counter big_textarea">
                                        <textarea placeholder="공지 내용" className="form-control color_red" defaultValue="안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~안녕하세요~ 하나 태권도입니다! 서비스 이용을 하고 싶은데, 아직도 서비스 신청 수락 대기 중이라고 뜨네요. 확인 후 바로 연락이나 서비스 이용 신청 수락해 주세요~~~~~~~~~~~~~~~~~~~"></textarea>
                                        <div className="textarea_counter_limit">1500/5000</div>
                                    </div> 
                                </div>
                                <div className="frm_row inline pt30 align-items-start">
                                    <label className="form-label pt12">이미지 첨부</label>
                                    <div className="notice_upload_prev">
                                        <div className="prev_img">
                                            <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/add_writing_inquiry.png`} alt="" />

                                            {/* <div className="prev_img_icon">
                                                <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_cam.png`} alt="" />
                                            </div> */}
                                        </div> 
                                        <div className="prev_info">
                                            <div className="prev_info_text">
                                                - 파일용량 : 3MB 이하<br />
                                                - 최대 업로드 수: 최대 1장
                                            </div>
                                             <div>
                                                <div className="upload_img_name">
                                                    <p>screenshotsample.jpg</p>
                                                </div>
                                                <button className="all_btn height_46 width_109">이미지 첨부</button> 
                                             </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="leftbar_btns">
                                <div className="w-100 d-flex align-items-center justify-content-end">
                                    <button className="all_btn blue_btn height_46 width_92">문의하기</button>
                                </div>
                            </div>
                        </div>
                    </div> 
                </div>
            </div>  
        </div>
    )
}
export default InquiryWritingCharactersMore;