import React, { useState } from 'react';
import '../../../../login.css'; 

function NoticePageNoticeDetails2() { 
 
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
                    </ul>  
                </div>
                <div className="mob_contact_us_body">
                    <div className="mob_contact_us_body_detail service_management_container_right border-0"> 
                        <div className="form_row inline input_text_color_black2">
                           <div contenteditable="true" className="form-control inputField">
                            2025년 8월 여름 축제를 위한 학무 봄에게 안내드립니다. (9월 출제에 참가 분들은 무시해 주세요.)
                            </div> 
                        </div>
                        <div className="frm_row inline align-items-start pt10">
                            <div className="textarea_counter">
                                <div contenteditable="true" className="form-control">
                                    <div className='textarea_inner_div'>
                                        <p>안녕하세요, 학무 여러분!</p>
                                        <p>2025년 8월 예정된 여름 축제와 관련하여 학무 봄 참가자분들께 안내드립니다. 블라블라 쌸라쌸라~~~ <br /> 2025년 8월 예정된 여름 축제와 관련하여 학무 봄 참가자분들께 안내드립니다. 블라블라 쌸라쌸라~~~</p>

                                        <div className='textarea_inner_div_list'>
                                            <strong>행사 개요</strong>
                                            <ul>
                                                <li>
                                                    <span>일정: 2025년 8월 10일(토) ~ 8월 11일(일)</span>
                                                </li>
                                                <li>
                                                    <span>장소: OO시 OO공원 내 야외광장</span>
                                                </li>
                                                 <li>
                                                    <span>주요 프로그램: 워터 페스티벌, 야외 댄스 공연, 플리마켓, 저녁 파티 등</span>
                                                </li>
                                            </ul>
                                        </div>
                                        <p className='max_width_207 pb10'>즐겁고 안전한 여름 축제를 함께 만들어가요! 감사합니다. </p>

                                        <div className='textarea_inner_div_list'>
                                            <strong>행사 개요</strong>
                                            <ul>
                                                <li>
                                                    <span>일정: 2025년 8월 10일(토) ~ 8월 11일(일)</span>
                                                </li>
                                                <li>
                                                    <span>장소: OO시 OO공원 내 야외광장</span>
                                                </li>
                                                 <li>
                                                    <span>주요 프로그램: 워터 페스티벌, 야외 댄스 공연, 플리마켓, 저녁 파티 등</span>
                                                </li>
                                            </ul>
                                        </div>
                                        <p className=''>즐겁고 안전한 여름 축제를 함께 만들어가요! <br /> 감사합니다. 즐겁고 안전한 여름 축제를 함께 만들어가요! 감사합니다.  </p>
                                    </div>
                                </div> 
                            </div>
                        </div>
                        <div className='form_row pt30'>
                            <div className='notice_image_main'>
                                <strong>공지 사항 이미지</strong>
                                <div className='notice_img_box'>
                                    <div className='notice_box_img'>
                                        <img
                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/latest_notice_img.svg`}
                                            alt=""
                                        />
                                    </div>
                                </div>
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
}

export default NoticePageNoticeDetails2;

