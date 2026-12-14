import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import MainMenuPublish from '../../prior2/common2/MainMenuPublish';
import HeaderPublish from '../../prior2/common2/HeaderPublish';
import AccessibleMenuSettings from './AccessibleMenuSettings';

function AccountManagementSuccessAndDangerToastPopup() {
  // Show modal on page reload
  const [reloadPageShowModal, setReloadPageShowModal] = useState(false);

  useEffect(() => {
    setReloadPageShowModal(true);
  }, []);

  const handleCloseReloadPageModal = () => {
    setReloadPageShowModal(false);
  };

  // Show the danger toast message
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [showDangerToast, setShowDangerToast] = useState(false);

  useEffect(() => {
    // Show both toasts
    setShowSuccessToast(true);
    setShowDangerToast(true);

    // Hide both after 9 seconds
    const successTimer = setTimeout(() => setShowSuccessToast(false), 9000);
    const dangerTimer = setTimeout(() => setShowDangerToast(false), 9000);

    return () => {
      clearTimeout(successTimer);
      clearTimeout(dangerTimer);
    };
  }, []);
  // Show the danger toast message

  

  return (
    <div className="bootstrap_wrapper">
      <MainMenuPublish />
      <div className="main-container">
        <HeaderPublish />
        <div className="body-box">
          <div className="initial_stamp account_management_main">
            <h2 className="pb-0">수련생 조회</h2>
            <div className="is_search_sec pt-0">
              <div className="is_search_sec_inner">
                <div className="is_ss_icon_content">
                  <div className="is_ss_icon">
                    <img
                      alt=""
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/search_icon.png`}
                    />
                  </div>
                  <h4 className="mb-0">
                    등록되어 있는 관리자/사범이 없습니다.
                  </h4>
                  <button className="all_btn blue_btn width_171 m-auto">
                    관리자/사범 등록하기
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal
        show={reloadPageShowModal}
        onHide={handleCloseReloadPageModal}
        dialogClassName="customModalWidth"
        size="xl"
        aria-labelledby="contained-modal-title-vcenter"
        centered
        className="custom_poup_main register_administrator_popup_main"
      >
        {/* Popup close button */}
        <Modal.Header closeButton className="border-0" />

        <Modal.Header className="justify-content-center border-0 py-0">
          <Modal.Title
            id="contained-modal-title-vcenter"
            className="popupHeader center"
          >
            관리자 / 사범 정보 등록
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="popup_body">
          <div className="register_administrator_popup">
            <div className="register_administrator_popup_left">
              {/* First Row */}
              <div className="row">
                <div className="col-12 col-md-7">
                  <h2 className="popup_field_heading">이미지 첨부</h2>
                  <div className="d-flex align-items-center">
                    {/* unselect img */}
                    {/* <div className="user_profile_img">
                      <div className="user_profile_img_icon">
                        <img
                          alt=""
                          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/img_icon.svg`}
                        />
                        <span>이미지 업로드</span>
                      </div>
                    </div> */}
                    {/* unselect img */}
                    <div className="user_profile_img_upload">
                      <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/user_profile_img.png`}
                      />
                    </div>

                    <div className="user_profile_img_info ps-4">
                      <p className="mb-0">
                        - PNG, JPG 이미지 <br />
                        - 이미지 크기 : 150x150 권장 <br />- 파일용량 : 3MB 이하
                      </p>
                      <button type="button" className="all_btn width_109">
                        이미지 첨부
                      </button>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-5">
                  <div className="form_row">
                    <label className="form-label form_lable">
                      관리자/사범명
                    </label>
                    <div className="inputWithIcon isRequired">
                      <input
                        type="text"
                        placeholder="이름 입력"
                        className="form-control inputField ps-2"
                      />
                    </div>
                  </div>
                  <div className="form_row pt-4">
                    <label className="form-label form_lable">
                      로그인 아이디 설정(변경불가)
                    </label>
                    <div className="inputWithIcon isRequired">
                      <input
                        type="text"
                        placeholder="로그인 아이디 제작"
                        className="form-control inputField ps-2"
                      />
                    </div>
                  </div>
                </div>
              </div>
              {/* Second Row */}
              <div className="row pt24">
                <div className="col-12 col-md-7">
                  <div className="form_row">
                    <label className="form-label form_lable">
                      비밀번호 설정
                    </label>
                    <input
                      type="text"
                      placeholder="로그인 비밀번호 설정"
                      className="form-control inputField"
                    />
                  </div>
                </div>

                <div className="col-12 col-md-5">
                  <div className="form_row">
                    <label className="form-label form_lable">
                      비밀번호 확인
                    </label>
                    <input
                      type="text"
                      placeholder="로그인 비밀번호 재입력"
                      className="form-control inputField"
                    />
                  </div>
                </div>
              </div>
              {/* Third Row */}
              <div className="row pt24">
                <div className="col-12 col-md-7">
                  <div className="form_row">
                    <label className="form-label form_lable">
                      전화번호 등록
                    </label>
                    <input
                      type="text"
                      className="form-control inputField"
                      placeholder=" 국번 및 - 없이 숫자만 입력"
                    />
                  </div>
                </div>
                <div className="col-12 col-md-5">
                  <div className="form_row">
                    <label className="form-label form_lable">생년월일</label>
                    <div className="inputWithIcon">
                      <input
                        type="text"
                        placeholder="생년월일 선택"
                        className="form-control inputField"
                      />
                    </div>
                  </div>
                </div>
              </div>
              {/* Fourth Row */}
              <div className="row pt24">
                <div className="col-12 col-md-7">
                  <div className="form_row">
                    <label className="form-label form_lable">단 선택</label>
                    <select className="form-select formSelectField">
                      <option>단 선택</option>
                      <option>4단</option>
                    </select>
                  </div>
                </div>

                <div className="col-12 col-md-5">
                  <div className="form_row">
                    <label className="form-label form_lable">단 번호</label>
                    <div className="input_text_left pl-0">
                      <input
                        type="text"
                        className="form-control inputField"
                        placeholder="단 번호 입력"
                      />
                    </div>
                  </div>
                </div>
              </div>
              {/* Fifth Row */}
              <div className="row pt24">
                <div className="col-12 col-md-12">
                  <div className="form_row">
                    <label className="form-label form_lable">메모</label>
                    <input
                      type="text"
                      className="form-control inputField"
                      placeholder="내용을 입력해주세요 (최대 60자)"
                    />
                  </div>
                </div>
              </div> 
            </div>
            <div className="register_administrator_popup_right">
              <AccessibleMenuSettings />
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer className="popup_footer flex justify-content-center border-0">
          <div className="d-flex align-items-center justify-content-center m-0">
            <button className="all_btn light_blue_btn width_92 mr10">
              등록취소
            </button>
            <button className="all_btn blue_btn width_95">등록 완료</button>
          </div>
        </Modal.Footer>
      </Modal>

      {/*  */}

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="successfull_btn show_success_toast_msg flex align-items-center">
          <div className="show_info_text">
            <img
              alt=""
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
            />
          </div>
          <h4 className="color_white fs16 fw-400 line_height pl20 mb-0">
            수정한 내용이 저장 되었습니다.
          </h4>
        </div>
      )}

      {/* Danger Toast */}
      {showDangerToast && (
        <div className="successfull_btn show_success_toast_msg flex align-items-center top90">
          <div className="show_info_text">
            <img
              alt=""
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_danger.png`}
            />
          </div>
          <h4 className="color_white fs16 fw-400 line_height pl20 mb-0">
            관리자/사범 정보가 삭제 되었습니다.
          </h4>
        </div>
      )}


    </div>
  );
}

export default AccountManagementSuccessAndDangerToastPopup;
