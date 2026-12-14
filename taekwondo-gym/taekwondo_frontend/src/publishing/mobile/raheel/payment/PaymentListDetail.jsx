import '../../../../login.css';

export const PaymentListDetail = () => {
  return (
    <>
      <div className="mobile_wrapper width_360px mob_payment_main">
        <div className="mobile_wrapper_inner">
          <div className="mob_top_icon_main d-flex align-items-center">
            <div className="mob_top_icon prev_mob_top_icon">
              <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/nav_left_icon.svg`} alt="" />
            </div>
            <h4>결제 내역 상세</h4>
          </div>

          <div className="mob_mid_content">
            <h4 className="detail_content_header">결제정보</h4>
            <div className="detail_content_wrap">
              <table>
                <tbody>
                  <tr>
                    <th>카드종류</th>
                    <td>기업은행</td>
                  </tr>
                  <tr>
                    <th>할부개월</th>
                    <td>일시불</td>
                  </tr>
                  <tr>
                    <th>카드번호</th>
                    <td>************1234</td>
                  </tr>
                  <tr>
                    <th>거래일시</th>
                    <td>2025. 06. 01</td>
                  </tr>
                  <tr>
                    <th>승인번호</th>
                    <td>A987654321B</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="detail_content_header">구매 정보</h4>
            <div className="buy_info_wrap">
              <div className="detail_content_wrap detail_last_table">
                <table>
                  <tbody>
                    <tr>
                      <th>수련비</th>
                      <td>₩ 500,000</td>
                    </tr>
                    <tr>
                      <th>픽업비</th>
                      <td>₩ 500,000</td>
                    </tr>
                    <tr>
                      <th>저녁 식비</th>
                      <td>₩ 500,000</td>
                    </tr>
                    <tr>
                      <th>승급 심사비</th>
                      <td>₩ 500,000</td>
                    </tr>
                    <tr>
                      <th>부가가치세 (10%)</th>
                      <td>₩ 200,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="detail_footer_wrap">
                <table>
                  <tbody>
                    <tr>
                      <th>합계금액</th>
                      <td>₩ 2,200,000</td>
                    </tr>
                  </tbody>
                </table>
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
