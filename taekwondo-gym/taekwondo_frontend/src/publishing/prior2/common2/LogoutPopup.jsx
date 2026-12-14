import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import HeaderPublish from '../../prior2/common2/HeaderPublish';
import MainMenuPublish from '../../prior2/common2/MainMenuPublish';

export const LogoutPopup = () => {
  const [showFailedTraineeRegistrationsPopup, setShowFailedTraineeRegistrationsPopup] =
    useState(false);

  useEffect(() => {
    setShowFailedTraineeRegistrationsPopup(true);
  }, []);

  const handleCloseFailedTraineeRegistrationsPopup = () => {
    setShowFailedTraineeRegistrationsPopup(false);
  };

  return (
    <div className="bootstrap_wrapper">
      <MainMenuPublish />
      <div className="main-container">
        <HeaderPublish />
        <div className="body-box bg_black"></div>
      </div>
      <Modal
        className="pm_deletion_popup promotion_examination_popup"
        show={showFailedTraineeRegistrationsPopup}
        onHide={handleCloseFailedTraineeRegistrationsPopup}
        backdrop={true}
        centered
      >
        <Modal.Body className="custom_popup" style={{}}>
          <button
            className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
            onClick={handleCloseFailedTraineeRegistrationsPopup}
          >
            <img alt="" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} />
          </button>

          <div className="custom_popup_body">
            <h2 className="mb-0">정말로 로그아웃하시겠습니까?</h2>
            <div className="custom_table_btn pt-0">
              <button className="all_btn light_blue_btn width_64">취소</button>
              <button className="all_btn blue_btn width_95 ml10">로그아웃</button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};
