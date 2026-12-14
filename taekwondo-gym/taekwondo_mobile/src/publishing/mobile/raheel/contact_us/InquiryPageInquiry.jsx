import React, { useState } from 'react';
import '../../../../login.css'; 

function InquiryPageInquiry() { 
 
  return (
    <>
      <div className="mobile_wrapper width_360px">
        <div className="mobile_wrapper_inner promotion_certificate_mob_home mob_contact_us">
          <div className="mob_top_icon_main d-flex align-items-center">
            <div className="mob_top_icon">
              <img
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/nav_left_icon.svg`}
                alt=""
              />
            </div>
            <h4>1 : 1 문의</h4>
          </div>

          <div className="mob_mid_content">  
             <div className='mob_contact_us_header_box'>
                <div className='mob_contact_us_header_box_text'>
                    <ul>
                        <li>
                            <p>도장 관리자에게 1:1 문의를 남길 수 있어요.</p>
                        </li>
                        <li>
                            <p>실시간 채팅은 아니며, 답변까지 영업일 기준 최대 5일 이상 소요될 수 있습니다.</p>
                        </li>
                    </ul>
                </div>
                <div className="row">
                    <div className="col-12 col-md-12"> 
                        <div className="form_row mob_contact_us_btn">
                            <button className='all_btn blue_btn '>1 : 1 문의 하기</button>
                        </div> 
                    </div>
                </div>  
             </div> 
             <div className='mob_contact_us_body p-0'>
                 <div className='mob_contact_us_detail'>
                    <ul>
                        <li>
                            <div className='mob_contact_us_detail_box'>
                                <div className='mob_contact_us_detail_box_text'>
                                    <h4>8월 여름 축제 관련된 문의에요</h4>
                                    <button className='all_btn active'>문의 접수 중</button>
                                    <p>문의 접수일 : <span>2025 / 05 / 22</span></p>
                                </div>
                                <div className='mob_contact_us_detail_box_img'>
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/mob_contact_us_detail_box_img1.jpg`}
                                        alt=""
                                    />
                                </div>
                            </div>
                        </li>
                        <li>
                            <div className='mob_contact_us_detail_box'>
                                <div className='mob_contact_us_detail_box_text'>
                                    <h4>제 아들이 대회에서 발목을 다쳤는데, 이거 책임 ...</h4>
                                    <button className='all_btn'>답변 완료</button>
                                    <p>문의 접수일 : <span>2025 / 05 / 22</span></p>
                                </div>
                                <div className='mob_contact_us_detail_box_img'>
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/popup_social_video_img.png`}
                                        alt=""
                                    />
                                </div>
                            </div>
                        </li>
                        <li>
                            <div className='mob_contact_us_detail_box'>
                                <div className='mob_contact_us_detail_box_text'>
                                    <h4>8월 여름 축제 관련된 문의에요</h4>
                                    <button className='all_btn'>답변 완료</button>
                                    <p>문의 접수일 : <span>문의 접수일 날짜 영역</span></p>
                                </div>
                                <div className='mob_contact_us_detail_box_img'>
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/mob_contact_us_detail_box_img1.jpg`}
                                        alt=""
                                    />
                                </div>
                            </div>
                        </li>
                         <li>
                            <div className='mob_contact_us_detail_box no_img'>
                                <div className='mob_contact_us_detail_box_text'>
                                    <h4>8월 여름 축제 관련된 문의에요</h4>
                                    <button className='all_btn'>답변 완료</button>
                                    <p>문의 접수일 : <span>2025 / 05 / 22</span></p>
                                </div> 
                            </div>
                        </li>
                        <li>
                            <div className='mob_contact_us_detail_box no_img'>
                                <div className='mob_contact_us_detail_box_text'>
                                    <h4>8월 여름 축제 관련된 문의에요</h4>
                                    <button className='all_btn'>답변 완료</button>
                                    <p>문의 접수일 : <span>2025 / 05 / 22</span></p>
                                </div> 
                            </div>
                        </li>
                        <li>
                            <div className='mob_contact_us_detail_box no_img'>
                                <div className='mob_contact_us_detail_box_text'>
                                    <h4>8월 여름 축제 관련된 문의에요</h4>
                                    <button className='all_btn'>답변 완료</button>
                                    <p>문의 접수일 : <span>2025 / 05 / 22</span></p>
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

export default InquiryPageInquiry;

