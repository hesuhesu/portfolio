import React, { useState } from 'react';
import HeaderPublish from '../../prior2/common2/HeaderPublish';
import MainMenuPublish from '../../prior2/common2/MainMenuPublish';
import '../features.css';
import icon_3 from '../../../images/features/icon_6.svg';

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

              <div className="padding_30_20">
                <div className="row pt-30">
                  <div className=" col-md-12">
                    <h2 className="black_heading_22 mb-3">서비스 이용 안내</h2>
                    <span className="service_hr"></span>
                    <div className="row align-items-center pd-40px">
                      <div className="col-md-2 col-3 d-flex justify-content-center">
                        <img src={icon_3} alt="service request icon" className="img-fluid" />
                      </div>
                      <div className="col-md-10 col-9 ps-0">
                        <p className="service_paragraph">
                          무료 이용 기간 동안 수련생을 추가하고 다양한 서비스를 자유롭게 체험해
                          보세요.
                          <br />
                          전자승급증 발급은 무료 이용 기간 동안 무제한으로 가능합니다.
                          <br />
                          무료 이용 기간이 종료되면 요금이 부과됩니다.
                        </p>
                      </div>
                    </div>

                    <span className="service_hr mb-99px"></span>
                    <div className="my_service_image">
                      <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/service_img1.png`}
                      />
                    </div>
                    <div className="text-center service-btn">
                      <button className="btn apply-service-btn-primary p-center w_154px h-48px">
                        서비스 신청하기
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mb-5"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeforeServiceApplying;
