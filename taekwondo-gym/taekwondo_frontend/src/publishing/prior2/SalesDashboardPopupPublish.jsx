import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import HeaderPublish from '../prior2/common2/HeaderPublish';
import MainMenuPublish from '../prior2/common2/MainMenuPublish';

export const SalesDashboardPopupPublish = () => {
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
            <h2 className="mb-0">저장하지 않은 정보가 있습니다.</h2>
            <div className="custom_popup_detail">
              <p>
                수정하신 내용을 <span>[저장]</span>하지 않고 나가실 경우,설정 내용은 반영되지
                않으며, 수련생에게도 해당 설정이 적용되지 않습니다.
                <br /> <br />
                정말로 나가시겠습니까?
              </p>
            </div>
            <div className="custom_table_btn pt30">
              <button className="all_btn light_blue_btn width_64 height_46">취소</button>
              <button className="all_btn blue_btn width_78 height_46 ml10">나가기</button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};
