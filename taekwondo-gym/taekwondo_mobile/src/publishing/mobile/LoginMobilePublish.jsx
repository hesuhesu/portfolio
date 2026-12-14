import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../images/logo_topheader.png';
import styles from '../../publishing/login_header.module.css';
import '../../login.css';
import { useState } from 'react';

function LoginMobilePublish() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <div className="container login_mob_container">
                <div className="w-100">
                    <img className="mob_login_logo" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/mob_login_logo.png`} alt="" />
                    <div className="frmlogin_row">
                        <label>이메일</label>
                        <input placeholder="이메일을 입력해 주세요" type="text" className="form-control" />
                    </div>
                    <div className="frmlogin_row mt-15px">
                        <label>비밀번호</label>
                        <div className="input-group input">
                            <input
                                placeholder="비밀번호를 입력해 주세요"
                                className="form-control form-control-m border-end-0"
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                            />
                            <span
                                className="input-group-text w-46px bg_fff"
                                role="button"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <img
                                    src={showPassword ? `${import.meta.env.VITE_URL_PATH}/assets/icons/eye_closed_icon.png` : `${import.meta.env.VITE_URL_PATH}/assets/icons/icon_eye.png`}
                                    alt={showPassword ? "Hide password" : "Show password"}
                                />
                            </span>
                        </div>
                    </div>

                    <button className="btn btn-primary h-46px w-100 mt-30px" disabled>로그인</button>

                    <div className="login_links mobile">
                        <a href="/#">이메일 찾기</a>
                        <a href="/#">비밀번호 재설정</a>
                        <a href="/#">회원가입</a>
                    </div>

                </div>
            </div>
        </>
    )
}

export default LoginMobilePublish;