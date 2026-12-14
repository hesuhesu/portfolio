import React, { useState } from 'react';
import '../../../../../login.css'; 

function ActivateButtonAfterAgreeing() {

    const [isChecked, setIsChecked] = useState(false);

    const handleToggle = () => {
        setIsChecked((prev) => !prev);
    };
  return (
    <>
      <div className="mobile_wrapper width_360px">
        <div className="mobile_wrapper_inner promotion_certificate_mob_home  plaining_complete_main">
          <div className="mob_top_icon_main d-flex align-items-center">
            <div className="mob_top_icon">
              <img
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/nav_left_icon.svg`}
                alt=""
              />
            </div>
            <h4>회원 탈퇴</h4>
          </div>

          <div className="mob_mid_content">  
            <div className='plaining_complete_detail withdraw_membership_detail'>
                <div className='plaining_complete_detail_li pb-0'> 
                    <div className='plaining_complete_list'>
                        <div className='plaining_complete_li'>
                            <p>T-NECT 회원 탈퇴시 유의 사항</p>
                        </div> 
                        <div className='plaining_complete_li'>
                            <p>회원 탈퇴 전, 아래 내용을 반드시 확인해 주세요.</p>
                            <div className='plaining_complete_li_inner'>
                                <ul>
                                    <li>
                                        <span>탈퇴 시 모든 정보는 삭제되며 복구가 불가능합니다.</span>
                                    </li>
                                    <li>
                                        <span>삭제 항목 : 출석 현황, 출석 횟수 및 일자, 승급일까지 남은 일수 등 획득한 승급증 및 회원 정보 또한 복구되지 않습니다.</span>
                                    </li>
                                    <li>
                                        <span>탈퇴 이후 시스템을 접속할 수 없으며 결제 내역 확인도 할 수 없게 됩니다. <br />
                                            기존 결제 증빙이 필요하신 경우, 결제 하신 카드사를 통해 직접 확인해 주시기 바랍니다. </span>
                                    </li>
                                </ul>
                            </div> 
                        </div> 
                    </div>
                </div>  
 
                <div className='confirm_agreed' onClick={handleToggle}> 
                    {!isChecked && (
                        <div className='confirm_agreed_icon'>
                        <img
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/diable_checkbox.svg`}
                            alt="Unchecked"
                        />
                        </div>
                    )} 
                    {isChecked && (
                        <div className='confirm_agreed_icon'>
                        <img
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/checked_checkbox_icon.svg`}
                            alt="Checked"
                        />
                        </div>
                    )} 
                    <p>위 내용을 확인 후 회원 탈퇴를 진행하겠습니다.</p>
                </div> 

                <div className='plaining_complete_btn pt30 w-100'>
                    <button className='all_btn blue_btn w-100'>도장 변경하기</button>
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

export default ActivateButtonAfterAgreeing;
