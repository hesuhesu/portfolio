import React from 'react';
import Modal from 'react-bootstrap/Modal';
import ListCandidatesPublish3 from './ListCandidatesPublish3';
import { useState } from "react";

function ListCandidatesPublish5() {
    const [showModal, setShowModal] = useState(true);

    const handleClose = () => setShowModal(false);
    return (
        <>
            <Modal className="modal_alert" show={showModal} onHide={handleClose} centered>
                <Modal.Body>
                    <button className="btn btn-default p-0 position-absolute right-20px" onClick={handleClose}><img src={`/assets/icons/btn_modal_close.png`} alt="" /></button>
                    <div className="modal_alert_wrap">
                        <h3>선택한 수련생 심사를<br />
                            시작하시겠습니까?</h3>
                        <div className="box_selected_cand">
                            <div>선택한 수련생 수</div>
                            <div>
                                <div>36<span>명</span></div>
                            </div>
                        </div>
                        <div className="btn_wrapper">
                            <button className="btn btn-secondary w-64px">취소</button>
                            <button className="btn btn-primary w-96px">심사 시작</button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
            <ListCandidatesPublish3 />
        </>
    )
}

export default ListCandidatesPublish5;