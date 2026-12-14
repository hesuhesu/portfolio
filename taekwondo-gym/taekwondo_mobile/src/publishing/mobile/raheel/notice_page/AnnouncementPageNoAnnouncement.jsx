import React, { useState } from 'react';
import '../../../../login.css'; 

function AnnouncementPageNoAnnouncement() { 
 
  return (
    <>
      <div className="mobile_wrapper width_360px">
        <div className="mobile_wrapper_inner promotion_certificate_mob_home mob_contact_us announcement_page">
          <div className="mob_top_icon_main d-flex align-items-center">
            <div className="mob_top_icon">
              <img
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/nav_left_icon.svg`}
                alt=""
              />
            </div>
            <h4>공지 사항</h4>
          </div>

          <div className="mob_mid_content">   
             <div className='mob_contact_us_body'>
                <div className="registered_inquiries">
                    <div className="is_ss_icon_content">
                        <div className="is_ss_icon">
                            <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/search_icon.png`}
                            />
                        </div>
                        <h4 className='mb-0'>현재 OO도장에 등록된 공지가 없습니다.</h4>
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

export default AnnouncementPageNoAnnouncement;

