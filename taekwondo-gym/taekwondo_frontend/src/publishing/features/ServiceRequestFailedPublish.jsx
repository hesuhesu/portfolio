import React, { useState } from 'react';
import './features.css';
import icon_2 from '../../images/features/icon_2.svg';
import MainMenuPublish from '../prior2/common2/MainMenuPublish';
import HeaderPublish from '../prior2/common2/HeaderPublish';

const ServiceRequestFailedPublish = () => {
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
                      <div className="col-md-2 col-3 d-flex justify-content-center service_failed_icon">
                        <img src={icon_2} alt="service failed icon" className="img-fluid" />
                      </div>
                      <div className="col-md-10 col-9 ps-0">
                        <p className="service_paragraph">
                          안타깝게도 회원님의 서비스 신청이 내부 검토 결과 승인되지 않았습니다.
                          <br />
                          보다 자세한 내용을 확인하시거나 이의 신청을 원하실 경우{' '}
                          <span>[ 서비스 이용 문의 ]</span> 메뉴에서 문의 내용을 접수해 주시기
                          바랍니다.
                        </p>
                        <div className="failed_reason_wrap">
                          <h5>반려 사유</h5>
                          <div className="card my_service_request_card">
                            <p>
                              사업자 등록 번호와 사업자 등록증이 일치 하지 않아 승인이 거절
                              되었습니다
                            </p>
                          </div>
                        </div>
                        <p className="service_paragraph">
                          반려 사유를 확인 후 서비스를 재신청 하시기 바랍니다.
                        </p>
                      </div>
                    </div>

                    <span className="service_hr mb-99px"></span>
                    <div className="my_service_image">
                      <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/service_img3.png`}
                      />
                    </div>
                    <div className="text-center service-btn">
                      <button className="btn reapply-service-btn-primary p-center w-180px h-48px">
                        서비스 재신청하기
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

export default ServiceRequestFailedPublish;
