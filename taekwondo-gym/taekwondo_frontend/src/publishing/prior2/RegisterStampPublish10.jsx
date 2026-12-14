import HeaderPublish from "./common2/HeaderPublish";
import MainMenuPublish from "./common2/MainMenuPublish";
import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';
import { useState } from "react";

function RegisterStampPublish10() {
    const [show, setShow] = useState(true);
    return (
        <>
            <ToastContainer position="top-end">
                <Toast className="mytoast" onClose={() => setShow(false)} autohide delay={5000} show={show} bg={"secondary"}>
                    <Toast.Body>
                        <div className="d-flex align-items-center color_fff w-auto"><img className="me-20px" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`} alt="" />신규 / 하위 도장이 생성되었습니다.</div>
                    </Toast.Body>
                </Toast>
            </ToastContainer>

            <div className="bootstrap_wrapper">
                <MainMenuPublish />
                <div className="main-container">
                    <HeaderPublish />
                    <div className="body-box">
                        <div className="welcome_wrapper">
                            <div>
                                <img className="welcome_img wh-100px" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_search_lg.svg`} alt="" />
                                <div className="welcome_title">이면 태권도 신규 / 하위 도장<br />
                                    생성 완료</div>
                                <div className="welcome_caption">
                                    T-Nect 서비스를 이용하시려면,<br />
                                    장 관련 정보 및 본인 인증 정보를 등록하고 인증해 주셔야 합니다.
                                </div>
                                <button className="btn btn-primary btn_start m-auto">화면을 터치/클릭하고 시작하기</button>
                                <div className="welcome_notice">
                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_alert.png`} alt="" />
                                    <div>
                                        고객님의 소중한 정보는 T-Nect 서비스 이용약관 및 개인정보 처리방침에 따라 안전하게 관리되오니,<br />
                                        안심하시고 협조 부탁드립니다.
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                    {/* <div className="footer-container"></div> */}
                </div>
            </div>
        </>
    )
}

export default RegisterStampPublish10;