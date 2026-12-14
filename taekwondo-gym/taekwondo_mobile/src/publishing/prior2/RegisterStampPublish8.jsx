import HeaderPublish from "./common2/HeaderPublish";
import MainMenuPublish from "./common2/MainMenuPublish";
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Popover from 'react-bootstrap/Popover'
import { useState } from "react";
import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';
import Modal from 'react-bootstrap/Modal';

const popover = (
    <Popover id="my_popover">
        <Popover.Body>
            안내 어쩌고 저쩌고안내 어쩌고 저쩌고안내<br />
            어쩌고 저쩌고안내 어쩌고 저쩌고<br />
            안내 어쩌고 저쩌고 안내 어쩌고 저쩌고안내<br />
            어쩌고 저쩌고안내 어쩌고 저쩌고안내<br />
            어쩌고 저쩌고안내 어쩌고 저쩌고
        </Popover.Body>
    </Popover>
);



function RegisterStampPublish8() {
    const [show, setShow] = useState(true);
    const [showModal, setShowModal] = useState(true);

    const handleClose = () => setShowModal(false);
    const handleShow = () => setShowModal(true);
    return (
        <>
            <Modal className="modal_alert" show={showModal} onHide={handleClose} centered>
                <Modal.Body>
                    <button className="btn btn-default p-0 position-absolute right-20px" onClick={handleClose}><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} alt="" /></button>
                    <div className="modal_alert_wrap">
                        <h3>정말로 나가시겠습니까?</h3>
                        <p>도장 정보 등록을 완료하지 않으면, 서비스 신청이 불가능하며<br />
                            T-Nect 일부 기능의 이용이 제한될 수 있습니다.</p>
                        <div className="btn_wrapper">
                            <button className="btn btn-secondary w-80px">나가기</button>
                            <button className="btn btn-primary w-130px">정보 등록 하기</button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
            <ToastContainer position="top-end" style={{ zIndex: 1 }}>
                <Toast className="mytoast" onClose={() => setShow(false)} autohide delay={15000} show={show} bg={"secondary"}>
                    <Toast.Body>
                        <div className="d-flex align-items-center color_fff w-auto"><img className="me-20px" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_danger.png`} alt="" width={20} height={20} />
                            PNG 형식(배경 없는 이미지)으로 등록해 주세요.
                        </div>
                    </Toast.Body>
                </Toast>
            </ToastContainer>
            <div className="bootstrap_wrapper">
                <MainMenuPublish />
                <div className="main-container">
                    <HeaderPublish />
                    <div className="body-box">
                        <div className="blue_top">
                            <div className="content_wrapper_top">
                                <div className="title">
                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/jodo_img_circle.png`} alt="" />
                                    안녕하세요, 홍길동 사범님
                                </div>
                                <ul>
                                    <li>
                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_b1.png`} alt="" />
                                        <div>대표 관리자<span>홍길동</span></div>
                                    </li>
                                    <li>
                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_b2.png`} alt="" />
                                        <div>휴대폰<span>01034020715</span></div>
                                    </li>
                                    <li>
                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_b3.png`} alt="" />
                                        <div>로그인 이메일<span>test@assembrix.co.kr</span></div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="content_wrapper_middle">
                            <div className="frm1_outer">
                                <div className="w-50">
                                    <div className="row">
                                        <div className="col-6">
                                            <div className="frm_row">
                                                <label className="form-label required">도장 명</label>
                                                <input value={"하나 태권도"} type="text" className="form-control" placeholder="도장명 입력" />
                                            </div>
                                        </div>
                                        <div className="col-6">
                                            <div className="frm_row">
                                                <label className="form-label required">사업자등록증 사본</label>
                                                <div className="input-group">
                                                    <input placeholder="사본 등록" className="form-control border-end-0" readOnly />
                                                    <span className="input-group-text browse_files" role="button">&nbsp;</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row mt-25px">
                                        <div className="col-12">
                                            <div className="frm_row">
                                                <label className="form-label required">사업자 등록 번호</label>
                                                <div className="flex-center-between">
                                                    <div className="inputgroup w-342px">
                                                        <input value={"1234567890"} type="text" className="form-control error" placeholder="사본 등록" />
                                                        <button className="btn btn-secondary h-46px color2">인증 코드 전송</button>
                                                    </div>
                                                    <OverlayTrigger trigger="click" placement="bottom" overlay={popover}>
                                                        <div className="q_tooltip_info" role="button">
                                                            <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_q_tooltip.png`} alt="" />
                                                            인증이 안될 경우
                                                        </div>
                                                    </OverlayTrigger>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row mt-25px">
                                        <div className="col-6">
                                            <div className="frm_row">
                                                <label className="form-label required">대표 지도자 명</label>
                                                <input value={"홍길동"} type="text" className="form-control" placeholder="이름 입력" />
                                            </div>
                                        </div>
                                        <div className="col-6">
                                            <div className="frm_row">
                                                <label className="form-label required">대표 지도자 단</label>
                                                <select className="form-select">
                                                    <option>9단</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row mt-25px">
                                        <div className="col-6">
                                            <div className="frm_row">
                                                <label className="form-label required">대표 지도자 단 번호</label>
                                                <div className="input-group">
                                                    <span className="input-group-text w-46px bg_fff px-10px fw-700">No.</span>
                                                    <input value={"0123456"} placeholder="- 없이 숫자만 입력" className="form-control border-start-0 ps-0" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-6">
                                            <div className="frm_row">
                                                <label className="form-label required">도장 전화번호</label>
                                                <input value={"0212345678"} type="text" className="form-control" placeholder="- 없이 숫자만 입력" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row mt-25px">
                                        <div className="col-12">
                                            <div className="frm_row">
                                                <label className="form-label required">도장 주소</label>
                                                <div className="input-group">
                                                    <input value={"9353 Oviedo St, San Diego, CA 92129, United States"} placeholder="주소 찾기" className="form-control border-end-0" />
                                                    <span className="input-group-text w-46px bg_fff" role="button">
                                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_search.png`} alt="" />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row mt-25px">
                                        <div className="col-12">
                                            <div className="frm_row">
                                                <label className="form-label required">상세 주소</label>
                                                <input value={"11층 1108호"} type="text" className="form-control input_search" placeholder="주소 찾기" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row mt-25px">
                                        <div className="col-12">
                                            <div className="frm_row">
                                                <label className="form-label required">도장 소개</label>
                                                <input value={"안녕하세요, 저희 태권도는 아이를 잘 키우고 잘 훈련 시키는 도장 입니다~!"} type="text" className="form-control input_search" placeholder="주소 찾기" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-50">
                                    <div className="row">
                                        <div className="col-6">
                                            <div className="frm_row">
                                                <label className="form-label required">사업자등록증 사본</label>
                                                <div className="input-group">
                                                    <input value={"logo.png"} placeholder="PNG 등록" className="form-control border-end-0" readOnly />
                                                    <span className="input-group-text browse_files" role="button">&nbsp;</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-6">
                                            <div className="frm_row">
                                                <label className="form-label required">사업자등록증 사본</label>
                                                <div className="input-group">
                                                    <input value={"jigin.png"} placeholder="PNG 등록" className="form-control border-end-0" readOnly />
                                                    <span className="input-group-text browse_files" role="button">&nbsp;</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="row mt-25px">
                                        <div className="col-12">
                                            <div className="frm_row">
                                                <label className="form-label">미리 보기</label>
                                                <div className="doc_placeholder">
                                                    <iframe className="doc_iframe" src={`${import.meta.env.VITE_URL_PATH}/assets/images/dummy.pdf`}></iframe>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-center-center mt-15px">
                                <button className="btn btn-primary w-95px px-0 h-46px" onClick={handleShow}>저장 하기</button>
                            </div>
                        </div>
                    </div>
                    {/* <div className="footer-container"></div> */}
                </div>
            </div>
        </>
    )
}

export default RegisterStampPublish8;