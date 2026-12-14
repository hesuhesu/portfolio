import HeaderPublish from "./common2/HeaderPublish";
import MainMenuPublish from "./common2/MainMenuPublish";

function NocticesAndAnnouncementsPublish1g() {
    return (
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
                                <div className="no_notices no_btn">
                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/no_notices.png`} alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="leftbar_contain pt-147px">
                            <div className="no_notices no_btn">
                                <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/no_notices.png`} alt="" />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default NocticesAndAnnouncementsPublish1g;