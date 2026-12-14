import '../../../../login.css'; 

function ValidationPhrase() {
 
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
            <div className='number_change_detail validation_detail'>
               <div className="row">
                    <div className="col-12 col-md-12">
                        <div className='form_row_with_btn_main'>
                            <label className="form-label form_lable">이메일로 인증 후 휴대폰 번호 변경</label> 
                             <div className="form_row_with_btn">
                                <div className="form_row">
                                    <input
                                        type="text"
                                        className="form-control inputField"
                                        placeholder="이메일이길때예시@as..."
                                    />
                                </div>
                            <button className="all_btn blue_btn width_115 ml5">인증 하기</button>
                            </div>
                            <div className='validation_msg'>
                                <span className=''>입력한 인증번호가 맞지 않습니다. 재인증해 주세요.</span>
                            </div>
                        </div>  
                    </div>
                </div>
                <div className="row pt30">
                    <div className="col-12 col-md-12">
                        <div className='form_row_with_btn_main'>
                            <label className="form-label form_lable">코드 인증</label> 
                             <div className="form_row_with_btn">
                                <div className="form_row">
                                    <input
                                        type="text"
                                        className="form-control inputField"
                                        placeholder="987654"
                                    />
                                    <span className='code_authentication_timer'>00 : 00</span>
                                </div>
                                <button className="all_btn blue_btn width_115 ml5">인증 하기</button>
                            </div>
                            <div className='validation_msg'>
                                <span>인증 시간이 만료되었습니다. 재전송한 후 다시 시도해 주세요.</span>
                                <span>입력한 인증번호가 맞지 않습니다. 재인증해 주세요.</span>
                            </div>
                        </div> 
                    </div>
                </div>
                <div className="row pt30">
                    <div className="col-12 col-md-12">
                        <div className='form_row_with_btn_main'>
                            <label className="form-label form_lable">변경할 휴대폰 번호 인증</label> 
                             <div className="form_row_with_btn input_text_color_black2">
                                <div className="form_row">
                                    <input
                                        type="text"
                                        className="form-control inputField"
                                        placeholder="010-****-1234"
                                    />
                                </div>
                            <button className="all_btn blue_btn width_115 ml5">재전송</button>
                            </div>
                            <div className='validation_msg'>
                                <span>국번 및 - 없이 숫자만 입력해 주세요.</span>
                            </div>
                        </div> 
                    </div>
                </div>
                <div className="row pt30">
                    <div className="col-12 col-md-12">
                        <div className='form_row_with_btn_main'>
                            <label className="form-label form_lable">코드 인증</label> 
                             <div className="form_row_with_btn input_text_color_black2">
                                <div className="form_row">
                                    <input
                                        type="text"
                                        className="form-control inputField"
                                        placeholder="111222"
                                    />
                                    <span className='code_authentication_timer'>00 : 00</span>
                                </div>
                                <button className="all_btn blue_btn width_115 ml5">인증 하기</button>
                            </div> 
                            <div className='validation_msg'>
                                <span>입력한 인증번호가 맞지 않습니다. 재인증해 주세요.</span>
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

export default ValidationPhrase;
