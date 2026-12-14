import '../../../../login.css';

function PaymentUnpaid() {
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
            <div className="mob_payment_detail">
              <div className="mob_payment_header">
                <div className="mob_payment_header_box">
                  <h4 className='color_red'>미납액이 있습니다.</h4>
                  <p>등록 결제일 : 매월 20일</p>
                  <h2 className='color_red'>₩ 2,200,000</h2>
                </div>
                <div className="make_payment_info">
                  <div className="make_payment_heading">
                    <h4>결제하기</h4>
                  </div>
                  <button className="all_btn blue_btn w-100">
                    결제 하러가기
                  </button>
                </div>
              </div>
              <div className="mob_recent_payment_history">
                <div className="mob_recent_payment_history_header">
                  <h4>최근 결제 내역</h4>
                  <button className="all_btn dark_blue_btn width_108 height_38 p10 fs14">
                    내역 전체 보기
                  </button>
                </div>
                <div className="mob_recent_payment_history_table mob_payment_complete">
                  <div className="list_screen_table pt-0">
                    <div className="table_list pt-0">
                      <table className="table align-middle text-center mb-0">
                        <thead className="table-light table_head">
                          <tr className="thead_tr">
                            <th>결제일</th>
                            <th>결제 방법</th>
                            <th>결제한 금액</th>
                            <th>상세 보기</th>
                          </tr>
                        </thead>
                        <tbody className="table_body">
                          <tr>
                            <td className='fs12 color_black2'>2025. 11. 20</td>
                            <td className='fs12 color_red fw-400'>미납</td>
                            <td className='fs12 color_black2'>₩ 2,200,000</td>
                            <td>
                              <a href="javascript:void(0)" className='fs12'>상세 보기</a>
                            </td>
                          </tr>
                          <tr>
                            <td className='fs12 color_black2'>2025. 10. 20</td>
                            <td className='fs12 color_red fw-400'>미납</td>
                            <td className='fs12 color_black2'>₩ 2,200,000</td>
                            <td>
                              <a href="javascript:void(0)" className='fs12'>상세 보기</a>
                            </td>
                          </tr>
                          <tr>
                            <td className='fs12 color_black2'>2025. 09. 20</td>
                            <td className='fs12 color_red fw-400'>미납</td>
                            <td className='fs12 color_black2'>₩ 2,200,000</td>
                            <td>
                              <a href="javascript:void(0)" className='fs12'>상세 보기</a>
                            </td>
                          </tr>
                          <tr>
                            <td className='fs12 color_black2'>2025. 08. 20</td>
                            <td className='fs12 color_black2 fw-400'>직접 결제</td>
                            <td className='fs12 color_black2'>₩ 2,200,000</td>
                            <td>
                              <a href="javascript:void(0)" className='fs12'>상세 보기</a>
                            </td>
                          </tr>
                          <tr>
                            <td className='fs12 color_black2'>2025. 07. 20</td>
                            <td className='fs12 color_black2 fw-400'>카드 자동 납부</td>
                            <td className='fs12 color_black2'>₩ 2,200,000</td>
                            <td>
                              <a href="javascript:void(0)" className='fs12'>상세 보기</a>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div> 
                  <div className="recent_payment_detail_text pt20">
                    <p>
                      환불 관련 문의 등은 도장에 직접 문의하시거나,
                      <br />
                      [내 정보 → 1:1 문의하기]를 통해 연락해 주세요.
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
      </div>
    </>
  );
}

export default PaymentUnpaid;
