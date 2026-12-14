import React, { useState } from 'react';
import HeaderPublish from '../../prior2/common2/HeaderPublish';
import MainMenuPublish from '../../prior2/common2/MainMenuPublish';
import '../features.css';

const BeforeServiceApplying = () => {
  const [isChecked, setIsChecked] = useState(false);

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
                    <h2 className="service_header_title mb-0">태권도 도장 관리 서비스 신청</h2>
                  </div>
                </div>
              </div>

              <div className="my_service_waiting_img">
                <img
                  alt="service wait image"
                  src={`${import.meta.env.VITE_URL_PATH}/assets/images/service_img2.png`}
                  className="p-center"
                />
                <h3 className="black_heading_22 mt-3 text-center">
                  관리자 승인 대기중 입니다.
                  <br />
                  잠시만 기다려 주세요.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeforeServiceApplying;
