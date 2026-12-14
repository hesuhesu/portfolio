import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../../../login.css'; 

function ScreenExitDuringAuthenticationPopup() {

      // screen reload popop
            const [showDashboardScreenPopup, setShowDashboardScreenPopup] = useState(false);
            useEffect(() => {
                setShowDashboardScreenPopup(true);
            }, []);
            const handleCloseDashboardScreenPopup = () => {
                setShowDashboardScreenPopup(false);
            };
            // screen reload popop
 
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


            <Modal
                className="plaining_complete_popup"
                show={showDashboardScreenPopup}
                onHide={handleCloseDashboardScreenPopup}
                backdrop={true}
                centered
            >
                <Modal.Body className='custom_popup list_screen_failed_popup'>
                    <button
                        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                        onClick={handleCloseDashboardScreenPopup}
                    >
                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                        />
                    </button> 
                    <div className='custom_popup_body'>
                        <h2 className='mb-0 line_height_34 pb-0'>
                            지금 나가시면 입력한 <br /> 정보가 초기화됩니다.
                        </h2>

                        <div className='custom_table_btn pt16'>
                            <button className='all_btn light_blue_btn width_65 height_46'>취소</button>
                            <button className='all_btn blue_btn width_78 height_46 ml10'>나가기</button>
                        </div>
                        
                    </div>
                </Modal.Body>
            </Modal>
      </div>
    </>
  );
}

export default ScreenExitDuringAuthenticationPopup;
