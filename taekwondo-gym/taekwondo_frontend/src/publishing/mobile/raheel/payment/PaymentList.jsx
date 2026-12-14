import '../../../../login.css';

export const PaymentList = () => {
  return (
    <>
      <div className="mobile_wrapper width_360px mob_payment_main mob_wrapper_height">
        <div className="mobile_wrapper_inner">
          <div className="mob_top_icon_main d-flex align-items-center">
            <div className="mob_top_icon prev_mob_top_icon">
              <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/nav_left_icon.svg`} alt="" />
            </div>
            <h4>결제 내역</h4>
          </div>
          <div className="">
            <div className="mob_payment_detail monthly_payment_amount">
              <div className="mob_recent_payment_history payment_detail">
                <div className="mob_recent_payment_history_table">
                  <div className="list_screen_table pt-0">
                    <div className="table_list pt-0">
                      <table className="table align-middle text-center mb-0">
                        <thead className="table-light table_head">
                          <tr className="thead_tr">
                            <th className="fs10 fw-700">결제일</th>
                            <th className="fs10 fw-700">결제 방법</th>
                            <th className="fs10 fw-700">결제한 금액</th>
                            <th className="fs10 fw-700">상세 보기</th>
                          </tr>
                        </thead>
                        <tbody className="table_body">
                          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((item) => (
                            <tr>
                              <td className="color_black2 fs10">2025. 12. 01</td>
                              <td className="color_black2 fs10">카드 자동 납부</td>
                              <td className="color_black2 fs10">₩ 5,500,000</td>
                              <td className="color_black2 fs10">
                                <a href="">상세 보기</a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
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
};
