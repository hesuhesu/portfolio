import React, { useState } from "react";
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";
import "../features.css";
import Icon_4 from "../../../images/features/Icon-4.png";
import Icon_5 from "../../../images/features/Icon_5.png";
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
                    <button className="all_btn width_120 height_38 p10 fs14 fr">서비스 신청 내역</button>
                  </div>
                </div>
              </div>

              {/* <!-- Main content section with padding --> */}
              <div className="padding_30_20">
                {/* <!-- First row with two equal columns --> */}
                <div className="row ">
                  {/* <!-- Left card showing current subscription status --> */}
                  <div className="col-lg-6 col-md-12">
                    <div className="card service_card  p-0">
                      <div className="card-header card_blue_background card-header-size p-0 align-items-center card-header-radius">

                        <div className="row align-items-center pt-3">
                          <div className="col-md-7">
                            <h3 className="card_heading mb-0">
                              현재 구독 중인 서비스
                            </h3>
                          </div>
                          <div className="col-md-5">
                            <button className="all_btn red_btn width_120 height_38 fs14 p10 fr me-20">서비스 해지 신청</button>
                          </div>
                        </div>
                      </div>
                      <div className="card-body service_usage_card_size card-p-20">
                        <div className="row">
                          <div className="col-md-3 pe-1 ps-2">
                            <div className="card bg-lb border-radius-8 h-100 p-0">
                              <div className="card-body text-center padding-20px-15px">
                                <p className="mb-3 heading-usage-card1-top">월 정액 구독 상품</p>
                                <img src={Icon_4} alt="Icon 4" className="p-center" />
                                <h6 className="mt-3  heading-usage-card1-bottom">월 정액권</h6>
                                <p className="payment-complete-heading mb-0 mt-3">(1,000명 + 10%)</p>
                              </div>
                            </div>
                          </div>
                          <div className="col-md-3 pe-1 ps-1">
                            <div className="card card-service-usage-border p-0 mb-12px">
                              <div className="card-body padding-20px-15px">
                                <p className="mb-2  heading-usage-card2-top">서비스 신청일</p>
                                <h6 className="heading-usage-card2-bottom ">2025. 05. 18</h6>
                              </div>
                            </div>
                            <div className="card card-service-usage-border p-0">
                              <div className="card-body padding-20px-15px">
                                <p className="mb-2 heading-usage-card2-top ">다음 결제일</p>
                                <h6 className="heading-usage-card2-bottom ">2025. 05. 18</h6>
                              </div>
                            </div>
                          </div>
                          <div className="col-md-6 pe-2 ps-1">
                            <div className="card bg-lb-2 border-radius-8 h-100 p-0">
                              <div className="card-body  padding-20px-15px">
                                <p className="mb-1  heading-usage-card3-top">자동 결제 중 
                                  <a href="" className="ms-3 all_btn dark_blue_btn width_80 height_38 p10 fs14 d-inline text-decoration-none">카드 변경</a>
                                </p>
                                <p className="heading-usage-card3-middle mt-3 pt-3">월 구독료</p>
                                <input type="text" className="form-control form-control-2 " value="₩ 11,000,000"></input>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6 col-md-12">
                    <div className="card service_card  p-0">
                      <div className="card-header card_blue_background card-header-size p-0 align-items-center card-header-radius">
                        <h3 className="card_heading mb-0 pt-4">
                          승급증 발급 정보
                        </h3>
                      </div>
                      <div className="card-body service_usage_card_size card-p-20">
                        <div className="row">
                          <div className="col-md-4 pe-1 ps-2">
                            <div className="card bg-lb-2 border-radius-8 h-100 p-0">
                              <div className="card-body padding-20px-15px-15px-15px">
                                <p className="mb-3 heading-usage-card4-top mt-0">잔여 승급증 수</p>
                                <p className="heading-usage-card4-bottom mt-4 pt-2 ">개수</p>
                                <input type="text" className="form-control form-control-1 " value="1130개"></input>
                              </div>
                            </div>
                          </div>
                          <div className="col-md-8">
                            <div className="card service-usage-card-5 border-radius-8 p-0">
                              <div className="card-body padding-20px-15px-15px-15px">
                                <div className="row">
                                  <div className="col-md-6">
                                    <h6 className="heading-usage-card5-top mb-3 mt-0">승급증 발급수</h6>
                                    <p className="heading-usage-card5-bottom mt-4 pt-2">개수</p>
                                    <input type="text" className="form-control form-control-1 " value="300개"></input>
                                  </div>
                                  <div className="col-md-6">
                                    <img src={Icon_5} alt="Icon 3" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-8 col-md-12 pt-30">
                    <div className="row align-items-end">
                      <div className="col-md-6">
                        <h4 className="service-usage-heading-bottom mb-0">결제 예정 금액  </h4>
                      </div>
                      <div className="col-md-6">
                        <button className="all_btn blue_btn width_95 height_38 p10 fs14 opacity50 fr">자동 결제 중</button>
                      </div>
                    </div>
                    <div className="row mt-20px">
                      <div className="col-md-6 pe-1">
                        <div className="card bg-lb service-usage-card-size-bottom border-radius-8 p-0">
                          <div className="card-body padding-20px-15px">
                            <p className="mb-3 heading-usage-card6-top">월 정액 구독 상품</p>
                            <p className="heading-usage-card6-middle mb-3 pt-1">월 정액권</p>
                            <p className="heading-usage-card6-bottom mb-0 ">(수련생 1명당 월 ₩ 1,000명 + 10%)</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3 ps-1 pe-1">
                        <div className="card bg-lb-2 service-usage-card-size-bottom border-radius-8 p-0">
                          <div className="card-body padding-20px-15px">
                            <p className="mb-4 heading-usage-card7-top pb-2">결제대상 수련생 수</p>

                            <input type="text" className="form-control form-control-1 " value="1,500명"></input>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3 ps-1 ">
                        <div className="card bg-lb-2 service-usage-card-size-bottom border-radius-8 p-0">
                          <div className="card-body padding-20px-15px">
                            <p className="mb-2 heading-usage-card8-top">결제 예정 금액</p>
                            <p className=" mb-2 pb-1 heading-usage-card8-bottom">(부과세 별도)</p>
                            <input type="text" className="form-control form-control-1 " value="₩ 11,000,000"></input>
                          </div>
                        </div>
                      </div>

                    </div>
                    <p className="mb-0 mt-10px text-usage-bottom-gray">※ 월 정액 구독은 필수이며, 승급증 발급권은 수련생 수의 10%만큼 추가 지급해 드립니다.</p>
                  </div>
                  <div className="col-md-12 col-lg-4 pt-30">

                    <div className="row align-items-end">
                      <div className="col-md-7">
                        <h4 className="service-usage-heading-bottom mb-0">현재 수련생 현황</h4>
                      </div>
                      <div className="col-md-5">
                        <button className="all_btn blue_btn width_144 height_38 fs14 p10 fr">수련생 관리 하러가기</button>
                      </div>
                    </div>
                    <div className="col-md-12 mt-20px">
                      <div className="service-usage-bg-btm-th">
                        <div className="row align-items-center">
                          <div className="col-md-6 text-center">
                            <p className="mb-0 heading-usage-card9-left pt-3">수련생 상태</p>
                          </div>
                          <div className="col-md-6 text-center">
                            <p className="mb-0 heading-usage-card9-right pt-3">수련생 수</p>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-6 height-50px text-center">
                          <p className="mb-0  pt-3 heading-usage-card10-left">수련생</p>
                        </div>
                        <div className="col-md-6 height-50px text-center">
                          <p className="mb-0  pt-3 heading-usage-card10-right">1,150명</p>
                        </div>
                        <div className="col-md-12">
                          <div className="service-usage-table-border"></div>
                        </div>
                        <div className="col-md-6 height-50px text-center">
                          <p className="mb-0 pt-3 heading-usage-card11-left">휴관생</p>
                        </div>
                        <div className="col-md-6 height-50px text-center">
                          <p className="mb-0 pt-3 heading-usage-card11-right">350명</p>
                        </div>
                        <div className="col-md-12">
                          <div className="service-usage-table-border"></div>
                        </div>
                        <div className="col-md-6 height-50px text-center">
                          <p className="mb-0 pt-3 heading-usage-card12-left">퇴관/이관생</p>
                        </div>
                        <div className="col-md-6 height-50px text-center">
                          <p className="mb-0 pt-3 heading-usage-card12-right">99명</p>
                        </div>
                        <div className="col-md-12">
                          <div className="service-usage-table-border"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="position-fixed bottom-0 payment-start translate-middle-x mb-4 zindex-toast">
                  <div class="payment-toast-height align-items-center bg-gray-toaster border-0 show " role="alert" aria-live="assertive" aria-atomic="true">
                    <div class="d-flex align-items-center ">

                      <img src={Icon_6} alt="Icon 6" className="p-center" />
                      <p class="toast-body mb-0 fs-16 ps-3">
                        정상적으로 결제가 완료되었습니다. 화면에 반영되지 않을 경우,
                        F5 키를 눌러 화면을 새로고침한 후 다시 확인해 주세요.
                      </p>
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

export default BeforeServiceApplying;
