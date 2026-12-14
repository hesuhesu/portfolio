import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useModal } from '../../../common/hooks/useModal';

const QRModal = () => {
    const { resetModal } = useModal();
    const handleClose = () => resetModal(1);

    return (
        <>
            {/*
        <div className='confirmation_alert'>
            <Modal className="modal_alert" show={show} onHide={onClose} centered>
                <Modal.Body className='p-5'>
                    <button
                        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                        onClick={onClose}
                    >
                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                        />
                    </button>
                    <div className="modal_alert_wrap text-center h-auto">
                        <h3 className='mb-0'>출석 QR 코드</h3>
                        <div className='modal_alert_img'>

                            <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/qr_scan_icon.png`}
                            />
                        </div>
                        <div className="btn_wrapper d-flex justify-content-center gap-2 mt-3">
                            <button className="all_btn light_blue_btn width_92 ">인쇄하기</button>
                            <button className="all_btn blue_btn width_118">QR 저장하기</button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </div>
        * */}
            <Modal.Body className='p-5'>
                <button
                    className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                    onClick={handleClose}
                >
                    <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                    />
                </button>
                <div className="modal_alert_wrap text-center h-auto">
                    <h3 className='mb-0'>출석 QR 코드</h3>
                    <div className='modal_alert_img'>

                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/qr_scan_icon.png`}
                        />
                    </div>
                    <div className="btn_wrapper d-flex justify-content-center gap-2 mt-3">
                        <button className="all_btn light_blue_btn width_92 " onClick={handleClose}>인쇄하기</button>
                        <button className="all_btn blue_btn width_118" onClick={handleClose}>QR 저장하기</button>
                    </div>
                </div>
            </Modal.Body>
        </>
    );
}

export default QRModal;
