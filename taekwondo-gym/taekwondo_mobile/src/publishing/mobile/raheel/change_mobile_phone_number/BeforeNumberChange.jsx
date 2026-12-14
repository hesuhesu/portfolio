import React, { useState } from 'react';
import '../../../../login.css'; 

function BeforeNumberChange() {
 
  return (
    <>
      <div className="mobile_wrapper width_360px">
        <div className="mobile_wrapper_inner promotion_certificate_mob_home number_change_main plaining_complete_main">
          <div className="mob_top_icon_main d-flex align-items-center">
            <div className="mob_top_icon">
              <img
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/nav_left_icon.svg`}
                alt=""
              />
            </div>
            <h4>휴대폰 번호 변경</h4>
          </div>

          <div className="mob_mid_content">  
            <div className='number_change_detail'>
               <div className="row">
                    <div className="col-12 col-md-12">
                        <div className='form_row_with_btn_main'>
                            <label className="form-label form_lable">현재 휴대폰 번호</label> 
                             <div className="form_row_with_btn">
                                <div className="form_row">
                                    <input
                                        type="text"
                                        className="form-control inputField color_black2"
                                        placeholder="010-****-1234"
                                    />
                                </div>
                            <button className="all_btn blue_btn width_115 ml5">변경 하기</button>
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

export default BeforeNumberChange;
