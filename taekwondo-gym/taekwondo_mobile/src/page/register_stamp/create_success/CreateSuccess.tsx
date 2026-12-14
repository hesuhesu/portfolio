import useGoToNavigation from "../../../common/hooks/useGoToNavigation";

const url = import.meta.env.VITE_URL_PATH;

const CreateSuccess = () => {
    const { goToNavigation } = useGoToNavigation();

    const handleServiceApply = () => goToNavigation('service/apply', {}, true);

    return (
        <div className="body-box">
                    <div className="result_wrapper">
                        <div>
                            <img src={`${url}/assets/icons/icon_search_lg.svg`} alt="" />
                            <h1>도장 정보 등록 완료!</h1>
                            <p>서비스 신청 전에 수련생 등록 해야 할수도 있음 ----- 논의 필요</p>
                            <button className="btn btn-primary" onClick={handleServiceApply}>서비스 신청하러 가기</button>
                        </div>
                    </div>
                </div>
    )
}

export default CreateSuccess;