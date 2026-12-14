import { useEffect, useState } from 'react';
import '../../../../login.css'; 

function InputCompleteToastPopup() {

    const [showPassword1, setShowPassword1] = useState(false);
    const [showPassword2, setShowPassword2] = useState(false);
    const [showPassword3, setShowPassword3] = useState(false);



    const [toastType, setToastType] = useState(null);
        
            const showToast = (type) => {
                setToastType(type);
                setTimeout(() => {
                setToastType(null);
                }, 9000);
            };
        
            useEffect(() => {
                showToast('success');
            }, []);
 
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
            <h4>비밀번호 변경</h4>
          </div>

          <div className="mob_mid_content">  
            <div className='number_change_detail'>  
                <div className="row">
                    <div className="col-12 col-md-12">
                        <div className="form_row_with_btn">
                            <div className="form_row">
                                <label className="form-label form_lable">현재 비밀번호 인증</label>
                                <div className="password_input_wrapper input_text_color_black2">
                                    <input
                                        type={showPassword1 ? 'text' : 'password'}
                                        className="form-control inputField inputField_passward"
                                        placeholder="기존 비밀번호 입력"
                                    /> 
                                   <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/${showPassword1 ? 'eye_open_icon.png' : 'eye_closed_icon.png'}`}
                                        alt="Toggle visibility"
                                        className="eye_icon"
                                        onClick={() => setShowPassword1(!showPassword1)}
                                    />
                                </div>
                            </div> 
                        </div>
                    </div>
                </div>
                <div className="row pt20">
                    <div className="col-12 col-md-12">
                        <div className="form_row_with_btn">
                            <div className="form_row">
                                <label className="form-label form_lable">신규 비밀번호</label>
                                <div className="password_input_wrapper input_text_color_black2">
                                    <input
                                        type={showPassword2 ? 'text' : 'password'}
                                        className="form-control inputField inputField_passward"
                                        placeholder="8~20자리의 숫자, 영문, 특수문자 조합"
                                    /> 
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/${showPassword2 ? 'eye_open_icon.png' : 'eye_closed_icon.png'}`}
                                        alt="Toggle visibility"
                                        className="eye_icon"
                                        onClick={() => setShowPassword2(!showPassword2)}
                                    />
                                </div>
                            </div> 
                        </div>
                    </div>
                </div>
                <div className="row pt20">
                    <div className="col-12 col-md-12">
                        <div className="form_row_with_btn">
                            <div className="form_row">
                                <label className="form-label form_lable">신규 비밀번호 재확인</label>
                                <div className="password_input_wrapper input_text_color_black2">
                                    <input
                                        type={showPassword3 ? 'text' : 'password'}
                                        className="form-control inputField inputField_passward"
                                        placeholder="신규 비밀번호를 재입력"
                                    /> 
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/${showPassword3 ? 'eye_open_icon.png' : 'eye_closed_icon.png'}`}
                                        alt="Toggle visibility"
                                        className="eye_icon"
                                        onClick={() => setShowPassword3(!showPassword3)}
                                    />
                                </div>
                            </div> 
                        </div>
                    </div>
                </div>
                 <div className="row pt20">
                    <div className="col-12 col-md-12">
                        <div className="form_row_with_btn">
                            <div className="form_row">
                                 <button className='all_btn blue_btn w-100 height_46 m-0'>휴대폰 번호 변경하기</button>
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

        {toastType === 'success' && (
            <div className="successfull_btn show_success_toast_msg flex align-items-center">
            <div className="show_info_text">
                <img
                alt=""
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
                />
            </div>
            <h4 className="color_white fs16 fw-400 line_height pl20 mb-0">
                비밀번호가 변경되었습니다.
            </h4>
            </div>
        )}
      </div>
    </>
  );
}

export default InputCompleteToastPopup;

