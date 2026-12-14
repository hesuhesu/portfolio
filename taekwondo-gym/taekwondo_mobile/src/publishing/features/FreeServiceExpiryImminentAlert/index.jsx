import React, { useEffect, useState } from "react";
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";
import "../features.css"; // Ensure it includes the modal styles or add them below

const BeforeServiceApplying = () => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Show modal on page load
    setShowModal(true);
  }, []);

  return (
    <div className="bootstrap_wrapper">
      <MainMenuPublish />
      <div className="main-container">
        <HeaderPublish />
        <div className="body-box">
          <div className="container-fluid px-0">
            <div className="w-100">
              <div className="service_header d-flex align-items-center">
                <div className="row align-items-center w-100">
                  <div className="col-md-8">
                    <h2 className="service_header_title mb-0">
                      태권도 도장 관리 서비스 신청
                    </h2>
                  </div>
                  <div className="col-md-4">
                    <button className="btn service-btn-light fr">서비스 신청 내역</button>
                  </div>
                </div>
              </div>

              {/* Modal (manual) */}
              {showModal && (
                <div className="custom-modal-overlay">
                  <div className="custom-modal">
                    <div className="modal-header">
                      <button
                        className="btn-close"
                        onClick={() => setShowModal(false)}
                        
                      > &times;</button>
                    </div>
                    <div className="modal-body text-center">
                      <h3 className="service-alert-heading pt-20">
                        결제 예정일이 <span className="service-alert-red">n</span> 일 남았습니다.
                      </h3>
                      <p className="service-alert-text pt-30">
                        결제일 기준으로 현재 활동 중인 수련생 및 휴관생 수에 따라 요금이 <br />
                        청구될 예정입니다 <br />
                        결제 전에 수련생 상태를 꼭 확인해 주세요
                      </p>
                      <div className="d-flex align-items-center justify-content-center pt-20 pb-20">
                        <button className="all_btn light_blue_btn width_64 height_46">닫기</button>
                      <button className="all_btn blue_btn width_220 height_46 ml10">서비스 이용 현황 보러가기</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeforeServiceApplying;
