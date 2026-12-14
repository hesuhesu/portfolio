import useGoToNavigation from "../../../common/hooks/useGoToNavigation";

const url = import.meta.env.VITE_URL_PATH;

const Start = () => {
    const { goToNavigation } = useGoToNavigation();
    const handleCreate = () => goToNavigation('register_stamp/create', {}, false);

    return (
        <div className="body-box">
                    <div className="welcome_wrapper">
                        <div>
                            <img className="welcome_img" src={`${url}/assets/images/welcome.png`} alt="" />
                            <div className="welcome_title">T-Nect 서비스에 오신 것을<br />
                                환영합니다.</div>
                            <div className="welcome_caption">T-Nect 서비스를 이용하시려면,<br />
                                도장 관련 정보 및 본인 인증 정보를 등록하고 인증해 주셔야 합니다.
                            </div>
                            <button className="btn btn-primary btn_start m-auto" onClick={handleCreate}>화면을 터치/클릭하고 시작하기</button>
                            <div className="welcome_notice">
                                <img src={`${url}/assets/icons/icon_alert.png`} alt="" />
                                <div>고객님의 소중한 정보는 T-Nect 서비스 이용약관 및 개인정보 처리방침에 따라 안전하게 관리되오니,
                                    안심하시고 협조 부탁드립니다.</div>
                            </div>
                        </div>
                    </div>
                </div>
    )
}

export default Start;