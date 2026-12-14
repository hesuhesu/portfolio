import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";


function ServiceUseInquiryNoInquiryHistory() { 
    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">

                    <div className='service_management_container service_use_inquiry_no_inquiry_history'>
                        <div className="leftbar_wrap service_management_container_left">
                            <div className='leftbar_wrap_inner'>
                                <div className="leftbar active">
                                    <div className="div_bg">
                                        <h3>문의 검색</h3>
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
                             <div className="no_notices">
                                <div className='no_notices_icon'>
                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/edit_contained_icon.png`} alt="" />
                                </div> 
                                <h4>문의 이력이 없습니다.</h4> 
                            </div>
                        </div>
                    </div> 
                </div>
            </div>  
        </div>
    )
}
export default ServiceUseInquiryNoInquiryHistory;