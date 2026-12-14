import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../../../login.css';

function PaymentPopup() {
     // screen reload popop
          const [showDashboardScreenPopup, setShowDashboardScreenPopup] =
            useState(false);
          useEffect(() => {
            setShowDashboardScreenPopup(true);
          }, []);
          const handleCloseDashboardScreenPopup = () => {
            setShowDashboardScreenPopup(false);
          };
          // screen reload popop
  return (
    <>
      <div className="mobile_wrapper width_360px mob_payment_main">
        <div className="mobile_wrapper_inner">
          <div className="mob_top_icon_main d-flex align-items-center">
            <div className="mob_top_icon prev_mob_top_icon">
              <img
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/nav_left_icon.svg`}
                alt=""
              />
            </div>
            <h4>결제</h4>
          </div>

          <div className="mob_mid_content">
            <div className="mob_payment_detail monthly_payment_amount">
              <div className="mob_payment_header">
                <div className="monthly_payment_amount_box">
                  <h4>이번 달 결제 금액</h4>
                  <div className="monthly_payment_amount_list">
                    <ul>
                      <li>
                        <div className="monthly_payment_amount_detail">
                          <span>결제 항목 총금액</span>
                          <strong>₩2,000,000</strong>
                        </div>
                      </li>
                      <li>
                        <div className="monthly_payment_amount_detail">
                          <span>부가가치세(10%)</span>
                          <strong>₩200,000</strong>
                        </div>
                      </li>
                      <li>
                        <div className="monthly_payment_amount_detail">
                          <span>결제 일</span>
                          <strong>2025.05.18</strong>
                        </div>
                      </li>
                    </ul>

                    <div className="monthly_total_amount">
                      <div className="monthly_payment_amount_detail">
                        <span>합계 금액</span>
                        <strong>₩2,200,000</strong>
                      </div>
                    </div>
                    <button className="all_btn blue_btn w-100 height_38">
                   결제 방법 선택
                  </button>
                  </div>
                </div> 
              </div>
              <div className="mob_recent_payment_history"> 
                <div className="mob_recent_payment_history_table">
                  <div className="list_screen_table pt-0">
                    <div className="table_list pt-0">
                      <table className="table align-middle text-center mb-0">
                        <thead className="table-light table_head">
                          <tr className="thead_tr">
                            <th className='fs16 fw-700'>결제 항목 상세</th>
                            <th className='fs16 fw-700'>금액</th> 
                          </tr>
                        </thead>
                        <tbody className="table_body">
                            <tr>
                                <td className='color_black2 fs14'>수련비</td>
                                <td className='color_black2 fs14 fw-700'>₩ 500,000</td>
                            </tr>
                            <tr>
                                <td className='color_black2 fs14'>픽업비</td>
                                <td className='color_black2 fs14 fw-700'>₩ 500,000</td>
                            </tr>
                            <tr>
                                <td className='color_black2 fs14'>저녁 식비</td>
                                <td className='color_black2 fs14 fw-700'>₩ 500,000</td>
                            </tr>
                            <tr>
                                <td className='color_black2 fs14'>승급 심사비</td>
                                <td className='color_black2 fs14 fw-700'>₩ 500,000</td>
                            </tr>
                            <tr>
                                <td className='color_black2 fs14 fw-700'>합계 금액</td>
                                <td className='color_black2 fs14 fw-700'>₩ 2,000,000</td>
                            </tr>
                        </tbody>
                      </table>
                    </div>
                  </div> 
                  <div className="recent_payment_detail_text pl30 pr30">
                    <p>
                      금액 또는 환불 관련 문의가 있으신 경우,
                      <br />
                      도장에 직접 문의하시거나 [내 정보 → 1:1 문의하기]를 
                      <br />
                      통해 이용해 주세요.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mob_btm_menu_main">
            <div className="mob_btm_menu">
              <ul>
                <li role="button">홈</li>
                <li role="button" className="active">
                  출석 현황
                </li>
                <li role="button">결제</li>
                <li role="button">승급증</li>
                <li role="button">내정보</li>
              </ul>
            </div>
            <div className="mob_btm_menu_bar_main">
              <div className="mob_btm_menu_bar"></div>
            </div>
          </div>
        </div>
         <Modal
          className="plaining_complete_popup mob_contact_us_popup payment_popup"
          show={showDashboardScreenPopup}
          onHide={handleCloseDashboardScreenPopup}
          backdrop={true}
          centered
        >
          <Modal.Body className="custom_popup list_screen_failed_popup">
            <button
              className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
              onClick={handleCloseDashboardScreenPopup}
            >
              <img
                alt=""
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
              />
            </button>
            <div className="custom_popup_body">
              <h2 className="mb-0 line_height_34 pb-0">
                결제를 위해 PG사에 연동 됩니다.
              </h2>
 

              <div className="custom_table_btn pt45">
                <button className="all_btn light_blue_btn width_64 height_46">
                  취소
                </button>
                <button className="all_btn blue_btn width_92 height_46 ml10">
                  결제하기
                </button>
              </div>
            </div>
          </Modal.Body>
        </Modal>
      </div>
    </>
  );
}

export default PaymentPopup;
