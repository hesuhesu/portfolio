import { useEffect } from "react";
import { showToastAtom } from "../../../common/state";
import { useSetAtom } from "jotai";
import useGoToNavigation from "../../../common/hooks/useGoToNavigation";
import { useLocation } from "react-router-dom";

const url = import.meta.env.VITE_URL_PATH;

const ModifySuccess = () => {
    const location = useLocation();

    // state 객체에서 꺼내기
    const showToast = useSetAtom(showToastAtom);
    const { goToNavigation } = useGoToNavigation();

    useEffect(() => {
        // if (!location.state) {
        //     showToast({
        //         string: '잘못된 접근입니다.',
        //         type: 1,
        //         delay: 3000,
        //     });
        //     goToNavigation('intro', {}, true);
        //     return;
        // }
        showToast({
            string: '신규 도장이 생성되었습니다.',
            type: 0, // 0: success, 1: error
            delay: 3000,
        });
    }, []);

    const handleGoToService = () => goToNavigation('service/apply', {}, true);

    return (
        <>
            <div className="body-box">
                <div className="welcome_wrapper">
                    <div>
                        <img className="welcome_img wh-100px" src={`${url}/assets/icons/check.png`} alt="" />
                        <div className="welcome_title">{location.state ? location.state.state : ''} 태권도 신규 / 하위 도장<br />
                            생성 완료</div>
                        <div className="welcome_caption">
                            T-Nect 서비스를 이용하시려면,<br />
                            도장 관련 정보 및 본인 인증 정보를 등록하고 인증해 주셔야 합니다.
                        </div>
                        <button className="btn btn-primary btn_start m-auto" onClick={handleGoToService}>화면을 터치/클릭하고 시작하기</button>
                        <div className="welcome_notice">
                            <img src={`${url}/assets/icons/icon_alert.png`} alt="" />
                            <div>
                                고객님의 소중한 정보는 T-Nect 서비스 이용약관 및 개인정보 처리방침에 따라 안전하게 관리되오니,<br />
                                안심하시고 협조 부탁드립니다.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ModifySuccess;