import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import HeaderPublish from '../prior2/common2/HeaderPublish';
import MainMenuPublish from '../prior2/common2/MainMenuPublish';

export const Guide1 = () => {
  const [showGuidePopup, setShowGuidePopup] = useState(false);

  useEffect(() => {
    setShowGuidePopup(true);
  }, []);

  const handleClosePopup = () => {
    setShowGuidePopup(false);
  };

  return (
    <div className="bootstrap_wrapper">
      <MainMenuPublish />
      <div className="main-container">
        <HeaderPublish />
      </div>
      <Modal
        className="change_passward_popup detalied_setting_popup"
        show={showGuidePopup}
        onHide={handleClosePopup}
        backdrop={true}
        centered
      >
        <Modal.Body className="custom_popup">
          <button
            className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
            onClick={handleClosePopup}
          >
            <img alt="" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} />
          </button>

          <div className="custom_popup_body my_guide_popup">
            <p>서비스 시작 가이드</p>
            <h2 className="mb-0">
              <span>T-NECT</span>에 오신 것을 환영합니다!
            </h2>

            <div className="my_progress-container">
              {/* 단계에 따라 className active_step(숫자 1~3)로 변경 */}
              <div className="my_progress-steps active_step1">
                <div className="step step-1">
                  <span className="step-label">1. 도장 정보 등록</span>
                </div>
                <div className="step step-2">
                  <span className="step-label ">2. 서비스 신청</span>
                </div>
                <div className="step step-3">
                  <span className="step-label active">3. 수련생 등록</span>
                </div>
                <div className="progress my_guide_progress">
                  <div
                    className="progress-bar my_guide_progress_bar"
                    role="progressbar"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              </div>
            </div>
            <div className="screening_screen">
              <div className="screening_screen_box my_guide_box">
                <h3>
                  1. 서비스 신청을 위한 도장 정보 등록.
                  <br />
                  T-NECT 서비스 이용 신청 전에 도장 정보를 먼저 등록해 주셔야 합니다.
                </h3>
              </div>
            </div>
            <div className="guide_img_wrapper">
              <img alt="" src={`${import.meta.env.VITE_URL_PATH}/assets/images/guide_img1.jpg`} />
            </div>

            <div className="d-flex align-items-center justify-content-center pt30">
              <button className="all_btn blue_btn width_92 p10 h-38px">다음</button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};
