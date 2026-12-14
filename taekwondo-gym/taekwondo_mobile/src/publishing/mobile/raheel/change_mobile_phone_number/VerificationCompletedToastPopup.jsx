import { useEffect, useState } from 'react';
import '../../../../login.css'; 

function VerificationCompletedToastPopup() {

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
            <h4>휴대폰 번호 변경</h4>
          </div>

          <div className="mob_mid_content">  
            <div className='number_change_detail'>
               <div className="row">
                    <div className="col-12 col-md-12">
                        <div className='form_row_with_btn_main'>
                            <label className="form-label form_lable">이메일로 인증 후 휴대폰 번호 변경</label> 
                             <div className="form_row_with_btn">
                                <div className="form_row">
                                    <input
                                        type="text"
                                        className="form-control inputField"
                                        placeholder="test@assembrix.co.kr"
                                    />
                                </div>
                            <button className="all_btn light_gray_btn width_115 ml5">인증 완료</button>
                            </div>
                        </div> 
                    </div>
                </div>
                <div className="row pt20">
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
                                </div>
                            <button className="all_btn light_gray_btn width_115 ml5">인증 완료</button>
                            </div>
                        </div> 
                    </div>
                </div>
                <div className="row pt20">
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
                            <button className="all_btn blue_btn width_115 ml5">번호 변경</button>
                            </div> 
                        </div> 
                    </div>
                </div>
                <div className="row pt20">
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
                                </div>
                                <button className="all_btn light_gray_btn width_115 ml5">인증 완료</button>
                            </div> 
                        </div> 
                    </div>
                </div>
                <div className="row pt20">
                    <div className="col-12 col-md-12">
                        <div className='form_row_with_btn_main'>  
                            <button className="all_btn blue_btn w-100 ml5">휴대폰 번호 변경하기</button> 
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
                휴대폰 번호가 변경되었습니다.
            </h4>
            </div>
        )}
      </div>
    </>
  );
}

export default VerificationCompletedToastPopup;
