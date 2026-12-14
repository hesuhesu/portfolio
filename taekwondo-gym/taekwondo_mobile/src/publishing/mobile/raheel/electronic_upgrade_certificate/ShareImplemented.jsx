import '../../../../login.css';

import SwipperSlider from '../../partials/SwipperSlider';

function ShareImplemented() {
  return (
    <>
      <div className="mobile_wrapper width_360px">
        <div className="mobile_wrapper_inner promotion_certificate_mob_home">
          <div className="mob_top_icon_main d-flex align-items-center">
            <div className="mob_top_icon">
              <img
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/nav_left_icon.svg`}
                alt=""
              />
            </div>
            <h4>태권도 전자 승급증</h4>
          </div>

          <div className="mob_mid_content">
            <div className="management_screen_popup_content">
              <div className="management_screen_popup_content_li w-100">
                <div className="ms_popup_content_box ms_popup_content_box_bg_red">
                  <div className="ms_popup_content_box_info">
                    <div className="ms_popup_content_box_img">
                      <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/ms_popup_box_img.png`}
                      />
                    </div>
                    <div className="ms_trainee_detail">
                      <div className="ms_trainee_detail_row">
                        <span>이름</span>
                        <h4>Emily Grace Thompson</h4>
                      </div>
                      <div className="ms_trainee_detail_row">
                        <span>발생처</span>
                        <h4>국기원 (T-NECT 서비스)</h4>
                      </div>
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="ms_trainee_detail_row pb-0">
                          <span>자격 취득일</span>
                          <h4>2025. 04. 30</h4>
                        </div>
                        <div className="ms_trainee_detail_row pb-0">
                          <span>발급일자</span>
                          <h4>2025. 05. 30</h4>
                        </div>
                      </div>
                    </div>

                    <div className="ms_trainee_detail_text">
                      <p>
                        위 사람은 본 도장의 심사규정에 따라
                        <br />
                        태권도 승급심사에 합격하였기에 <br />
                        태권도 2급의 자격이 있음을 인정하여 이 증서를 수여함
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="popup_social">
              <div className="popup_social_inner">
                <div className="popup_social_li popup_social_video_li">
                  <div className="popup_social_detail">
                    <h4>도장에서 업로드 한 동영상</h4>
                    <div className="popup_social_img">
                      <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/popup_social_video_img.png`}
                      />
                      <span className="popup_time">8:26</span>
                    </div>
                  </div>
                </div>
                <div className="popup_social_li pl26">
                  <div className="popup_social_img_group">
                    <h4>도장에서 업로드 한 이미지</h4>
                    <SwipperSlider />
                  </div>
                </div>
              </div>
            </div>
            <div className="certificate_download">
              <div className="certificate_download_li">
                <div className="certificate_download_btn">
                  <strong>증명서 다운로드</strong>
                  <div className="certificate_download_icon">
                    <img
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/download_icon.png`}
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div className="certificate_download_li">
                <button className="all_btn blue_btn width_90 height_46">
                  공유하기
                </button>
              </div>
            </div>

            <div className="select_channel_text">
              <p>전자 승급증 공유 채널을 선택 하세요!</p>
            </div>

            <div className="social_icons_group">
              <ul>
                <li>
                  <a href="javascript:void(0)">
                    <div className="social_icon_box">
                      <div className="social_icon_img">
                        <img
                          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/talk_icon.png`}
                          alt=""
                        />
                      </div>
                      <strong>카카오톡</strong>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="javascript:void(0)">
                    <div className="social_icon_box">
                      <div className="social_icon_img">
                        <img
                          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/fb_icon.png`}
                          alt=""
                        />
                      </div>
                      <strong>페이스북</strong>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="javascript:void(0)">
                    <div className="social_icon_box">
                      <div className="social_icon_img">
                        <img
                          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/x_icon.png`}
                          alt=""
                        />
                      </div>
                      <strong>X (트위터)</strong>
                    </div>
                  </a>
                </li>
              </ul>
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

export default ShareImplemented;
