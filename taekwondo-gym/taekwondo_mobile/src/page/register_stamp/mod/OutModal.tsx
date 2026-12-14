import { Modal } from "react-bootstrap"
import { useModal } from "../../../common/hooks/useModal"

const OutModal = () => {
    const { resetModal } = useModal();

    const handleCancel = () => {
        resetModal(1);
    }

    const handleRegister = () => {
        resetModal(1);
    }

    const handleClose = () =>  {
        resetModal(1);
    }

    return <>
                <Modal.Body>
                    <button className="btn btn-default p-0 position-absolute right-20px" onClick={handleCancel}><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} alt="" /></button>
                    <div className="modal_alert_wrap">
                        <h3>정말로 나가시겠습니까?</h3>
                        <p>도장 정보 등록을 완료하지 않으면, 서비스 신청이 불가능하며<br />
                            T-Nect 일부 기능의 이용이 제한될 수 있습니다.</p>
                        <div className="btn_wrapper">
                            <button className="btn btn-secondary w-80px" onClick={handleClose}>나가기</button>
                            <button className="btn btn-primary w-130px" onClick={handleRegister}>정보 등록 하기</button>
                        </div>
                    </div>
                </Modal.Body>
    </>
}

export default OutModal;