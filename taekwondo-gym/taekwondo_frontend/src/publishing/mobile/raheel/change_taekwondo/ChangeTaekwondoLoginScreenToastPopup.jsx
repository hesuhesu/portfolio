import { useEffect, useState } from 'react';
import '../../../../login.css';  

function ChangeTaekwondoLoginScreenToastPopup() { 

    const [showPassword, setShowPassword] = useState(false);
    const togglePassword = () => setShowPassword(!showPassword);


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
        <div className="mobile_wrapper_inner login_screen">
          <div className="mob_top_icon_main">
            <div className="mob_top_icon">
              <img
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo_mob_home.svg`}
                alt=""
              />
            </div>
          </div> 
          <div className="mob_mid_content">
             <div className='login_screen_detail'>
                <div className="row">
                    <div className="col-12 col-md-12">
                        <div className="form_row_with_btn">
                            <div className="form_row">
                                <label className="form-label form_lable">이메일</label>
                                <input
                                    type="text"
                                    className="form-control inputField"
                                    placeholder="이메일을 입력해 주세요"
                                />
                            </div> 
                        </div>
                    </div>
                </div>
                <div className="row pt25">
                    <div className="col-12 col-md-12">
                        <div className="form_row_with_btn">
                            <div className="form_row">
                                <label className="form-label form_lable">비밀번호</label>
                                <div className="password_input_wrapper">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        className="form-control inputField inputField_passward"
                                        placeholder="비밀번호를 입력해 주세요"
                                    /> 
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/${showPassword ? 'eye_open_icon.png' : 'eye_closed_icon.png'}`}
                                        alt="Toggle visibility"
                                        className="eye_icon"
                                        onClick={togglePassword}
                                    />
                                </div>
                            </div> 
                        </div>
                    </div>
                </div> 
                <div className="row pt30">
                    <div className="col-12 col-md-12"> 
                        <div className="form_row">
                            <button className='all_btn fs14 height_40 bg_gray2 letter_spacing_05 w-100'>로그인</button>
                        </div> 
                    </div>
                </div> 
                <div className="row pt30">
                    <div className="col-12 col-md-12"> 
                        <div className="form_row">
                            <div className='login_user_extra_features_link'>
                                <ul>
                                    <li>
                                        <a href="javascript:void(0)">이메일 찾기</a>
                                    </li>
                                    <li>
                                        <a href="javascript:void(0)">비밀번호 재설정</a>
                                    </li>
                                    <li>
                                        <a href="javascript:void(0)">회원가입</a>
                                    </li>
                                </ul>
                            </div>
                        </div> 
                    </div>
                </div> 
             </div>
          </div>
          <div className="mob_btm_menu_main d-none">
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
                새 도장으로 변경 되었습니다. <br />다시 로그인해 주세요.
            </h4>
            </div>
        )}
 
      </div>
    </>
  );
}

export default ChangeTaekwondoLoginScreenToastPopup;
