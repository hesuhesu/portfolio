import '../../../../login.css';

function AnswerAvailableResponseComplete() {
  
  return (
    <>
      <div className="mobile_wrapper width_360px">
        <div className="mobile_wrapper_inner promotion_certificate_mob_home mob_contact_us inquiry_score_status">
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
            <div className='mob_contact_us_detail'>
                <ul>
                    <li>
                        <div className='mob_contact_us_detail_box'>
                            <div className='mob_contact_us_detail_box_text'>
                                <h4>8월 여름 축제 관련된 문의에요</h4>
                                <div className='contact_us_detail_date'>
                                    <div className='contact_us_detail_date_with_icon'>
                                        <div className='contact_us_detail_date_icon'>
                                            <img
                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                                alt=""
                                            /> 
                                        </div>
                                        <p>접수일 <span>2025.04.29</span></p>
                                    </div> 
                                    <button className='all_btn width_73 fw-700'>답변 완료</button>
                                </div>  
                            </div>
                            <div className='mob_contact_us_detail_box_img'>
                                <img
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/mob_contact_us_detail_box_img1.jpg`}
                                    alt=""
                                />
                            </div>
                        </div>
                    </li>
                </ul>  
            </div>
            <div className="mob_contact_us_body">
              <div className="mob_contact_us_body_detail service_management_container_right border-0"> 
                <div className="frm_row inline align-items-start">
                  <div className="textarea_counter">
                    <textarea
                      placeholder="문의할 내용을" defaultValue="안녕하세요, 담당자님.

이번 8월에 예정된 여름 태권도 축제 관련해서 몇 가지 문의드리고자 합니다.
저희 아이가 현재 초등부 4학년으로, 이전 겨울 시즌 대회에도 참가한 경험이 있습니다. 그때 운영이 너무 좋았고 아이도 큰 동기부여가 되어서, 이번 여름 축제에도 꼭 참여시키고 싶어 관련 정보를 미리 확인하고 준비하려고 합니다.

블라블라 👍 앨라리 🤣 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라🎶 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라❤️ 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라

블라블라 👍 앨라리 🤣 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라🎶 블라블라 앨라리 블

답변 기다리겠습니다~ 감사합니다!"
                      className="form-control"
                    ></textarea>
                    {/* <div className="textarea_counter_limit color_red">1500/1500</div> */}
                  </div>
                </div> 
                <div className='attach_img_text'>
                    <span>첨부된 이미지 : </span>
                    <strong>testimg.jpg</strong>  
                </div>
                <div className="frm_row inline align-items-start pt20">
                  <div className="textarea_counter height_150">
                    <textarea
                      placeholder="문의할 내용을" defaultValue="안녕하세요 OOO 수련생 어머님~!

어쩌고 저쩌고 입니다~ 어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~어쩌고 저쩌고 입니다~"
                      className="form-control"
                    ></textarea>
                    {/* <div className="textarea_counter_limit color_red">1500/1500</div> */}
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

export default AnswerAvailableResponseComplete;
