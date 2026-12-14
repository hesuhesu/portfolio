import { useEffect, useState } from 'react';
import '../../../../login.css';

function ExampleInputAndAttachedImageToastPopup() {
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
            <div className="mob_contact_us_header_box">
              <div className="mob_contact_us_header_box_text">
                <ul>
                  <li>
                    <p>도장 관리자에게 1:1 문의를 남길 수 있어요.</p>
                  </li>
                  <li>
                    <p>
                      실시간 채팅은 아니며, 답변까지 영업일 기준 최대 5일 이상
                      소요될 수 있습니다.
                    </p>
                  </li>
                </ul>
              </div>
              <div className="row">
                <div className="col-12 col-md-12">
                  <div className="form_row mob_contact_us_btn">
                    <button className="all_btn blue_btn ">
                      1 : 1 문의 하기
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="mob_contact_us_body">
              <div className="mob_contact_us_body_detail service_management_container_right border-0">
                <div className="form_row inline color_gray">
                  <input
                    placeholder="문의할 내용의 제목 (필수)"
                    type="text"
                    className="form-control inputField"
                  />
                </div>
                <div className="frm_row inline align-items-start pt10">
                  <div className="textarea_counter color_gray">
                    <textarea
                      placeholder="문의할 내용을 텍스트로 자세히 적어주세요 (필수)

T-NECT 앱 관련된 문제로 문의를 하실 경우, 어떤 문제가 발생 중인지, 스크리샷을 꼭 첨부해 주시길 바랍니다."
                      className="form-control"
                    ></textarea>
                    <div className="textarea_counter_limit">1150/1500</div>
                  </div>
                </div>
                <div className="form_row pt10"> 
                    <button className='all_btn w-100'>이미지 첨부</button>  
                </div>
                <div className='attach_img_text'>
                    <span>첨부된 이미지 :</span>
                    <strong>testimg.jpg</strong>
                </div>
                <div className='custom_table_btn pt30 w-100'>
                    <button className='all_btn light_blue_btn width_95'>취소</button>
                    <button className='all_btn blue_btn ml5'>문의 하기</button>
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
                문의가 접수되었습니다.
            </h4>
            </div>
        )}
      </div>
    </>
  );
}

export default ExampleInputAndAttachedImageToastPopup;
