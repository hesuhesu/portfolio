import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../../publishing/login_header.module.css';
import '../../login.css';
import { useState } from 'react';

function LoginPublish4() {
    const [showPassword, setShowPassword] = useState(true);

    return (
        <>
            <header className={styles.headerContainer}>
                <div className={styles.headerContent}>
                    <div className={styles.logoContainer}>
                        <Link to="/intro">
                            <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/logo_header2.png`} alt="태권도장 로고" />
                        </Link>
                    </div>
                    <div className={styles.headerRightSection}>
                        <p className={styles.accountText}>관장 이메일 로그인을 하시겠습니까?</p>
                        <button
                            className="btn btn-primary w-64px h-38px"
                        >
                            로그인
                        </button>
                    </div>
                </div>
            </header>
            <div className="login_container">
                <div className="login_wrap">
                    <h1>관리자님 반갑습니다.<br />
                        로그인 후 이용해주세요.</h1>
                    <div className="frmlogin_row">
                        <label>이메일 로그인</label>
                        <input placeholder='이메일을 입력' type="text" className="form-control" value={"!@345"} />
                    </div>
                    <div className="frmlogin_row mt-25px">
                        <label>비밀번호 입력</label>
                        <div className="input-group input">
                            <input
                                placeholder="비밀번호를 입력"
                                className="form-control border-end-0"
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                value={"!@345"}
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
                    <button className="btn btn-primary h-46px w-100 mt-30px">비밀번호 변경하고 로그인하기</button>
                </div>
            </div>
        </>
    )
}

export default LoginPublish4;