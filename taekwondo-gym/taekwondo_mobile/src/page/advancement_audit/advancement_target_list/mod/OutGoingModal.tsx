import { Modal } from "react-bootstrap"

const OutGoingModal = () => {
    return <>
        <Modal className="modal_alert" centered>
            <Modal.Body>
                <button className="btn btn-default p-0 position-absolute right-20px" ><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} alt="" /></button>
                <div className="modal_alert_wrap">
                    <h3>정말로 나가시겠습니까?</h3>
                    <p>
                        <a className="link-primary" href={'/#'}>[심사 시작 하기]</a>를 하지 않고 지금 화면을 나가시면<br />
                        선택된 항목이 모두 초기화 됩니다.
                    </p>
                    <div className="btn_wrapper">
                        <button className="btn btn-secondary w-123px">계속 선택하기</button>
                        <button className="btn btn-primary w-80px">나가기</button>
                    </div>
                </div>
            </Modal.Body>
        </Modal></>
}

export default OutGoingModal;