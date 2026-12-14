import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";


function ServiceCancellationPopupAndToast() {

    // screen reload popop
    const [showDashboardScreenPopup, setShowDashboardScreenPopup] = useState(false);
    useEffect(() => {
        setShowDashboardScreenPopup(true);
    }, []);
    const handleCloseDashboardScreenPopup = () => {
        setShowDashboardScreenPopup(false);
    };
    // screen reload popop




    // Show the success toast message
    const [toastType, setToastType] = useState(null); // 'success' or 'danger'

    const showToast = (type) => {
        setToastType(type);
        setTimeout(() => {
            setToastType(null);
        }, 9000);
    };
    // Show the success toast message

    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box bg_black">
                     
                </div>
            </div>

            <Modal
                className="pm_deletion_popup promotion_examination_popup service_cancellation_popup_and_toast"
                show={showDashboardScreenPopup}
                onHide={handleCloseDashboardScreenPopup}
                backdrop={true}
                centered
            >
                <Modal.Body className='custom_popup list_screen_failed_popup'>
                    <button
                        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                        onClick={handleCloseDashboardScreenPopup}
                    >
                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                        />
                    </button>

                    <div className='custom_popup_body'>
                        <h2 className='mb-0'>
                            정말로 서비스 해지 <br /> 요청을 하시겠습니까?
                        </h2> 
                        <div className='custom_popup_detail'>
                            <p>서비스 해지 요청 시, 서비스 종료일 이후에는 보유 중인 승급증 발급 권이 있더라도 일부 T-NECT 서비스 기능 이용이 제한됩니다.</p> 
                        </div> 
                        <div className='custom_table_btn pt30'>
                            <button className='all_btn light_blue_btn width_64 height_46'>취소</button>
                            <button onClick={() => showToast('success')} className='all_btn red_btn width_95 height_46 ml10'>해지 신청</button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>



             {/* Success Toast */}
            {toastType === 'success' && (
                <div className='successfull_btn show_success_toast_msg service_cencellation_toast flex align-items-center'>
                    <div className='show_info_text'> 
                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
                        />
                    </div>
                    <h4 className='color_white fs16 fw-400 line_height pl20 mb-0'>
                        서비스 해지 신청이 완료 되었습니다. 
                    </h4>
                </div>
            )}

        </div>
    )
}
export default ServiceCancellationPopupAndToast;