import React, { useState } from 'react';
import HeaderPublish from '../prior2/common2/HeaderPublish';
import MainMenuPublish from '../prior2/common2/MainMenuPublish';
import './features.css';
import Icon_4 from '/assets/icons/toast_icon_success.png';
import Icon_5 from '/assets/images/donut_graph.png';
import PromoCertChart from './PromoCertChart';
// import Icon_5 from '../../images/features/Icon_5.png';

export const ServiceActivePublish = () => {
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
                  <div className="col-lg-6 col-md-12 my_card_padding">
                    <div className="card service_card  p-0">
                      <div className="card-header card_blue_background card-header-size p-0 align-items-center card-header-radius">
                        <div className="card-header card_blue_background card-header-size p-0 align-items-center card-header-radius">
                          <h3 className="card_heading mb-0 pt-4">현재 이용 중인 서비스</h3>
                        </div>
                      </div>
                      <div className="card-body service_usage_card_size246 my_card_flex card-p-20">
                        {/** 현재 이용 중인 서비스 상태별 UI - 기본 보이는 상태 : 무료 서비스 체험 중 */}
                        <div className="my_left_card text-center card_backcolor1 card-minwidth186 ">
                          <p className="mb-3 heading-usage-card1-top p-weight">월 정액 구독 상품</p>
                          <img src={Icon_4} alt="Icon 4" className="p-center" />
                          <h6 className="mt-3 heading-usage-card1-bottom">무료 서비스 체험 중</h6>
                          <div className="card card-service-usage-border  p-0">
                            <div className="card-body padding-20px-15px">
                              <p className="mb-2 heading-usage-card2-top fs-14px">
                                무료 서비스 종료일
                              </p>
                              <h6 className="heading-usage-card2-bottom2 fs-16px">2025. 07. 01</h6>
                            </div>
                          </div>
                        </div>
                        {/** 서비스 이용 중 상태 */}
                        {/* <div className="my_left_card text-center card_backcolor1 card-minwidth186 ">
                          <p className="mb-3 heading-usage-card1-top p-weight">월 정액 구독 상품</p>
                          <img src={Icon_4} alt="Icon 4" className="p-center" />
                          <h6 className="mt-3 heading-usage-card1-bottom">서비스 이용 중</h6>
                          <div className="card card-service-usage-border  p-0">
                            <div className="card-body padding-20px-15px">
                              <p className="mb-2 heading-usage-card2-top fs-14px">결제 예정일</p>
                              <h6 className="heading-usage-card2-bottom2 fs-16px">2025. 08. 01</h6>
                            </div>
                          </div>
                        </div> */}
                        {/** 서비스 중지 상태 */}
                        {/* <div className="my_left_card text-center card_backcolor1 card-minwidth186 ">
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
                        </div> */}

                        <div className="my_right_card card_backcolor2">
                          <div className="card_right_top">
                            <div className="my_card_content_flex">
                              <h6 className="heading-usage-card5-top mt-0 fs-16px">
                                결제 예정 금액
                              </h6>
                              <input
                                type="text"
                                className="form-control form-control-1 "
                                value="999,999,999 원"
                              ></input>
                            </div>
                            <div className="my_card_content_flex">
                              <h6 className="heading-usage-card5-top mt-0 fs-16px">
                                현재 수련생 수
                              </h6>
                              <input
                                type="text"
                                className="form-control form-control-1 "
                                value="999,999,999 명"
                              ></input>
                            </div>
                          </div>
                          <div className="my_card_btn_wrap">
                            <button className="all_btn disable_btn width_120 height_46 fs14 p10 me-20">
                              결제하기
                            </button>
                            <button className="all_btn red_btn width_120 height_46 fs14 p10 me-20">
                              서비스 해지 신청
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6 col-md-12">
                    <div className="card service_card  p-0">
                      <div className="card-header card_blue_background card-header-size p-0 align-items-center card-header-radius">
                        <h3 className="card_heading mb-0 pt-4">승급증 발급 정보</h3>
                      </div>

                      <div className="card-body service_usage_card_size246 my_card_flex card-p-20">
                        <div className="my_left_card pd_0px my_left_card_left">
                          <div className="my_minicard_wrap card_backcolor3">
                            <p className="heading-usage-card4-top fs-16px">잔여 승급증수</p>
                            <input
                              type="text"
                              className="form-control form-control-1 "
                              value="무제한"
                            ></input>
                          </div>
                          <div className="my_minicard_wrap card_backcolor3">
                            <p className=" heading-usage-card4-top fs-16px">승급증 발급수</p>
                            <input
                              type="text"
                              className="form-control form-control-1 "
                              value="0 개"
                            ></input>
                          </div>
                        </div>
                        <div className="my_right_card_chart pd_0px">
                          {/* <img src={Icon_5} alt="Icon 3" /> */}
                          <PromoCertChart />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className=" col-md-12 pt-30">
                    <div className="col-md-6">
                      <h4 className="service-usage-heading-bottom mb-0">서비스 결제 상세정보</h4>
                    </div>

                    <div className="mt-20px card_backcolor3 my_card_flex text-center card-p-20 h-134px my_card_row_wrapper">
                      <div className="my_left_card card_backcolor4 left_card_bottom card-p-20">
                        <h6 className="heading-usage-card1-bottom">월 정액 구독 상품</h6>
                        <p className="heading-usage-card2-top fs-14px">
                          수련생 1명당
                          <br className="my_card_br_control" /> 월 10,000원
                        </p>
                      </div>
                      <div className="my_right_card my_right_card_row card_backcolor4 card-p-20">
                        <div className="my_bottom_minicard">
                          <p className="mb-2 heading-usage-card2-top fs-14px">서비스 이용기간</p>
                          <h6 className="heading-usage-card2-bottom2 fs-16px">
                            2025. 07. 01 ~ <br className="my_card_br_control" /> 2025. 08. 01
                          </h6>
                        </div>
                        <div className="my_bottom_minicard">
                          <p className="mb-2 heading-usage-card2-top fs-14px">현재 수련생수</p>
                          <h6 className="heading-usage-card2-bottom2 fs-16px">0 명</h6>
                        </div>
                        <div className="my_bottom_minicard">
                          <p className="mb-2 heading-usage-card2-top fs-14px">서비스 이용금액</p>
                          <h6 className="heading-usage-card2-bottom2 fs-16px">0 원</h6>
                        </div>
                        <div className="my_bottom_minicard">
                          <p className="mb-2 heading-usage-card2-top fs-14px">부가가치세(10%)</p>
                          <h6 className="heading-usage-card2-bottom2 fs-16px">- 원</h6>
                        </div>
                        <div className="my_bottom_minicard">
                          <p className="mb-2 heading-usage-card2-top fs-14px">합계 금액</p>
                          <h6 className="heading-usage-card2-bottom2 fs-16px">- 원</h6>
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
