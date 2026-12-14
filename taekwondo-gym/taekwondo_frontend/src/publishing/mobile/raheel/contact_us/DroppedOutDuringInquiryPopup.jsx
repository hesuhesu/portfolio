import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../../../login.css';

function DroppedOutDuringInquiryPopup() {
    // screen reload popop
      const [showDashboardScreenPopup, setShowDashboardScreenPopup] =
        useState(false);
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
                  <div className="textarea_counter">
                    <textarea
                      placeholder="문의할 내용을" defaultValue="안녕하세요, 담당자님.

이번 8월에 예정된 여름 태권도 축제 관련해서 몇 가지 문의드리고자 합니다.
저희 아이가 현재 초등부 4학년으로, 이전 겨울 시즌 대회에도 참가한 경험이 있습니다. 그때 운영이 너무 좋았고 아이도 큰 동기부여가 되어서, 이번 여름 축제에도 꼭 참여시키고 싶어 관련 정보를 미리 확인하고 준비하려고 합니다.

블라블라 👍 앨라리 🤣 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라🎶 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라❤️ 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라

블라블라 👍 앨라리 🤣 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라🎶 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라❤️ 블라블라 앨라리 블라블라 블라블라 앨라리 블라블라"
                      className="form-control color_red"
                    ></textarea>
                    <div className="textarea_counter_limit color_red">1500/1500</div>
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
        <Modal
          className="plaining_complete_popup mob_contact_us_popup"
          show={showDashboardScreenPopup}
          onHide={handleCloseDashboardScreenPopup}
          backdrop={true}
          centered
        >
          <Modal.Body className="custom_popup list_screen_failed_popup">
            <button
              className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
              onClick={handleCloseDashboardScreenPopup}
            >
              <img
                alt=""
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
              />
            </button>
            <div className="custom_popup_body">
              <h2 className="mb-0 line_height_34 pb-0">
                알림
              </h2>

              <div className='custom_popup_detail_text'>
                    <p>
                        글쓰기를 취소하시면 작성 중인 글이 <br />저장 되지 않습니다.
                    </p>
                </div>

              <div className="custom_table_btn pt-0">
                <button className="all_btn light_blue_btn width_65 height_46">
                  취소
                </button>
                <button className="all_btn blue_btn width_95 height_46 ml10">
                  삭제 하기
                </button>
              </div>
            </div>
          </Modal.Body>
        </Modal>
      </div>
    </>
  );
}

export default DroppedOutDuringInquiryPopup;
