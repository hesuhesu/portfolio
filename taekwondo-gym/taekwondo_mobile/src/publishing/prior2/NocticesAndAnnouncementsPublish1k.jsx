import NocticesAndAnnouncementsPublish1j from "./NocticesAndAnnouncementsPublish1j";
import Modal from 'react-bootstrap/Modal';
import { useState } from "react";

function NocticesAndAnnouncementsPublish1k() {
    const [showModal, setShowModal] = useState(true);

    const handleClose = () => setShowModal(false);
    const handleShow = () => setShowModal(true);
    return (
        <>
            <Modal className="modal_alert" show={showModal} onHide={handleClose} centered>
                <Modal.Body>
                    <button className="btn btn-default p-0 position-absolute right-20px" onClick={handleClose}><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} alt="" /></button>
                    <div className="modal_alert_wrap h-184px mh-unset align-items-center justify-content-center">
                        <h3>문의를 정말로 삭제<br />
                            하시겠습니까?</h3>
                        <div className="btn_wrapper">
                            <button className="btn btn-secondary w-64px">취소</button>
                            <button className="btn btn-primary w-95px">삭제 하기</button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
            <NocticesAndAnnouncementsPublish1j />
        </>
    )
}

export default NocticesAndAnnouncementsPublish1k;