import React, { useState } from "react";
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";
import "../features.css";
import icon_1 from "../../../images/features/Icon_1.png";
import icon_2 from "../../../images/features/icon_2.svg";

const ApplyingForService = () => {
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
                    <button className="btn service-btn-light fr">
                      서비스 신청 내역
                    </button>
                  </div>
                </div>
              </div>
              {/* <!-- Main content section with padding --> */}
             <div className="padding_30_20">
              {/* <!-- First row with two equal columns --> */}
              <div className="row ">
                  {/* <!-- Left card showing current subscription status --> */}
                  <div className="col-lg-6 col-md-12">
                    <div className="card service_card p-0 service_card_size">
                      <div className="card-header card_blue_background card-header-size p-0 d-flex align-items-center">
                        <h3 className="card_heading mb-0">
                          현재 구독 중인 서비스
                        </h3>
                      </div>
                      <div className="card-body">
                        <div className="text-center p-4 mt-2 d-flex flex-column align-items-center justify-content-center">
                          <img src={icon_1} alt="icon" className="img-fluid mb-3" />
                          <h5 className="grey_heading_20 mt-2">
                            현재 신청 중인 서비스가 없습니다.
                          </h5>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* <!-- Right card showing current subscription status --> */}
                  <div className="col-lg-6 col-md-12">
                    <div className="card service_card p-0 service_card_size">
                      <div className="card-header card_blue_background card-header-size p-0 d-flex align-items-center">
                        <h3 className="card_heading mb-0">
                          승급증 발급 정보
                        </h3>
                      </div>
                      <div className="card-body">
                        <div className="text-center p-4 mt-2 d-flex flex-column align-items-center justify-content-center">
                          <img src={icon_1} alt="icon" className="img-fluid mb-3" />
                          <h5 className="grey_heading_20 mt-2">
                            현재 신청 중인 서비스가 없습니다.
                          </h5>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* <!-- Second row with two unequal columns --> */}
                <div className="row pt-30">
                  {/* <!-- Left column for terms and conditions --> */}
                   <div className="col-lg-8 col-md-12">
                      <h2 className="black_heading_22 mb-3">서비스 무료 이용 약관</h2>
                      <span className="service_hr"></span>
                      {/* <!-- Terms section with icon and text --> */}
                      <div className="row align-items-center">
                        <div className="col-md-2 col-3 d-flex justify-content-center">
                          <img src={icon_2} alt="" className="img-fluid" />
                        </div>
                        <div className="col-md-10 col-9 ps-0">
                          <p className="service_paragraph pt-30 mb-0">
                            무료 이용 기간 동안 수련생을 추가하고 다양한 서비스를
                            자유롭게 체험해보세요.</p>
                            <p className="service_paragraph pt-30 mb-0">
                            전자 승급증 발급권은 체험용으로 n개 자동 지급되며,{" "}
                            </p>
                            <p className="service_paragraph pb-30  mb-0">
                            <span className="sp-1">
                              무료 이용 기간이 종료
                            </span> 되면{" "}
                            <span className="sp-1">등록된 수련생 수 기준</span>
                            으로{" "}
                            <span className="sp-1">
                              1명당 ₩ 10,000(일만원)
                            </span> 이{" "}
                            <span className="sp-1">자동 결제가 진행</span> 됩니다.
                          </p>
                        </div>
                      </div>
  
                      <span className="service_hr" ></span>
  
                      {/* <!-- Checkbox for "Agree All" --> */}
                      <div className="form-check ptd-20 mb-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="agreeAll" checked
                        />
                        <label
                          className="form-check-label checkbox_label"
                          htmlFor="agreeAll"
                        >
                          전체 동의하기
                        </label>
                      </div>
  
                      {/* <!-- Terms agreement section with gray background --> */}
                      <div className="grey_background padding_30_20">
                        {/* <!-- Individual agreement checkboxes --> */}
                        <div className="form-check mb-3">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id="agree1" checked
                          />
                          <label
                            className="form-check-label checkbox_label"
                            htmlFor="agree1" checked
                          >
                            서비스 무료 이용 약관에 동의합니다.
                          </label>
                        </div>
                        <div className="form-check mb-3">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id="agree2" checked
                          />
                          <label
                            className="form-check-label checkbox_label"
                            htmlFor="agree2"
                          >
                            무료 이용 기간이 종료되면, 등록된 수련생 수 기준으로
                            요금이 청구된다는 점을 인지했습니다.
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id="agree3" checked
                          />
                          <label
                            className="form-check-label checkbox_label"
                            htmlFor="agree3"
                          >
                            무료 이용은 1회만 제공되며, 조기 종료 시 잔여 기간은
                            복구되지 않는다는 점에 동의합니다.
                          </label>
                        </div>
                      </div>
                    </div>

                  {/* <!-- Right column for order summary --> */}
                  <div className="col-lg-4 col-md-12">
                   <div className="card light_blue_background custom_card p-0">
                      <div className="card-body p-30">
                        <h5 className="text-center pb-30 mb-0 black_heading_22">
                          주문요약
                        </h5>
                         <div className="card m-2 mt-0 light_grey_border p-0 custom_card-body">
                          <div className="card-body text-center p-30">
                            <div className="pt-0">
                              <div className="d-flex justify-content-between mb-2">
                                <p className="par-2 mb-1">서비스 신청 총 금액</p>
                                <span className="par-2par-medium">첫 달 무료</span>
                              </div>
                              <div className="d-flex justify-content-between mb-2">
                                <p className="par-2 mb-1">부가가치세(10%)</p>
                                <span className="par-2par-medium">첫 달 무료</span>
                              </div>
                              <div className="d-flex justify-content-between mb-2">
                                <p className="par-2 mb-1">서비스 신청일</p>
                                <span className="par-2par-medium">2025.06.18</span>
                              </div>
                              <div className="d-flex justify-content-between mb-3">
                                <p className="par-2 mb-1">서비스 종료일</p>
                                <span className="par-2par-medium">2025.06.18</span>
                              </div>
                              <div className="d-flex justify-content-between pt-3 pb-3 border-top">
                                <p className="par-2 text-dark fw-bold mb-1">합계 금액</p>
                                <span className="par-2 text-primary fw-bold">첫달 무료</span>
                              </div>
                              {/* <!--button (will be enabled after agreement) --> */}
                              <div className="text-center">
                                <button className="btn apply-service-btn-primary p-center">
                                  서비스 무료 체험 신청하기
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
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

export default ApplyingForService;
