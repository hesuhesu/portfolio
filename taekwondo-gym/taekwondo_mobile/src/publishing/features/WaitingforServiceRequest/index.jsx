import React, { useState } from "react";
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";
import "../features.css";
import Icon_3 from "../../../images/features/Icon_3.png";
import Icon_6 from "../../../images/features/Icon_6.png";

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
              {/* <!-- Main content column--> */}
              {/* <!-- Main card header --> */}
              <div className="service_header d-flex align-items-center">
                <div className="row align-items-center w-100">
                  <div className="col-md-8">
                    <h2 className="service_header_title mb-0">
                      태권도 도장 관리 서비스 신청
                    </h2>
                  </div>
                  <div className="col-md-4">
                    <button className="all_btn width_120 height_38 fr p10 fs14">
                      서비스 신청 내역
                    </button>
                  </div>
                </div>
              </div>

              {/* <!-- Main content section with padding --> */}
              <div className="padding_30_20">
                {/* <!-- First row with two equal columns --> */}
                <div className="row g-3">
                    <div className="col-lg-6 col-md-12">
                      <div className="card waiting_card p-0">
                          <div className="card-header bg-2 card-header-size-waiting-service p-0 d-flex align-items-center">
                          <h3 className="head-5 mb-0">
                          현재 구독 중인 서비스
                          </h3>
                        </div>
                        <div className="card-body waiting_card_size">
                          <div className="text-center p-4 mt-2 d-flex flex-column align-items-center justify-content-center">
                            <h5 className="head-5 mt-2">
                              현재 신청 중인 서비스가 없습니다.
                            </h5>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-12">
                      <div className="card waiting_card p-0">
                          <div className="card-header bg-2 card-header-size-waiting-service p-0 d-flex align-items-center">
                          <h3 className="head-5 mb-0">
                            승급증 발급 정보
                          </h3>
                        </div>
                        <div className="card-body waiting_card_size">
                          <div className="text-center p-4 mt-2 d-flex flex-column align-items-center justify-content-center">
                            <h5 className="head-5 mt-2">
                              현재 신청 중인 서비스가 없습니다.
                            </h5>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-12 pt-20">
                    <div className="card card-waiting-img">
                      <div className="card-body">
                          <div className="img-waiting">
                       <img src={Icon_3} alt="Icon 3" className="p-center" />
                        <h3 className="black_heading_22 mt-3 text-center">T-Nect 측에서 서비스 이용 승인 대기중 입니다.</h3>
                        <button className="btn waiting-service-btn-primary mt-3 p-center">문의하러 가기</button>
                      </div>
                      </div>
                    </div>
                    </div>
                    </div>

               
              </div>
              <div class="position-fixed bottom-0 start-75 translate-middle-x mb-4 zindex-toast">
              <div class="toast-height align-items-center bg-gray-toaster border-0 show " role="alert" aria-live="assertive" aria-atomic="true">
                <div class="d-flex align-items-center ">
                  
                  <img src={Icon_6} alt="Icon 6" className="p-center" />
                  <p class="toast-body mb-0 fs-16 ps-3">
                   서비스 신청이 완료되었습니다. 서비스 이용 권한이 활성화되면 등록하신 이메일 
                    또는 연락처로 알림을 보내드릴 예정입니다. (토스트 메시지 논의 필요)
                  </p>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeforeServiceApplying;
