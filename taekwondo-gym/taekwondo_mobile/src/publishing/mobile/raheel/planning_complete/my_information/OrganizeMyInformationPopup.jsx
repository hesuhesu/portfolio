import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../../../../login.css';

function OrganizeMyInformationPopup() {
  const [showSettingScoringCriteriaPopup, setShowSettingScoringCriteriaPopup] =
    useState(false);

  useEffect(() => {
    setShowSettingScoringCriteriaPopup(true);
  }, []);

  const handleCloseSettingScoringCriteriaPopup = () => {
    setShowSettingScoringCriteriaPopup(false);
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
            <h4>내 정보</h4>
          </div>

          <div className="mob_mid_content">
            <div className="plaining_complete_detail">
              <div className="plaining_complete_detail_li">
                <div className="plaining_complete_heading">
                  <h4>개인정보</h4>
                </div>
                <div className="plaining_complete_list">
                  <div className="plaining_complete_li">
                    <p>휴대폰 번호 변경하기</p>
                  </div>
                  <div className="plaining_complete_li">
                    <p>비밀번호 변경하기</p>
                  </div>
                  <div className="plaining_complete_li">
                    <p>태권도장 변경하기</p>
                  </div>
                </div>
              </div>
              <div className="plaining_complete_detail_li">
                <div className="plaining_complete_heading">
                  <h4>고객지원</h4>
                </div>
                <div className="plaining_complete_list">
                  <div className="plaining_complete_li">
                    <p>1 : 1 문의 하기</p>
                  </div>
                  <div className="plaining_complete_li">
                    <p>도장 공지 사항</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="plaining_complete_btn">
              <button className="all_btn w-100 height_46 fs14">로그아웃</button>
            </div>
            <div className="withdraw_membership_text">
              <a href="javascript:void(0)">회원 탈퇴</a>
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
          show={showSettingScoringCriteriaPopup}
          onHide={handleCloseSettingScoringCriteriaPopup}
          backdrop={true}
          centered
        >
          <Modal.Body className="custom_popup">
            <button
              className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
              onClick={handleCloseSettingScoringCriteriaPopup}
            >
              <img
                alt=""
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
              />
            </button>

            <div className="custom_popup_body">
              <h2 className="mb-0">로그아웃 알림</h2> 
              <div className='custom_popup_detail'>
                <p>정말로 로그아웃 하시겠습니까?</p>
              </div>

              <div className="d-flex align-items-center justify-content-center pt30">
                <button className="all_btn light_blue_btn p10 width_64">
                  취소
                </button>
                <button className="all_btn blue_btn width_92 p10 ml10">
                  로그아웃
                </button>
              </div>
            </div>
          </Modal.Body>
        </Modal>
      </div>
    </>
  );
}

export default OrganizeMyInformationPopup;
