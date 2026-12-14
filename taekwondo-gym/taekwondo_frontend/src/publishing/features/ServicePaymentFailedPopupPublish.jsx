import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import HeaderPublish from '../prior2/common2/HeaderPublish';
import MainMenuPublish from '../prior2/common2/MainMenuPublish';

export const ServicePaymentFailedPopupPublish = () => {
  // screen reload popop
  const [showDashboardScreenPopup, setShowDashboardScreenPopup] = useState(false);
  useEffect(() => {
    setShowDashboardScreenPopup(true);
  }, []);
  const handleCloseDashboardScreenPopup = () => {
    setShowDashboardScreenPopup(false);
  };

  return (
    <div className="bootstrap_wrapper">
      <MainMenuPublish />
      <div className="main-container">
        <HeaderPublish />
        <div className="body-box bg_black"></div>
      </div>

      <Modal
        className="pm_deletion_popup promotion_examination_popup service_cancellation_popup_and_toast"
        show={showDashboardScreenPopup}
        onHide={handleCloseDashboardScreenPopup}
        backdrop={true}
        centered
      >
        <Modal.Body className="custom_popup list_screen_failed_popup">
          <button
            className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
            onClick={handleCloseDashboardScreenPopup}
          >
            <img alt="" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} />
          </button>

          <div className="custom_popup_body">
            <h2 className="mb-0">자동 결제 실패</h2>
            <div className="custom_popup_detail">
              <p>
                결제에 실패했습니다.
                <br />
                서비스 이용 기간 내(14일 이내)에
                <br />
                <a href="" className="a-line-none">
                  [서비스 관리] {'>'} [서비스 신청]
                </a>
                페이지에서 결제를 완료해 주세요.
              </p>
            </div>
            <div className="custom_table_btn pt30">
              <button className="all_btn light_blue_btn width_64 height_46">닫기</button>
              <button className="all_btn blue_btn width_115 height_46 ml10">결제 하러가기</button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};
