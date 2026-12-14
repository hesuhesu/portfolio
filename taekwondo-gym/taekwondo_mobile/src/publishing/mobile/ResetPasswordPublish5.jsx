import '../../login.css';
import { useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

function ResetPasswordPublish5() {
    const [key, setKey] = useState('reset_password');

    return (
        <div className="container_540px">
            <div className="container container_mob">
                <div className="w-100">
                    <div className="mob_top_nav">
                        <div className="nav_holder"><button className="btn btn-default p-0"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/mob_top_nav_left.png`} alt="" /></button></div>
                        <div className="title_top_nav">이메일 찾기</div>
                        <div className="nav_holder"></div>
                    </div>
                </div>
            </div>
            <Tabs
                id="tabs_line"
                activeKey={key}
                onSelect={(k) => setKey(k)}
                className="mb-3"
            >
                <Tab eventKey="find_email" title="이메일 찾기" className="pt-90px">
                </Tab>
                <Tab eventKey="reset_password" title="비밀번호 재설정">
                    <div className="resetpwd_content">
                        <div className="frmlogin_row findemail_row">
                            <label>휴대전화 인증</label>
                            <div className="d-flex align-items-center">
                                <input placeholder="-  없이 번호만 입력 해 주세요" type="text" className="form-control form-control-m l_error" value={"01012345678"} />
                                <button className="btn btn-primary w-90px h-40px ms-5px" disabled>인증완료</button>
                            </div>
                        </div>
                        <p className="p_error">
                            T-NECT에 가입이 되어 있지 않은 전화번호입니다.<br />
                            국번 및 - 없이 숫자만 입력해 주세요.
                        </p>
                        <div className="frmlogin_row findemail_row mt-30px">
                            <label>휴대폰 인증코드 입력</label>
                            <div className="d-flex align-items-center">
                                <div className="input-group input l_error">
                                    <input
                                        placeholder="인증 코드 입력"
                                        className="form-control form-control-m border-end-0"
                                        type="text"
                                        value={"567123"}
                                    />
                                    <span className="input-group-text bg_fff">04 : 59</span>
                                </div>
                                <button className="btn btn-primary w-90px h-40px ms-5px" disabled>인증 완료</button>
                            </div>
                        </div>
                        <p className="p_error">
                            입력한 인증번호가 맞지 않습니다. 재인증해 주세요.<br />
                            인증 시간이 만료되었습니다. 재전송한 후 다시 시도해 주세요.
                        </p>
                        <div className="frmlogin_row findemail_row mt-30px">
                            <label>신규 비밀번호</label>
                            <div className="input-group input l_error">
                                <input
                                    placeholder="8~20자리의 숫자, 영문, 특수문자 조합"
                                    className="form-control form-control-m border-end-0"
                                    id="password"
                                    name="password"
                                    type={"text"}
                                    value={"NEWpassword!@1"}
                                />
                                <span
                                    className="input-group-text w-46px bg_fff"
                                    role="button"
                                >
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/eye_open_icon.png`}
                                        alt=""
                                    />
                                </span>
                            </div>
                        </div>
                        <p className="p_error">숫자, 영문, 특수문자를 조합한 8~20자의 비밀번호를 설정해 주세요.</p>
                        <div className="frmlogin_row findemail_row mt-30px">
                            <label>신규 비밀번호 재입력</label>
                            <div className="input-group input l_error">
                                <input
                                    placeholder="신규 비밀번호를 재입력"
                                    className="form-control  form-control-m border-end-0"
                                    id="password"
                                    name="password"
                                    type={"text"}
                                    value={"NEWpassword!@1"}
                                />
                                <span
                                    className="input-group-text w-46px bg_fff"
                                    role="button"
                                >
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/eye_open_icon.png`}
                                        alt=""
                                    />
                                </span>
                            </div>
                        </div>
                        <p className="p_error">입력한 비밀번호가 위와 일치하지 않습니다.</p>
                    </div>

                    <button className="btn btn-primary h-46px w-100 mt-50px" disabled>비밀번호 재설정</button>
                </Tab>
            </Tabs>
        </div>
    )
}

export default ResetPasswordPublish5;