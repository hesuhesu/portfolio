import React, { useState } from 'react';
import '../../../../login.css'; 

function AnnouncementPage() { 
 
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
             <div className='mob_contact_us_body p-0'>
                 <div className='mob_contact_us_detail'>
                    <ul>
                        <li>
                            <div className='mob_contact_us_detail_box'>
                                <div className='mob_contact_us_detail_box_text'>
                                    <h4>2025년 8월 여름 축제를 위한 학무 봄에게 안내드립니다. (9월 출제에 참가 분들은 ...</h4>
                                    <div className='contact_us_detail_date'>
                                        <div className='contact_us_detail_date_with_icon'>
                                            <div className='contact_us_detail_date_icon'>
                                                <img
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                                    alt=""
                                                /> 
                                            </div>
                                            <p>작성일 <span>2025.04.29</span></p>
                                        </div>  
                                    </div>  
                                </div>
                                <div className='mob_contact_us_detail_box_img'>
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/latest_notice_img.png`}
                                        alt=""
                                    />
                                </div>
                            </div>
                        </li>
                        <li>
                            <div className='mob_contact_us_detail_box'>
                                <div className='mob_contact_us_detail_box_text'>
                                    <h4>장애인의 날 봉사 활동을 위한 공지</h4>
                                    <div className='contact_us_detail_date'>
                                        <div className='contact_us_detail_date_with_icon'>
                                            <div className='contact_us_detail_date_icon'>
                                                <img
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                                    alt=""
                                                /> 
                                            </div>
                                            <p>작성일 <span>2025.04.29</span></p>
                                        </div>  
                                    </div>  
                                </div>
                                <div className='mob_contact_us_detail_box_img'>
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/latest_notice_img2.png`}
                                        alt=""
                                    />
                                </div>
                            </div>
                        </li>
                        <li>
                            <div className='mob_contact_us_detail_box no_img'>
                                <div className='mob_contact_us_detail_box_text'>
                                    <h4>장애인의 날 봉사 활동을 위한 공지</h4>
                                    <div className='contact_us_detail_date'>
                                        <div className='contact_us_detail_date_with_icon'>
                                            <div className='contact_us_detail_date_icon'>
                                                <img
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                                    alt=""
                                                /> 
                                            </div>
                                            <p>작성일 <span>2025.04.29</span></p>
                                        </div>  
                                    </div>  
                                </div> 
                            </div>
                        </li>
                        <li>
                            <div className='mob_contact_us_detail_box'>
                                <div className='mob_contact_us_detail_box_text'>
                                    <h4>2025년 8월 여름 축제를 위한 학무 봄에게 안내드립니다. (9월 출제에 참가 분들은...</h4>
                                    <div className='contact_us_detail_date'>
                                        <div className='contact_us_detail_date_with_icon'>
                                            <div className='contact_us_detail_date_icon'>
                                                <img
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                                    alt=""
                                                /> 
                                            </div>
                                            <p>작성일 <span>2025.04.29</span></p>
                                        </div>  
                                    </div>  
                                </div>
                                <div className='mob_contact_us_detail_box_img'>
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/latest_notice_img.png`}
                                        alt=""
                                    />
                                </div>
                            </div>
                        </li>
                        <li>
                            <div className='mob_contact_us_detail_box'>
                                <div className='mob_contact_us_detail_box_text'>
                                    <h4>장애인의 날 봉사 활동을 위한 공지</h4>
                                    <div className='contact_us_detail_date'>
                                        <div className='contact_us_detail_date_with_icon'>
                                            <div className='contact_us_detail_date_icon'>
                                                <img
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                                    alt=""
                                                /> 
                                            </div>
                                            <p>작성일 <span>2025.04.29</span></p>
                                        </div>  
                                    </div>  
                                </div>
                                <div className='mob_contact_us_detail_box_img'>
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/latest_notice_img2.png`}
                                        alt=""
                                    />
                                </div>
                            </div>
                        </li>
                        <li>
                            <div className='mob_contact_us_detail_box no_img'>
                                <div className='mob_contact_us_detail_box_text'>
                                    <h4>공지 사항 타이틀은 있는데 이미지가 없을 경우를 위한 예시입니다.</h4>
                                    <div className='contact_us_detail_date'>
                                        <div className='contact_us_detail_date_with_icon'>
                                            <div className='contact_us_detail_date_icon'>
                                                <img
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                                    alt=""
                                                /> 
                                            </div>
                                            <p>작성일 <span>2025.04.29</span></p>
                                        </div>  
                                    </div>  
                                </div> 
                            </div>
                        </li>
                        <li className='border-0'>
                            <div className='mob_contact_us_detail_box'>
                                <div className='mob_contact_us_detail_box_text'>
                                    <h4>2025년 8월 여름 축제를 위한 학무 봄에게 안내드립니다. (9월 출제에 참가 분들은...</h4>
                                    <div className='contact_us_detail_date'>
                                        <div className='contact_us_detail_date_with_icon'>
                                            <div className='contact_us_detail_date_icon'>
                                                <img
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                                    alt=""
                                                /> 
                                            </div>
                                            <p>작성일 <span>2025.04.29</span></p>
                                        </div>  
                                    </div>  
                                </div>
                                <div className='mob_contact_us_detail_box_img'>
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/latest_notice_img.png`}
                                        alt=""
                                    />
                                </div>
                            </div>
                        </li>
                    </ul>  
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

export default AnnouncementPage;

