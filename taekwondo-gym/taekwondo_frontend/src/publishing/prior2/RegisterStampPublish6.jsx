import HeaderPublish from "./common2/HeaderPublish";
import MainMenuPublish from "./common2/MainMenuPublish";

function RegisterStampPublish6() {
    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="result_wrapper">
                        <div>
                            <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_search_lg.svg`} alt="" />
                            <h1>도장 정보 등록 완료!</h1>
                            <p>서비스 신청 전에 수련생 등록 해야 할수도 있음 ----- 논의 필요</p>
                            <button className="btn btn-primary">서비스 신청하러 가기</button>
                        </div>
                    </div>
                </div>
                {/* <div className="footer-container"></div> */}
            </div>
        </div>
    )
}

export default RegisterStampPublish6;