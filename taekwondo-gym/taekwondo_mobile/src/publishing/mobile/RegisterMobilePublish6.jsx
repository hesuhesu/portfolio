import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../images/logo_topheader.png';
import styles from '../../publishing/login_header.module.css';
import '../../login.css';
import { useState } from 'react';

function RegisterMobilePublish6() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <div className="container login_mob_container">
                <div className="w-100">
                    <div className="mob_top_nav">
                        <div className="nav_holder"><button className="btn btn-default p-0"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/mob_top_nav_left.png`} alt="" /></button></div>
                        <div className="title_top_nav">회원가입</div>
                        <div className="nav_holder"></div>
                    </div>

                    <img className="mob_register_logo" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo_register.png`} alt="" />

                    <div className="mob_register_divider mb-30px"></div>

                    <div className="error_register">태권도장에 등록한 정보를 입력해 주세요</div>

                    <div className="frmlogin_row">
                        <label>이메일 (변경 불가)</label>
                        <div className="d-flex align-items-center">
                            <input placeholder="이메일을 입력해 주세요" type="text" className="form-control error" value={"hagbumo@testmail.kr "} />
                            <button className="btn btn-primary w-90px h-40px ms-5px">재전송</button>
                        </div>
                    </div>
                    <p className="p_error">이미 등록되어 있는 이메일입니다.</p>

                    <div className="frmlogin_row mt-30px">
                        <label>이메일 인증코드 입력</label>
                        <div className="d-flex align-items-center">
                            <div className="input-group input error">
                                <input
                                    placeholder="인증 코드 입력"
                                    className="form-control border-end-0"
                                    type="text"
                                    value={"010101"}
                                />
                                <span className="input-group-text bg_fff">04 : 59</span>
                            </div>
                            <button className="btn btn-primary w-90px h-40px ms-5px">인증</button>
                        </div>
                    </div>
                    <p className="p_error">입력한 인증번호가 맞지 않습니다. 재인증해 주세요.<br />
                        인증 시간이 만료되었습니다. 재전송한 후 다시 시도해 주세요.</p>

                    <div className="frmlogin_row mt-30px">
                        <label>휴대전화 번호</label>
                        <div className="d-flex align-items-center">
                            <input placeholder="-  없이 번호만 입력 해 주세요" type="text" className="form-control error" value={"01012345678"} />
                            <button className="btn btn-primary w-90px h-40px ms-5px">재전송</button>
                        </div>
                    </div>
                    <p className="p_error">국번 및 - 없이 숫자만 입력해 주세요.</p>

                    <div className="frmlogin_row mt-30px">
                        <label>휴대폰 인증번호 입력</label>
                        <div className="d-flex align-items-center">
                            <div className="input-group input error">
                                <input
                                    placeholder="인증 코드 입력"
                                    className="form-control border-end-0"
                                    type="text"
                                    value={"010101"}
                                />
                                <span className="input-group-text bg_fff">04 : 59</span>
                            </div>
                            <button className="btn btn-primary w-90px h-40px ms-5px">인증</button>
                        </div>
                    </div>
                    <p className="p_error">입력한 인증번호가 맞지 않습니다. 재인증해 주세요.</p>

                    <div className="frmlogin_row mt-30px">
                        <label>비밀번호</label>
                        <div className="input-group input error">
                            <input
                                placeholder="8~20자리의 숫자, 영문, 특수문자 조합"
                                className="form-control border-end-0"
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                            />
                            <span
                                className="input-group-text w-46px bg_fff"
                                role="button"
                            >
                                <img
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/eye_closed_icon.png`}
                                    alt=""
                                />
                            </span>
                        </div>
                    </div>
                    <p className="p_error">숫자, 영문, 특수문자를 조합한 8~20자의 비밀번호를 설정해 주세요.</p>

                    <div className="frmlogin_row mt-30px">
                        <label>비밀번호 확인</label>
                        <div className="input-group input error">
                            <input
                                placeholder="비밀번호를 다시 한번 입력해 주세요"
                                className="form-control border-end-0"
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                            />
                            <span
                                className="input-group-text w-46px bg_fff"
                                role="button"
                            >
                                <img
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/eye_closed_icon.png`}
                                    alt=""
                                />
                            </span>
                        </div>
                    </div>
                    <div className="p_error">입력한 비밀번호가 위와 일치하지 않습니다.</div>

                    <div className="frmlogin_row mt-30px">
                        <label>도장 초대코드</label>
                        <div className="d-flex align-items-center">
                            <input placeholder="초대 코드를 입력해 주세요" type="text" className="form-control error" />
                            <button className="btn btn-primary w-90px h-40px ms-5px" disabled>코드 인증</button>
                        </div>
                    </div>
                    <p className="p_error">존재하지 않는 도장코드 입니다.</p>

                    <div className="form-check mt-30px">
                        <input
                            id="allTerms"
                            name="allTerms"
                            className="form-check-input mobile"
                            type="checkbox"
                        />
                        <label className="form-check-label" htmlFor="allTerms">전체동의</label>
                    </div>

                    <div className="mob_register_divider mt-10px"></div>

                    <div className="ps-30px">
                        <div className="form-check mt-15px">
                            <input
                                id="terms1"
                                name="terms1"
                                className="form-check-input mobile"
                                type="checkbox"
                            />
                            <label className="form-check-label" htmlFor="terms1">서비스 이용 약관 (필수)</label>
                        </div>

                        <div className="form-check mt-15px">
                            <input
                                id="terms2"
                                name="terms2"
                                className="form-check-input mobile"
                                type="checkbox"
                                checked
                            />
                            <label className="form-check-label" htmlFor="terms2">개인정보 처리 방침 (필수)</label>
                        </div>

                        <div className="form-check mt-15px">
                            <input
                                id="terms3"
                                name="terms3"
                                className="form-check-input mobile"
                                type="checkbox"
                                checked
                            />
                            <label className="form-check-label" htmlFor="terms3">광고 및 마케팅 동의 (선택)</label>
                        </div>
                    </div>

                    <button className="btn btn-primary h-46px w-100 mt-30px mb-30px">가입하기</button>

                </div>
            </div>
        </>
    )
}

export default RegisterMobilePublish6;