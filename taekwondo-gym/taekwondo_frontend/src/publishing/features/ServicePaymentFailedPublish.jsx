import React, { useState } from 'react';
import HeaderPublish from '../prior2/common2/HeaderPublish';
import MainMenuPublish from '../prior2/common2/MainMenuPublish';
import './features.css';
import icon_1 from '../../images/features/Icon_1.png';
import Icon_4 from '/assets/icons/toast_icon_success.png';
import Icon_5 from '/assets/images/donut_graph2.png';
import Icon_6 from '../../images/features/Icon_6.png';

export const ServicePaymentFailedPublish = () => {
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
                    <h2 className="service_header_title mb-0">서비스 이용 현황</h2>
                  </div>
                </div>
              </div>

              <div className="padding_30_20">
                <div className="row ">
                  <div className="col-lg-6 col-md-12">
                    <div className="card service_card  p-0">
                      <div className="card-header card_blue_background card-header-size p-0 align-items-center card-header-radius">
                        <div className="card-header card_blue_background card-header-size p-0 align-items-center card-header-radius">
                          <h3 className="card_heading mb-0 pt-4">현재 이용 중인 서비스</h3>
                        </div>
                      </div>
                      <div className="card-body service_usage_card_size246 my_card_flex card-p-20">
                        <div className="my_left_card text-center card_backcolor1 card-minwidth186 ">
                          <p className="mb-3 heading-usage-card1-top p-weight">월 정액 구독 상품</p>
                          <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_danger.png`}
                            className="p-center"
                          />
                          <h6 className="mt-3 heading-usage-card1-bottom color_red">서비스 중지</h6>
                          <div className="card card-service-usage-border  p-0">
                            <div className="card-body padding-20px-15px">
                              <p className="mb-2 heading-usage-card2-top fs-14px">서비스 중지일</p>
                              <h6 className="heading-usage-card2-bottom2 fs-16px">2025. 08. 08</h6>
                            </div>
                          </div>
                        </div>

                        <div className="my_right_card card_backcolor2">
                          <div className="card_right_top">
                            <div className="my_card_content_flex">
                              <h6 className="heading-usage-card5-top mt-0 fs-16px">
                                결제 예정 금액
                              </h6>
                              <input
                                type="text"
                                className="form-control form-control-1 "
                                value="11,000,000 원"
                              ></input>
                            </div>
                            <div className="my_card_content_flex">
                              <h6 className="heading-usage-card5-top mt-0 fs-16px">
                                현재 수련생 수
                              </h6>
                              <input
                                type="text"
                                className="form-control form-control-1 "
                                value="1000  명"
                              ></input>
                            </div>
                          </div>
                          <div className="my_card_btn_wrap justify-center">
                            <button className="all_btn blue_btn width_120 height_46 fs14 p10 me-20 ">
                              결제하기
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-12">
                    <div className="card service_card p-0 service_card_size318">
                      <div className="card-header card_grey_background card-header-size p-0 d-flex align-items-center">
                        <h3 className="card_heading mb-0">승급증 발급 정보</h3>
                      </div>
                      <div className="card-body">
                        <div className="text-center p-4 mt-2 d-flex flex-column align-items-center justify-content-center my_card_height">
                          <img src={icon_1} alt="icon" className="img-fluid mb-3" />
                          <h5 className="grey_heading_20 mt-2">결제를 진행해 주세요</h5>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className=" col-md-12 pt-30">
                    <div className="col-md-6">
                      <h4 className="service-usage-heading-bottom mb-0">서비스 결제 상세정보</h4>
                    </div>

                    <div className="mt-20px card_backcolor3 my_card_flex  text-center card-p-20 h-134px">
                      <div className="my_left_card card_backcolor4 left_card_bottom card-p-20">
                        <h6 className="heading-usage-card1-bottom">월 정액 구독 상품</h6>
                        <p className="heading-usage-card2-top fs-14px">수련생 1명당 월 10,000원</p>
                      </div>
                      <div className="my_right_card my_right_card_row card_backcolor4 card-p-20">
                        <div className="my_bottom_minicard">
                          <p className="mb-2 heading-usage-card2-top fs-14px">서비스 이용기간</p>
                          <h6 className="heading-usage-card2-bottom2 fs-16px">
                            2025. 08. 01 ~ 2025. 09. 01
                          </h6>
                        </div>
                        <div className="my_bottom_minicard">
                          <p className="mb-2 heading-usage-card2-top fs-14px">현재 수련생수</p>
                          <h6 className="heading-usage-card2-bottom2 fs-16px">500 명</h6>
                        </div>
                        <div className="my_bottom_minicard">
                          <p className="mb-2 heading-usage-card2-top fs-14px">서비스 이용금액</p>
                          <h6 className="heading-usage-card2-bottom2 fs-16px">5,000,000 원</h6>
                        </div>
                        <div className="my_bottom_minicard">
                          <p className="mb-2 heading-usage-card2-top fs-14px">부가가치세(10%)</p>
                          <h6 className="heading-usage-card2-bottom2 fs-16px">500,000 원</h6>
                        </div>
                        <div className="my_bottom_minicard">
                          <p className="mb-2 heading-usage-card2-top fs-14px">합계 금액</p>
                          <h6 className="heading-usage-card2-bottom2 fs-16px">5,500,000 원</h6>
                        </div>
                      </div>
                    </div>
                    <p className="mb-0 mt-10px text-usage-bottom-gray line_height140">
                      ※ 조회시 현재 수련생 수가 자동으로 호출되며 수련생 수에 따라서 결제 금액이
                      변동 됩니다.
                      <br />※ 수련생 수가 맞지 않으면 수련생 관리 메뉴에서 확인 후 수련생 상태를
                      변경해 주세요.
                      <br />※ 결제시 승급증은 수련생 수의 <b>10%를 추가 지급</b>해 드립니다.
                    </p>
                  </div>

                  <div className=" col-md-12 pt-30">
                    <div className="col-md-6">
                      <h4 className="service-usage-heading-bottom mb-0">서비스 결제 내역</h4>
                    </div>

                    <div className="mt-20px">
                      <table className="table align-middle text-center service_table">
                        <thead className="table-light table_head">
                          <tr className="thead_tr">
                            <th>번호</th>
                            <th>결제일</th>
                            <th>서비스명</th>
                            <th>결제 방법</th>
                            <th>수련생 수</th>
                            <th>결제 금액</th>
                            <th>결제 상태</th>
                          </tr>
                        </thead>
                        <tbody className="table_body">
                          <tr>
                            <td>2</td>
                            <td>2025. 08. 28</td>
                            <td className="color_blue">월 정액 구독 상품</td>
                            <td>
                              <button className="all_btn blue_btn width_120 height_40 fs14 p10 p-center">
                                결제하기
                              </button>
                            </td>
                            <td>1,000명</td>
                            <td>11,000,000원</td>
                            <td className="color_red">미납중</td>
                          </tr>
                          <tr>
                            <td>1</td>
                            <td>2025. 07. 28</td>
                            <td className="color_blue">월 정액 구독 상품</td>
                            <td>카드 납부</td>
                            <td>500명</td>
                            <td>5,500,000원</td>
                            <td>납부 완료</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div class="position-fixed bottom-0 payment-start translate-middle-x mb-4 zindex-toast">
                  <div
                    class="payment-toast-height align-items-center bg-gray-toaster border-0 show "
                    role="alert"
                    aria-live="assertive"
                    aria-atomic="true"
                  >
                    <div class="d-flex align-items-center ">
                      <img src={Icon_6} alt="Icon 6" className="p-center" />
                      <p class="toast-body mb-0 fs-16 ps-3">
                        정상적으로 결제가 완료되었습니다. 화면에 반영되지 않을 경우, F5 키를 눌러
                        화면을 새로고침한 후 다시 확인해 주세요.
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
