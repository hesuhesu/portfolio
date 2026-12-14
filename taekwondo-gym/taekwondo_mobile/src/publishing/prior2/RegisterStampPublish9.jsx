import HeaderPublish from "./common2/HeaderPublish";
import MainMenuPublish from "./common2/MainMenuPublish";

function RegisterStampPublish9() {
    return (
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
                                            <input type="text" className="form-control" placeholder="도장명 입력" />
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
                                                    <input type="text" className="form-control" placeholder="사본 등록" />
                                                    <button className="btn btn-secondary h-46px color2">인증 코드 전송</button>
                                                </div>
                                                <div className="q_tooltip_info">
                                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_q_tooltip.png`} alt="" role="button" />
                                                    인증이 안될 경우
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="row mt-25px">
                                    <div className="col-6">
                                        <div className="frm_row">
                                            <label className="form-label required">대표 지도자 명</label>
                                            <input type="text" className="form-control" placeholder="이름 입력" />
                                        </div>
                                    </div>
                                    <div className="col-6">
                                        <div className="frm_row">
                                            <label className="form-label required">대표 지도자 단</label>
                                            <select className="form-select">
                                                <option>단 선택</option>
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
                                                <input placeholder="- 없이 숫자만 입력" className="form-control border-start-0 ps-0" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-6">
                                        <div className="frm_row">
                                            <label className="form-label required">도장 전화번호</label>
                                            <input type="text" className="form-control" placeholder="- 없이 숫자만 입력" />
                                        </div>
                                    </div>
                                </div>
                                <div className="row mt-25px">
                                    <div className="col-12">
                                        <div className="frm_row">
                                            <label className="form-label required">도장 주소</label>
                                            <div className="input-group">
                                                <input placeholder="주소 찾기" className="form-control border-end-0" />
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
                                            <input type="text" className="form-control input_search" placeholder="주소 찾기" />
                                        </div>
                                    </div>
                                </div>
                                <div className="row mt-25px">
                                    <div className="col-12">
                                        <div className="frm_row">
                                            <label className="form-label required">도장소개</label>
                                            <div className="textarea_counter">
                                                <textarea placeholder="도장 소개글을 입력 (이 내용은 T-Nect 사용자 앱에서 회원들이 도장을 확인할 때 함께 보여집니다) 최대 300자" className="form-control"></textarea>
                                                <div>0/300</div>
                                            </div>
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
                                                <input placeholder="PNG 등록" className="form-control border-end-0" readOnly />
                                                <span className="input-group-text browse_files" role="button">&nbsp;</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-6">
                                        <div className="frm_row">
                                            <label className="form-label required">사업자등록증 사본</label>
                                            <div className="input-group">
                                                <input placeholder="PNG 등록" className="form-control border-end-0" readOnly />
                                                <span className="input-group-text browse_files" role="button">&nbsp;</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="row mt-25px">
                                    <div className="col-12">
                                        <div className="frm_row">
                                            <label className="form-label">미리 보기</label>
                                            <div className="doc_placeholder  lg">
                                                <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/doc_placeholder.png`} alt="" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex-center-center mt-30px">
                            <button className="btn btn-primary w-95px px-0 h-46px">저장 하기</button>
                        </div>
                    </div>
                </div>
                {/* <div className="footer-container"></div> */}
            </div>
        </div>
    )
}

export default RegisterStampPublish9;