import '../../login.css';
import { useState } from 'react';

function LoginMobilePublish2() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <div className="container login_mob_container">
                <div className="w-100">
                    <img className="mob_login_logo" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/mob_login_logo.png`} alt="" />
                    <div className="frmlogin_row">
                        <label>이메일</label>
                        <input placeholder="이메일을 입력해 주세요" type="text" className="form-control l_error" />
                    </div>
                    <div className="frmlogin_row mt-15px">
                        <label>비밀번호</label>
                        <div className="input-group input l_error">
                            <input
                                placeholder="비밀번호를 입력해 주세요"
                                className="form-control border-end-0"
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                            />
                            <span
                                className="input-group-text l_error w-46px bg_fff"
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
                    <div className="login_error mobile mt-5px position-absolute">
                        이메일 혹은 비밀번호가 일치 하지 않습니다.
                    </div>
                    <button className="btn btn-primary h-46px w-100 mt-30px">로그인</button>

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

export default LoginMobilePublish2;